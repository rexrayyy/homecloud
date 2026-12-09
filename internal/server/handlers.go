package server

import (
	"crypto/subtle"
	"encoding/json"
	"net/http"
	"sort"
	"sync"
	"time"

	"github.com/shirou/gopsutil/v3/cpu"
	"github.com/shirou/gopsutil/v3/host"
	"github.com/shirou/gopsutil/v3/load"
	"github.com/shirou/gopsutil/v3/mem"
	"github.com/shirou/gopsutil/v3/process"
)

// procSample keeps the previous CPU tick snapshot so per-process CPU load can
// be computed as a delta between polls instead of a lifetime average.
type procSample struct {
	at  time.Time
	cpu float64
}

type sampler struct {
	mu      sync.Mutex
	prev    map[int32]procSample
	lastAt  time.Time
	lastCPU []float64
}

var procSampler = &sampler{prev: map[int32]procSample{}}

func (s *Server) routes(m *http.ServeMux) {
	m.HandleFunc("/api/v1/health", s.health)
	m.HandleFunc("/api/v1/stats", s.stats)
	m.HandleFunc("/api/v1/processes", s.processes)
	m.HandleFunc("/api/v1/history", s.history)
	m.HandleFunc("/api/v1/disks", s.disks)
	m.HandleFunc("/api/v1/sensors", s.sensors)
	m.HandleFunc("/api/v1/network", s.network)
	m.HandleFunc("/api/v1/containers", s.containers)
	m.HandleFunc("/api/v1/containers/control", s.control)
	m.HandleFunc("/api/v1/containers/logs", s.containerLogs)
	m.HandleFunc("/api/v1/containers/stats", s.containerStats)
	m.HandleFunc("/api/v1/containers/remove", s.containerRemove)
	m.HandleFunc("/api/v1/containers/pull", s.containerPull)
	m.HandleFunc("/api/v1/containers/create", s.containerCreate)
	m.HandleFunc("/api/v1/images", s.images)
	m.HandleFunc("/api/v1/compose", s.compose)
	m.HandleFunc("/api/v1/compose/control", s.composeControl)
	m.HandleFunc("/api/v1/services", s.services)
	m.HandleFunc("/api/v1/services/control", s.serviceControl)
	m.HandleFunc("/api/v1/services/logs", s.serviceLogs)
}

func (s *Server) auth(w http.ResponseWriter, r *http.Request) bool {
	if r.URL.Path == "/api/v1/health" {
		return true
	}
	if subtle.ConstantTimeCompare([]byte(r.Header.Get("Authorization")), []byte("Bearer "+s.token)) != 1 {
		writeError(w, "unauthorized", 401, "authentication required")
		return false
	}
	return true
}

func writeError(w http.ResponseWriter, code string, status int, message string) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(status)
	json.NewEncoder(w).Encode(map[string]string{"error": message, "code": code})
}
func write(w http.ResponseWriter, v any) {
	w.Header().Set("Content-Type", "application/json")
	w.Header().Set("Cache-Control", "no-store, max-age=0")
	json.NewEncoder(w).Encode(v)
}

const APIVersion = "5"

func (s *Server) health(w http.ResponseWriter, r *http.Request) {
	write(w, map[string]string{"status": "ok", "version": APIVersion})
}

func (s *Server) stats(w http.ResponseWriter, r *http.Request) {
	if !s.auth(w, r) {
		return
	}
	m, memErr := mem.VirtualMemory()
	swap, _ := mem.SwapMemory()

	// One measurement: two cpu.Percent calls in a row would consume each other
	// and return noise for the per-core series.
	procSampler.mu.Lock()
	now := time.Now()
	elapsed := now.Sub(procSampler.lastAt)
	if elapsed <= 0 {
		elapsed = time.Second
	}
	cores, cpuErr := cpu.Percent(0, true)
	procSampler.lastAt = now
	procSampler.lastCPU = cores
	procSampler.mu.Unlock()

	cpuPercent := 0.0
	if len(cores) > 0 {
		total := 0.0
		for _, c := range cores {
			total += c
		}
		cpuPercent = total / float64(len(cores))
	}

	avg, loadErr := load.Avg()
	up, upErr := host.Uptime()

	memPct, swapPct := 0.0, 0.0
	if m != nil && m.Total > 0 {
		memPct = float64(m.Used) / float64(m.Total) * 100
	}
	if swap != nil && swap.Total > 0 {
		swapPct = float64(swap.Used) / float64(swap.Total) * 100
	}
	net := network()
	historyStore(now, cpuPercent, memPct, swapPct, net.RxBps, net.TxBps)

	out := map[string]any{
		"cpu_percent": cpuPercent,
		"cpu_cores":   cores,
		"memory":      m,
		"swap":        swap,
		"load":        avg,
		"uptime":      up,
		"network":     net,
		"sampled_at":  now.UnixMilli(),
		"elapsed_ms":  elapsed.Milliseconds(),
		"errors": map[string]bool{
			"memory": memErr != nil,
			"cpu":    cpuErr != nil,
			"load":   loadErr != nil,
			"uptime": upErr != nil,
		},
	}
	write(w, out)
}

