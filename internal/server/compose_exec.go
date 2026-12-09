package server

import (
	"context"
	"fmt"
	"os/exec"
	"strings"
	"time"
)

func runCompose(ctx context.Context, configFile, action string) (string, error) {
	switch action {
	case "up", "down", "restart", "pull":
	default:
		return "", fmt.Errorf("unsupported compose action %q", action)
	}
	if configFile == "" || strings.ContainsAny(configFile, "\x00\r\n") {
		return "", fmt.Errorf("compose config file required")
	}
	cctx, cancel := context.WithTimeout(ctx, 2*time.Minute)
	defer cancel()
	args := []string{"compose", "-f", configFile}
	if action == "up" {
		args = append(args, "up", "-d")
	} else {
		args = append(args, action)
	}
	out, err := exec.CommandContext(cctx, "docker", args...).CombinedOutput()
	msg := strings.TrimSpace(string(out))
	if err != nil {
		if msg == "" {
			msg = err.Error()
		}
		return "", fmt.Errorf("%s", msg)
	}
	return msg, nil
}
