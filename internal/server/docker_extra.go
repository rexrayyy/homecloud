package server

import (
	"bufio"
	"context"
	"encoding/json"
	"fmt"
	"io"
	"sort"
	"strconv"
	"strings"
	"sync"
	"time"

	"github.com/docker/docker/api/types"
	"github.com/docker/docker/api/types/container"
	"github.com/docker/docker/api/types/filters"
)

// ContainerLogs returns the most recent log lines for a container.
func (d *DockerController) Logs(ctx context.Context, id string, tail int) (string, error) {
	if id == "" {
		return "", fmt.Errorf("container id required")
	}
	if tail <= 0 || tail > 2000 {
		tail = 200
	}
	cctx, cancel := context.WithTimeout(ctx, 10*time.Second)
	defer cancel()
	rc, err := d.client.ContainerLogs(cctx, id, types.ContainerLogsOptions{
		ShowStdout: true, ShowStderr: true, Tail: strconv.Itoa(tail), Timestamps: true,
	})
	if err != nil {
		return "", err
	}
	defer rc.Close()
	raw, _ := io.ReadAll(io.LimitReader(rc, 1<<20))
	// Docker multiplexes stdout/stderr with an 8-byte header per frame.
	var sb strings.Builder
	br := bufio.NewReader(strings.NewReader(string(raw)))
	hdr := make([]byte, 8)
	frames := 0
	for {
		if _, err := io.ReadFull(br, hdr); err != nil {
			break
		}
		size := int(hdr[4])<<24 | int(hdr[5])<<16 | int(hdr[6])<<8 | int(hdr[7])
		if size < 0 || size > 4*1024*1024 {
			break
		}
		buf := make([]byte, size)
		if _, err := io.ReadFull(br, buf); err != nil {
			break
		}
		sb.Write(buf)
		frames++
		if sb.Len() > 1<<20 {
			break
		}
	}
	if frames == 0 {
		// Some drivers (e.g. TTY) return raw text without a multiplex header.
		return string(raw), nil
	}
	return sb.String(), nil
}

// ContainerStats samples a short CPU/memory reading for every container.
type containerStat struct {
	ID       string  `json:"id"`
	Name     string  `json:"name"`
	CPUPct   float64 `json:"cpu_percent"`
	MemUsage uint64  `json:"mem_usage"`
	MemLimit uint64  `json:"mem_limit"`
	MemPct   float64 `json:"mem_percent"`
	State    string  `json:"state"`
	Health   string  `json:"health"`
}

var statsCache struct {
	sync.Mutex
	at   time.Time
	data []containerStat
}

func (d *DockerController) Stats(ctx context.Context) ([]containerStat, error) {
	statsCache.Lock()
	if time.Since(statsCache.at) < 2*time.Second && statsCache.data != nil {
		out := statsCache.data
		statsCache.Unlock()
		return out, nil
	}
	statsCache.Unlock()

	list, err := d.client.ContainerList(ctx, types.ContainerListOptions{All: true})
	if err != nil {
		return nil, err
	}
	var out []containerStat
	for _, c := range list {
		name := ""
		if len(c.Names) > 0 {
			name = strings.TrimPrefix(c.Names[0], "/")
		}
		s := containerStat{ID: c.ID, Name: name, State: c.State, Health: healthOf(c)}
		if c.State == "running" {
			r, e := d.client.ContainerStatsOneShot(ctx, c.ID)
			if e == nil {
				s2, perr := parseStats(r.Body)
				r.Body.Close()
				if perr == nil {
					s.CPUPct = s2.CPUPct
					s.MemUsage = s2.MemUsage
					s.MemLimit = s2.MemLimit
					s.MemPct = s2.MemPct
				}
			}
		}
		out = append(out, s)
	}
	sort.Slice(out, func(i, j int) bool { return strings.ToLower(out[i].Name) < strings.ToLower(out[j].Name) })
	statsCache.Lock()
	statsCache.at = time.Now()
	statsCache.data = out
	statsCache.Unlock()
	return out, nil
}

func healthOf(c types.Container) string {
	if c.Status == "" {
		return ""
	}
	if i := strings.Index(c.Status, "("); i >= 0 {
		inner := strings.TrimSuffix(c.Status[i+1:], ")")
		if strings.HasPrefix(inner, "healthy") {
			return "healthy"
		}
		if strings.HasPrefix(inner, "unhealthy") {
			return "unhealthy"
		}
		if strings.HasPrefix(inner, "health") {
			return "starting"
		}
	}
	return ""
}

