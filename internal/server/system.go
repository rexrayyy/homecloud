package server

import (
	"bufio"
	"context"
	"fmt"
	"os/exec"
	"regexp"
	"sort"
	"strconv"
	"strings"
	"sync"
	"time"

	"github.com/shirou/gopsutil/v3/disk"
	"github.com/shirou/gopsutil/v3/host"
)

// ---- Disk usage ----

type diskUsage struct {
	Device  string  `json:"device"`
	Mount   string  `json:"mount"`
	Fstype  string  `json:"fstype"`
	Total   uint64  `json:"total"`
	Used    uint64  `json:"used"`
	Free    uint64  `json:"free"`
	UsedPct float64 `json:"used_pct"`
}

func disks() ([]diskUsage, error) {
	parts, err := disk.Partitions(false)
	if err != nil {
		return nil, err
	}
	out := make([]diskUsage, 0, len(parts))
	seen := map[string]bool{}
	for _, p := range parts {
		// Only the root filesystem is shown; the dashboard deliberately hides
		// tmpfs, squashfs and nested mount points.
		if p.Mountpoint != "/" {
			continue
		}
		if seen[p.Mountpoint] {
			continue
		}
		seen[p.Mountpoint] = true
		u, err := disk.Usage(p.Mountpoint)
		if err != nil {
			continue
		}
		if u.Total == 0 {
			continue
		}
		out = append(out, diskUsage{
			Device: p.Device, Mount: p.Mountpoint, Fstype: p.Fstype,
			Total: u.Total, Used: u.Used, Free: u.Free, UsedPct: u.UsedPercent,
		})
	}
	sort.Slice(out, func(i, j int) bool { return out[i].Mount < out[j].Mount })
	return out, nil
}

// ---- Temperatures + host info ----

type sensorInfo struct {
	CPU        float64 `json:"cpu"`
	Max        float64 `json:"max"`
	HostName   string  `json:"hostname"`
	Platform   string  `json:"platform"`
	Kernel     string  `json:"kernel"`
	Cores      int     `json:"cores"`
	CPUModel   string  `json:"cpu_model"`
	HasSensors bool    `json:"has_sensors"`
}

func sensors() sensorInfo {
	info := sensorInfo{}
	temps, err := host.SensorsTemperatures()
	if err == nil {
		info.HasSensors = len(temps) > 0
		for _, t := range temps {
			if t.Temperature <= 0 {
				continue
			}
			if t.Temperature > info.Max {
				info.Max = t.Temperature
			}
			key := strings.ToLower(t.SensorKey)
			if strings.Contains(key, "cpu") || strings.Contains(key, "core") || strings.Contains(key, "package") {
				if t.Temperature > info.CPU {
					info.CPU = t.Temperature
				}
			}
		}
	}
	if hi, err := host.Info(); err == nil {
		info.HostName = hi.Hostname
		info.Platform = hi.Platform + " " + hi.PlatformVersion
		info.Kernel = hi.KernelVersion
	}
	return info
}

// ---- Network throughput ----

type netCounters struct {
	at    time.Time
	rx    uint64
	tx    uint64
	iface string
}

var (
	netMu   sync.Mutex
	netLast netCounters
)

type netStats struct {
	RxBytes  uint64  `json:"rx_bytes"`
	TxBytes  uint64  `json:"tx_bytes"`
	RxBps    float64 `json:"rx_bps"`
	TxBps    float64 `json:"tx_bps"`
	Iface    string  `json:"iface"`
	External string  `json:"external"`
}

func network() netStats {
	out := netStats{}
	counters, err := readNetDev()
	now := time.Now()
	if err == nil {
		out.RxBytes, out.TxBytes, out.Iface = counters.rx, counters.tx, counters.iface
	}
	netMu.Lock()
	if !netLast.at.IsZero() && err == nil {
		dt := now.Sub(netLast.at).Seconds()
		if dt > 0.2 {
			if out.RxBytes >= netLast.rx {
				out.RxBps = float64(out.RxBytes-netLast.rx) / dt
			}
			if out.TxBytes >= netLast.tx {
				out.TxBps = float64(out.TxBytes-netLast.tx) / dt
			}
		}
	}
	if err == nil {
		netLast = netCounters{at: now, rx: out.RxBytes, tx: out.TxBytes}
	}
	netMu.Unlock()
	return out
}