type ProcessInfo struct {
	PID    int32   `json:"pid"`
	Name   string  `json:"name"`
	CPU    float64 `json:"cpu_percent"`
	Memory uint64  `json:"memory_bytes"`
	MemPct float64 `json:"memory_percent"`
	User   string  `json:"user"`
	State  string  `json:"state"`
}

func (s *Server) processes(w http.ResponseWriter, r *http.Request) {
	if !s.auth(w, r) {
		return
	}
	ps, _ := process.Processes()
	total, _ := mem.VirtualMemory()
	var totalMem uint64
	if total != nil {
		totalMem = total.Total
	}

	now := time.Now()
	procSampler.mu.Lock()
	prev := procSampler.prev
	procSampler.mu.Unlock()
	next := make(map[int32]procSample, len(ps))

	out := make([]ProcessInfo, 0, len(ps))
	for _, p := range ps {
		mi, e := p.MemoryInfo()
		if e != nil {
			continue
		}
		name, _ := p.Name()
		ts, err := p.Times()
		if err != nil {
			continue
		}
		ticks := ts.User + ts.System

		cpuPct := 0.0
		if old, ok := prev[p.Pid]; ok {
			if dt := now.Sub(old.at).Seconds(); dt > 0.05 {
				cpuPct = (ticks - old.cpu) / dt * 100
				if cpuPct < 0 {
					cpuPct = 0
				}
				if cpuPct > 100 {
					cpuPct = 100
				}
			}
		}

		memPct := 0.0
		if totalMem > 0 {
			memPct = float64(mi.RSS) / float64(totalMem) * 100
		}
		user, _ := p.Username()
		status, _ := p.Status()
		state := ""
		if len(status) > 0 {
			state = status[0]
		}

		out = append(out, ProcessInfo{
			PID:    p.Pid,
			Name:   name,
			CPU:    cpuPct,
			Memory: mi.RSS,
			MemPct: memPct,
			User:   user,
			State:  state,
		})
		next[p.Pid] = procSample{at: now, cpu: ticks}
	}
	procSampler.mu.Lock()
	procSampler.prev = next
	procSampler.mu.Unlock()

	sort.Slice(out, func(i, j int) bool {
		if out[i].CPU == out[j].CPU {
			return out[i].Memory > out[j].Memory
		}
		return out[i].CPU > out[j].CPU
	})
	if len(out) > 30 {
		out = out[:30]
	}
	write(w, out)
}

func (s *Server) containers(w http.ResponseWriter, r *http.Request) {
	if !s.auth(w, r) {
		return
	}
	if s.docker == nil {
		writeError(w, "docker_unavailable", 503, "docker is not available")
		return
	}
	v, e := s.docker.List(r.Context())
	if e != nil {
		writeError(w, "docker_list_failed", 500, e.Error())
		return
	}
	write(w, v)
}

func (s *Server) control(w http.ResponseWriter, r *http.Request) {
	if !s.auth(w, r) {
		return
	}
	var x struct {
		ContainerID string `json:"container_id"`
		Action      string `json:"action"`
	}
	if json.NewDecoder(r.Body).Decode(&x) != nil || s.docker == nil {
		writeError(w, "bad_request", 400, "invalid container request")
		return
	}
	if e := s.docker.Control(r.Context(), x.ContainerID, x.Action); e != nil {
		writeError(w, "container_control_failed", 400, e.Error())
		return
	}
	write(w, map[string]string{"status": "ok"})
}