type rawStats struct {
	CPUStats struct {
		CPUUsage struct {
			TotalUsage uint64 `json:"total_usage"`
		} `json:"cpu_usage"`
		SystemUsage uint64 `json:"system_cpu_usage"`
		OnlineCPUs  uint32 `json:"online_cpus"`
	} `json:"cpu_stats"`
	PreCPUStats struct {
		CPUUsage struct {
			TotalUsage uint64 `json:"total_usage"`
		} `json:"cpu_usage"`
		SystemUsage uint64 `json:"system_cpu_usage"`
	} `json:"precpu_stats"`
	MemoryStats struct {
		Usage uint64 `json:"usage"`
		Limit uint64 `json:"limit"`
		Stats struct {
			Cache uint64 `json:"cache"`
		} `json:"stats"`
	} `json:"memory_stats"`
}

func parseStats(body io.Reader) (containerStat, error) {
	var r rawStats
	if err := json.NewDecoder(io.LimitReader(body, 4*1024*1024)).Decode(&r); err != nil {
		return containerStat{}, err
	}
	out := containerStat{}
	cpuDelta := float64(r.CPUStats.CPUUsage.TotalUsage) - float64(r.PreCPUStats.CPUUsage.TotalUsage)
	sysDelta := float64(r.CPUStats.SystemUsage) - float64(r.PreCPUStats.SystemUsage)
	cpus := r.CPUStats.OnlineCPUs
	if cpus == 0 {
		cpus = 1
	}
	if sysDelta > 0 && cpuDelta > 0 {
		out.CPUPct = (cpuDelta / sysDelta) * float64(cpus) * 100
	}
	mem := r.MemoryStats.Usage
	if c := r.MemoryStats.Stats.Cache; c > 0 && c < mem {
		mem -= c
	}
	out.MemUsage = mem
	out.MemLimit = r.MemoryStats.Limit
	if out.MemLimit > 0 {
		out.MemPct = float64(mem) / float64(out.MemLimit) * 100
	}
	return out, nil
}

// Remove stops and removes a container.
func (d *DockerController) Remove(ctx context.Context, id string, force bool) error {
	if id == "" {
		return fmt.Errorf("container id required")
	}
	return d.client.ContainerRemove(ctx, id, types.ContainerRemoveOptions{Force: force, RemoveVolumes: false})
}

// PullImage pulls the newest image used by a container and returns the image ref.
func (d *DockerController) PullImage(ctx context.Context, id string) (string, error) {
	if id == "" {
		return "", fmt.Errorf("container id required")
	}
	info, err := d.client.ContainerInspect(ctx, id)
	if err != nil {
		return "", err
	}
	ref := info.Config.Image
	if ref == "" {
		return "", fmt.Errorf("container has no image reference")
	}
	cctx, cancel := context.WithTimeout(ctx, 5*time.Minute)
	defer cancel()
	rc, err := d.client.ImagePull(cctx, ref, types.ImagePullOptions{})
	if err != nil {
		return "", err
	}
	defer rc.Close()
	io.Copy(io.Discard, io.LimitReader(rc, 64*1024*1024))
	return ref, nil
}

// ComposeProjects lists docker compose projects and their service counts.
type composeProject struct {
	Name     string   `json:"name"`
	Status   string   `json:"status"`
	Config   string   `json:"config_files"`
	Services []string `json:"services"`
}

func (d *DockerController) ComposeProjects(ctx context.Context) ([]composeProject, error) {
	list, err := d.client.ContainerList(ctx, types.ContainerListOptions{All: true, Filters: filters.NewArgs()})
	if err != nil {
		return nil, err
	}
	projects := map[string]*composeProject{}
	for _, c := range list {
		proj := c.Labels["com.docker.compose.project"]
		if proj == "" {
			continue
		}
		p, ok := projects[proj]
		if !ok {
			p = &composeProject{Name: proj, Config: c.Labels["com.docker.compose.project.config_files"]}
			projects[proj] = p
		}
		if svc := c.Labels["com.docker.compose.service"]; svc != "" {
			p.Services = append(p.Services, svc)
		}
	}
	out := make([]composeProject, 0, len(projects))
	for _, p := range projects {
		sort.Strings(p.Services)
		p.Status = fmt.Sprintf("%d service(s)", len(p.Services))
		out = append(out, *p)
	}
	sort.Slice(out, func(i, j int) bool { return out[i].Name < out[j].Name })
	return out, nil
}

// ComposeAction runs `docker compose -f <file> <action>` for a project.
func (d *DockerController) ComposeAction(ctx context.Context, configFile, action string) (string, error) {
	return runCompose(ctx, configFile, action)
}

var _ = container.StopOptions{}