func readNetDev() (netCounters, error) {
	f, err := exec.Command("cat", "/proc/net/dev").Output()
	if err != nil {
		return netCounters{}, err
	}
	var rx, tx uint64
	var iface string
	sc := bufio.NewScanner(strings.NewReader(string(f)))
	for sc.Scan() {
		line := sc.Text()
		i := strings.Index(line, ":")
		if i < 0 {
			continue
		}
		name := strings.TrimSpace(line[:i])
		if name == "lo" || strings.HasPrefix(name, "docker") || strings.HasPrefix(name, "veth") || strings.HasPrefix(name, "br-") {
			continue
		}
		fields := strings.Fields(line[i+1:])
		if len(fields) < 9 {
			continue
		}
		r, e1 := strconv.ParseUint(fields[0], 10, 64)
		t, e2 := strconv.ParseUint(fields[8], 10, 64)
		if e1 != nil || e2 != nil {
			continue
		}
		if iface == "" {
			iface = name
		}
		rx += r
		tx += t
	}
	return netCounters{rx: rx, tx: tx, iface: iface}, nil
}

// ---- systemd services ----

type serviceInfo struct {
	Name        string `json:"name"`
	Description string `json:"description"`
	Load        string `json:"load"`
	Active      string `json:"active"`
	Sub         string `json:"sub"`
}

func systemctlAvailable() bool {
	_, err := exec.LookPath("systemctl")
	return err == nil
}

func listServices(ctx context.Context) ([]serviceInfo, error) {
	cctx, cancel := context.WithTimeout(ctx, 8*time.Second)
	defer cancel()
	out, err := exec.CommandContext(cctx, "systemctl", "list-units", "--type=service", "--all", "--no-legend", "--no-pager", "--plain").Output()
	if err != nil {
		return nil, err
	}
	var list []serviceInfo
	sc := bufio.NewScanner(strings.NewReader(string(out)))
	for sc.Scan() {
		line := strings.TrimSpace(sc.Text())
		if line == "" {
			continue
		}
		fields := strings.Fields(line)
		if len(fields) < 4 {
			continue
		}
		name := strings.TrimPrefix(fields[0], "\u25cf")
		name = strings.TrimSpace(name)
		if name == "" || !strings.HasSuffix(name, ".service") {
			continue
		}
		s := serviceInfo{Name: name, Load: fields[1], Active: fields[2], Sub: fields[3]}
		if len(fields) > 4 {
			s.Description = strings.Join(fields[4:], " ")
		}
		list = append(list, s)
	}
	sort.Slice(list, func(i, j int) bool {
		rank := func(a string) int {
			switch a {
			case "active":
				return 0
			case "activating":
				return 1
			case "failed":
				return 2
			}
			return 3
		}
		ri, rj := rank(list[i].Active), rank(list[j].Active)
		if ri != rj {
			return ri < rj
		}
		return list[i].Name < list[j].Name
	})
	return list, nil
}

var safeUnit = regexp.MustCompile(`^[A-Za-z0-9@_.:\\-]{1,128}\.service$`)

func serviceAction(ctx context.Context, unit, action string) (string, error) {
	if !safeUnit.MatchString(unit) {
		return "", fmt.Errorf("invalid unit name")
	}
	switch action {
	case "start", "stop", "restart", "enable", "disable":
	default:
		return "", fmt.Errorf("unsupported action %q", action)
	}
	cctx, cancel := context.WithTimeout(ctx, 25*time.Second)
	defer cancel()
	out, err := exec.CommandContext(cctx, "systemctl", action, unit).CombinedOutput()
	msg := strings.TrimSpace(string(out))
	if err != nil {
		if msg == "" {
			msg = err.Error()
		}
		return "", fmt.Errorf("%s", msg)
	}
	return "ok", nil
}

func serviceLogs(ctx context.Context, unit string, lines int) (string, error) {
	if !safeUnit.MatchString(unit) {
		return "", fmt.Errorf("invalid unit name")
	}
	if lines <= 0 || lines > 2000 {
		lines = 200
	}
	cctx, cancel := context.WithTimeout(ctx, 12*time.Second)
	defer cancel()
	out, err := exec.CommandContext(cctx, "journalctl", "-u", unit, "-n", strconv.Itoa(lines), "--no-pager", "--output=short-iso").CombinedOutput()
	if err != nil && len(out) == 0 {
		return "", err
	}
	return string(out), nil
}
