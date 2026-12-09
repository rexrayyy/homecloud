package server

import (
	"encoding/json"
	"io"
	"net/http"
	"strconv"
	"time"
)

func (s *Server) history(w http.ResponseWriter, r *http.Request) {
	if !s.auth(w, r) {
		return
	}
	win := parseWindow(r.URL.Query().Get("window"))
	now := time.Now()
	write(w, map[string]any{
		"window":   r.URL.Query().Get("window"),
		"cpu":      histCPU.since(win, now),
		"memory":   histMem.since(win, now),
		"swap":     histSwap.since(win, now),
		"rx":       histRx.since(win, now),
		"tx":       histTx.since(win, now),
		"sampled_at": now.UnixMilli(),
	})
}

func (s *Server) disks(w http.ResponseWriter, r *http.Request) {
	if !s.auth(w, r) {
		return
	}
	list, err := disks()
	if err != nil {
		writeError(w, "disks_failed", 500, err.Error())
		return
	}
	write(w, list)
}

func (s *Server) sensors(w http.ResponseWriter, r *http.Request) {
	if !s.auth(w, r) {
		return
	}
	write(w, sensors())
}

func (s *Server) network(w http.ResponseWriter, r *http.Request) {
	if !s.auth(w, r) {
		return
	}
	write(w, network())
}

func (s *Server) containerLogs(w http.ResponseWriter, r *http.Request) {
	if !s.auth(w, r) {
		return
	}
	if s.docker == nil {
		writeError(w, "docker_unavailable", 503, "docker is not available")
		return
	}
	id := r.URL.Query().Get("id")
	tail, _ := strconv.Atoi(r.URL.Query().Get("tail"))
	logs, err := s.docker.Logs(r.Context(), id, tail)
	if err != nil {
		writeError(w, "docker_logs_failed", 500, err.Error())
		return
	}
	write(w, map[string]string{"logs": logs})
}

func (s *Server) containerStats(w http.ResponseWriter, r *http.Request) {
	if !s.auth(w, r) {
		return
	}
	if s.docker == nil {
		writeError(w, "docker_unavailable", 503, "docker is not available")
		return
	}
	stats, err := s.docker.Stats(r.Context())
	if err != nil {
		writeError(w, "docker_stats_failed", 500, err.Error())
		return
	}
	write(w, stats)
}

func (s *Server) containerRemove(w http.ResponseWriter, r *http.Request) {
	if !s.auth(w, r) {
		return
	}
	if s.docker == nil {
		writeError(w, "docker_unavailable", 503, "docker is not available")
		return
	}
	var x struct {
		ContainerID string `json:"container_id"`
		Force       bool   `json:"force"`
	}
	if json.NewDecoder(r.Body).Decode(&x) != nil || x.ContainerID == "" {
		writeError(w, "bad_request", 400, "invalid remove request")
		return
	}
	if err := s.docker.Remove(r.Context(), x.ContainerID, x.Force); err != nil {
		writeError(w, "container_remove_failed", 400, err.Error())
		return
	}
	write(w, map[string]string{"status": "ok"})
}

func (s *Server) containerCreate(w http.ResponseWriter, r *http.Request) {
	if !s.auth(w, r) {
		return
	}
	if s.docker == nil {
		writeError(w, "docker_unavailable", 503, "docker is not available")
		return
	}
	var req runContainerRequest
	if json.NewDecoder(io.LimitReader(r.Body, 8192)).Decode(&req) != nil {
		writeError(w, "bad_request", 400, "invalid create request")
		return
	}
	id, err := s.docker.Run(r.Context(), req)
	if err != nil {
		writeError(w, "container_create_failed", 400, err.Error())
		return
	}
	write(w, map[string]string{"status": "ok", "id": id})
}

func (s *Server) images(w http.ResponseWriter, r *http.Request) {
	if !s.auth(w, r) {
		return
	}
	if s.docker == nil {
		writeError(w, "docker_unavailable", 503, "docker is not available")
		return
	}
	list, err := s.docker.Images(r.Context())
	if err != nil {
		writeError(w, "images_failed", 500, err.Error())
		return
	}
	write(w, list)
}

func (s *Server) containerPull(w http.ResponseWriter, r *http.Request) {
	if !s.auth(w, r) {
		return
	}
	if s.docker == nil {
		writeError(w, "docker_unavailable", 503, "docker is not available")
		return
	}
	var x struct {
		ContainerID string `json:"container_id"`
	}
	if json.NewDecoder(r.Body).Decode(&x) != nil || x.ContainerID == "" {
		writeError(w, "bad_request", 400, "invalid pull request")
		return
	}
	ref, err := s.docker.PullImage(r.Context(), x.ContainerID)
	if err != nil {
		writeError(w, "container_pull_failed", 400, err.Error())
		return
	}
	write(w, map[string]string{"status": "ok", "image": ref})
}

func (s *Server) compose(w http.ResponseWriter, r *http.Request) {
	if !s.auth(w, r) {
		return
	}
	if s.docker == nil {
		writeError(w, "docker_unavailable", 503, "docker is not available")
		return
	}
	list, err := s.docker.ComposeProjects(r.Context())
	if err != nil {
		writeError(w, "compose_list_failed", 500, err.Error())
		return
	}
	write(w, list)
}

func (s *Server) composeControl(w http.ResponseWriter, r *http.Request) {
	if !s.auth(w, r) {
		return
	}
	if s.docker == nil {
		writeError(w, "docker_unavailable", 503, "docker is not available")
		return
	}
	var x struct {
		ConfigFile string `json:"config_file"`
		Action     string `json:"action"`
	}
	if json.NewDecoder(r.Body).Decode(&x) != nil {
		writeError(w, "bad_request", 400, "invalid compose request")
		return
	}
	msg, err := s.docker.ComposeAction(r.Context(), x.ConfigFile, x.Action)
	if err != nil {
		writeError(w, "compose_control_failed", 400, err.Error())
		return
	}
	write(w, map[string]string{"status": "ok", "output": msg})
}

func (s *Server) services(w http.ResponseWriter, r *http.Request) {
	if !s.auth(w, r) {
		return
	}
	if !systemctlAvailable() {
		writeError(w, "systemd_unavailable", 503, "systemctl is not available")
		return
	}
	list, err := listServices(r.Context())
	if err != nil {
		writeError(w, "services_failed", 500, err.Error())
		return
	}
	write(w, list)
}

func (s *Server) serviceControl(w http.ResponseWriter, r *http.Request) {
	if !s.auth(w, r) {
		return
	}
	var x struct {
		Unit   string `json:"unit"`
		Action string `json:"action"`
	}
	if json.NewDecoder(r.Body).Decode(&x) != nil {
		writeError(w, "bad_request", 400, "invalid service request")
		return
	}
	msg, err := serviceAction(r.Context(), x.Unit, x.Action)
	if err != nil {
		writeError(w, "service_control_failed", 400, err.Error())
		return
	}
	write(w, map[string]string{"status": msg})
}

func (s *Server) serviceLogs(w http.ResponseWriter, r *http.Request) {
	if !s.auth(w, r) {
		return
	}
	unit := r.URL.Query().Get("unit")
	tail, _ := strconv.Atoi(r.URL.Query().Get("lines"))
	logs, err := serviceLogs(r.Context(), unit, tail)
	if err != nil {
		writeError(w, "service_logs_failed", 500, err.Error())
		return
	}
	write(w, map[string]string{"logs": logs})
}
