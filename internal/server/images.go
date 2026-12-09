package server

import (
	"context"
	"fmt"
	"strconv"
	"strings"

	"github.com/docker/docker/api/types"
	"github.com/docker/docker/api/types/container"
	"github.com/docker/go-connections/nat"
)

// imageInfo is the subset of a Docker image the desktop client needs.
type imageInfo struct {
	ID      string   `json:"id"`
	Tags    []string `json:"repo_tags"`
	Size    int64    `json:"size"`
	Created int64    `json:"created"`
}

func (d *DockerController) Images(ctx context.Context) ([]imageInfo, error) {
	list, err := d.client.ImageList(ctx, types.ImageListOptions{})
	if err != nil {
		return nil, err
	}
	out := make([]imageInfo, 0, len(list))
	for _, img := range list {
		out = append(out, imageInfo{
			ID: img.ID, Tags: img.RepoTags, Size: img.Size, Created: img.Created,
		})
	}
	return out, nil
}

type runContainerRequest struct {
	Image   string `json:"image"`
	Name    string `json:"name"`
	Ports   string `json:"ports"`
	Command string `json:"command"`
}

// Run creates and starts a container from an image. Ports use "host:container"
// pairs separated by commas; the protocol defaults to tcp.
func (d *DockerController) Run(ctx context.Context, req runContainerRequest) (string, error) {
	image := strings.TrimSpace(req.Image)
	if image == "" {
		return "", fmt.Errorf("image is required")
	}
	exposed, binds, err := parsePortMappings(req.Ports)
	if err != nil {
		return "", err
	}
	cfg := &container.Config{Image: image, ExposedPorts: exposed}
	if cmd := strings.TrimSpace(req.Command); cmd != "" {
		cfg.Cmd = strings.Fields(cmd)
	}
	hostCfg := &container.HostConfig{
		PortBindings:  binds,
		RestartPolicy: container.RestartPolicy{Name: "unless-stopped"},
	}
	name := strings.TrimSpace(req.Name)
	if len(name) > 128 || strings.ContainsAny(name, "\x00\r\n/\\ ") {
		return "", fmt.Errorf("invalid container name")
	}
	resp, err := d.client.ContainerCreate(ctx, cfg, hostCfg, nil, nil, name)
	if err != nil {
		return "", err
	}
	if err := d.client.ContainerStart(ctx, resp.ID, types.ContainerStartOptions{}); err != nil {
		return resp.ID, err
	}
	return resp.ID, nil
}

func parsePortMappings(spec string) (nat.PortSet, nat.PortMap, error) {
	exposed := nat.PortSet{}
	binds := nat.PortMap{}
	spec = strings.TrimSpace(spec)
	if spec == "" {
		return exposed, binds, nil
	}
	for _, item := range strings.Split(spec, ",") {
		item = strings.TrimSpace(item)
		if item == "" {
			continue
		}
		parts := strings.Split(item, ":")
		if len(parts) != 2 {
			return nil, nil, fmt.Errorf("port mapping %q must look like host:container", item)
		}
		hostPort, containerPort := strings.TrimSpace(parts[0]), strings.TrimSpace(parts[1])
		proto := "tcp"
		if i := strings.Index(containerPort, "/"); i >= 0 {
			proto = containerPort[i+1:]
			containerPort = containerPort[:i]
		}
		if !validPort(hostPort) || !validPort(containerPort) {
			return nil, nil, fmt.Errorf("invalid port in %q", item)
		}
		p, err := nat.NewPort(proto, containerPort)
		if err != nil {
			return nil, nil, err
		}
		exposed[p] = struct{}{}
		binds[p] = append(binds[p], nat.PortBinding{HostIP: "0.0.0.0", HostPort: hostPort})
	}
	return exposed, binds, nil
}

func validPort(s string) bool {
	n, err := strconv.Atoi(s)
	return err == nil && n >= 1 && n <= 65535
}
