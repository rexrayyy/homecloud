package server

import (
	"sync"
	"time"
)

// history keeps a bounded in-memory ring of samples per metric series so the
// dashboard can draw charts for several windows without a database.
const (
	historyMaxAge = 7 * 24 * time.Hour
	historyMaxLen = 20160 // 7 days at 30s spacing
)

type sample struct {
	T time.Time `json:"t"`
	V float64   `json:"v"`
}

type series struct {
	mu  sync.Mutex
	buf []sample
}

func (s *series) add(t time.Time, v float64) {
	s.mu.Lock()
	defer s.mu.Unlock()
	s.buf = append(s.buf, sample{T: t, V: v})
	cut := t.Add(-historyMaxAge)
	i := 0
	for i < len(s.buf) && s.buf[i].T.Before(cut) {
		i++
	}
	if i > 0 {
		s.buf = s.buf[i:]
	}
	if len(s.buf) > historyMaxLen {
		s.buf = s.buf[len(s.buf)-historyMaxLen:]
	}
}

func (s *series) since(d time.Duration, now time.Time) []sample {
	s.mu.Lock()
	defer s.mu.Unlock()
	cut := now.Add(-d)
	out := make([]sample, 0, len(s.buf))
	for _, x := range s.buf {
		if !x.T.Before(cut) {
			out = append(out, x)
		}
	}
	return out
}

var (
	histCPU  series
	histMem  series
	histSwap series
	histRx   series
	histTx   series
)

// historyStore records one point per metric for the requested window.
func historyStore(now time.Time, cpuPct, memPct, swapPct float64, rxBps, txBps float64) {
	histCPU.add(now, cpuPct)
	histMem.add(now, memPct)
	histSwap.add(now, swapPct)
	histRx.add(now, rxBps)
	histTx.add(now, txBps)
}

func parseWindow(s string) time.Duration {
	switch s {
	case "1h":
		return time.Hour
	case "24h":
		return 24 * time.Hour
	case "7d", "":
		return 7 * 24 * time.Hour
	}
	return 7 * 24 * time.Hour
}
