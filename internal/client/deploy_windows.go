package client

import (
	"bytes"
	"context"
	_ "embed"
	"fmt"
	"io"
	"net"
	"net/http"
	"regexp"
	"strings"
	"time"

	"golang.org/x/crypto/ssh"
)

//go:embed payload/homecloud-linux-amd64
var linuxServer []byte

// SSHConfig is supplied by the local desktop form. Passwords are never persisted.
type SSHConfig struct {
	Host        string `json:"host"`
	Port        int    `json:"port"`
	ServerPort  int    `json:"serverPort"`
	User        string `json:"user"`
	Password    string `json:"password"`
	Fingerprint string `json:"fingerprint"`
	AllowUpdate bool   `json:"allowUpdate"`
}

func sshAddress(c SSHConfig) (string, error) {
	if strings.TrimSpace(c.Host) == "" || strings.ContainsAny(c.Host, " /\\\r\n\t") || c.Port < 1 || c.Port > 65535 {
		return "", fmt.Errorf("укажите IP/имя хоста и SSH-порт 1–65535")
	}
	return net.JoinHostPort(c.Host, fmt.Sprint(c.Port)), nil
}

// ProbeHostKey reads the untrusted fingerprint without sending a password.
// The user must verify it via a separate trusted channel before deployment.
func (a *App) ProbeHostKey(c SSHConfig) (string, error) {
	var fingerprint string
	conn, err := connectSSH(c, func(_ string, _ net.Addr, key ssh.PublicKey) error {
		fingerprint = ssh.FingerprintSHA256(key)
		return fmt.Errorf("host key probe complete")
	}, false)
	if conn != nil {
		conn.Close()
	}
	if fingerprint != "" {
		return fingerprint, nil
	}
	return "", err
}

func connectSSH(c SSHConfig, callback ssh.HostKeyCallback, authenticate bool) (*ssh.Client, error) {
	addr, err := sshAddress(c)
	if err != nil {
		return nil, err
	}
	config := &ssh.ClientConfig{User: c.User, HostKeyCallback: callback, Timeout: 15 * time.Second}
	if authenticate {
		config.Auth = []ssh.AuthMethod{ssh.Password(c.Password)}
	}
	raw, err := net.DialTimeout("tcp", addr, 15*time.Second)
	if err != nil {
		return nil, err
	}
	raw.SetDeadline(time.Now().Add(30 * time.Second))
	cc, chans, reqs, err := ssh.NewClientConn(raw, addr, config)
	if err != nil {
		raw.Close()
		return nil, err
	}
	raw.SetDeadline(time.Time{})
	return ssh.NewClient(cc, chans, reqs), nil
}

// Deploy uploads the embedded Linux binary and starts an unprivileged background
// server. All commands are fixed strings; credentials never enter shell commands.
func (a *App) Deploy(c SSHConfig) (string, error) {
	script, err := deploymentScript(c.ServerPort)
	if err != nil {
		return "", err
	}
	if c.User == "" || c.Password == "" || !strings.HasPrefix(c.Fingerprint, "SHA256:") {
		return "", fmt.Errorf("нужны логин, пароль и подтверждённый отпечаток")
	}
	conn, err := connectSSH(c, func(_ string, _ net.Addr, key ssh.PublicKey) error {
		if ssh.FingerprintSHA256(key) != c.Fingerprint {
			return fmt.Errorf("SSH-ключ изменился: подключение заблокировано")
		}
		return nil
	}, true)
	if err != nil {
		return "", err
	}
	defer conn.Close()
	output, err := runRemoteScript(conn, script, linuxServer, 3*time.Minute)
	if err != nil {
		return "", fmt.Errorf("установка: %w\n%s", err, output)
	}
	transport := &http.Transport{DialContext: func(ctx context.Context, network, addr string) (net.Conn, error) {
		return conn.DialContext(ctx, network, addr)
	}}
	defer transport.CloseIdleConnections()
	hc := &http.Client{Transport: transport, Timeout: 3 * time.Second}
	for i := 0; i < 30; i++ {
		resp, e := hc.Get(fmt.Sprintf("http://127.0.0.1:%d/api/v1/health", c.ServerPort))
		if e == nil {
			body, _ := io.ReadAll(io.LimitReader(resp.Body, 1024))
			resp.Body.Close()
			if resp.StatusCode == 200 && strings.Contains(string(body), `"version":"`+serverAPIVersion+`"`) {
				return fmt.Sprintf("Сервер запущен и проверен через SSH. Адрес на мини-ПК: 127.0.0.1:%d. Файлы: ~/.local/share/homecloud/instances/%d; журнал: server.log. После перезагрузки нажмите запуск снова.", c.ServerPort, c.ServerPort), nil
			}
		}
		time.Sleep(time.Second)
	}
	return "", fmt.Errorf("сервер на порту %d не ответил версией %s; возможно, порт занят или установка не завершилась. Проверьте ~/.local/share/homecloud/instances/%d/server.log на мини-ПК", c.ServerPort, serverAPIVersion, c.ServerPort)
}

const serverAPIVersion = "5"

// ensureServerVersion checks the remote /api/v1/health version and, if it is
// missing or outdated, uploads the embedded build and restarts the instance on
// the same SSH connection. This keeps the client and server schema in sync.
func ensureServerVersion(conn *ssh.Client, port int, allowUpdate bool) error {
	tr := &http.Transport{DialContext: func(ctx context.Context, network, addr string) (net.Conn, error) {
		return conn.DialContext(ctx, network, addr)
	}}
	defer tr.CloseIdleConnections()
	hc := &http.Client{Transport: tr, Timeout: 4 * time.Second}
	check := func() bool {
		resp, err := hc.Get(fmt.Sprintf("http://127.0.0.1:%d/api/v1/health", port))
		if err != nil {
			return false
		}
		body, _ := io.ReadAll(io.LimitReader(resp.Body, 2048))
		resp.Body.Close()
		return resp.StatusCode == 200 && strings.Contains(string(body), "\"version\":\""+serverAPIVersion+"\"")
	}
	if check() {
		return nil
	}
	current := "1"
	if resp, err := hc.Get(fmt.Sprintf("http://127.0.0.1:%d/api/v1/health", port)); err == nil {
		body, _ := io.ReadAll(io.LimitReader(resp.Body, 2048))
		resp.Body.Close()
		if m := regexp.MustCompile(`"version"\s*:\s*"([^"]+)"`).FindSubmatch(body); len(m) == 2 {
			current = string(m[1])
		}
	}
	if !allowUpdate {
		return fmt.Errorf("server_outdated current=%s required=%s", current, serverAPIVersion)
	}
	script, err := deploymentScript(port)
	if err != nil {
		return err
	}
	output, runErr := runRemoteScript(conn, script, linuxServer, 3*time.Minute)
	if runErr != nil {
		return fmt.Errorf("auto-update of the remote server failed: %w (%s)", runErr, strings.TrimSpace(string(output)))
	}
	for i := 0; i < 60; i++ {
		if check() {
			return nil
		}
		time.Sleep(500 * time.Millisecond)
	}
	return fmt.Errorf("remote server did not report API version %s after update", serverAPIVersion)
}

// runRemoteScript runs a fixed script with the embedded server binary on stdin
// and enforces a hard deadline, because a backgrounded child can otherwise keep
// the SSH channel open and make the caller wait forever.
func runRemoteScript(conn *ssh.Client, script string, payload []byte, timeout time.Duration) ([]byte, error) {
	session, err := conn.NewSession()
	if err != nil {
		return nil, err
	}
	if payload != nil {
		session.Stdin = bytes.NewReader(payload)
	}
	type result struct {
		out []byte
		err error
	}
	done := make(chan result, 1)
	go func() {
		out, runErr := session.CombinedOutput(script)
		done <- result{out: out, err: runErr}
	}()
	timer := time.AfterFunc(timeout, func() { _ = session.Close() })
	defer timer.Stop()
	r := <-done
	session.Close()
	return r.out, r.err
}

// Only a validated integer is interpolated into the remote shell script.
func deploymentScript(port int) (string, error) {
	if port < 1024 || port > 65535 {
		return "", fmt.Errorf("порт сервера должен быть от 1024 до 65535")
	}
	out := strings.ReplaceAll(deployScript, "__SERVER_PORT__", fmt.Sprint(port))
	out = strings.ReplaceAll(out, "__API_VERSION__", serverAPIVersion)
	return out, nil
}

const deployScript = `set -u
test "$(uname -s)" = Linux || { echo 'Requires Linux'; exit 1; }
test "$(uname -m)" = x86_64 || { echo 'Requires Intel/AMD x86_64'; exit 1; }
command -v nohup >/dev/null || { echo 'nohup is required'; exit 1; }
umask 077
mkdir -p "$HOME/.local/share/homecloud/instances/__SERVER_PORT__"
cd "$HOME/.local/share/homecloud/instances/__SERVER_PORT__"
# Stop the running instance. The listening socket is the source of truth:
# kill whatever owns the port, then fall back to matching the binary path.
stop_old() {
 if command -v ss >/dev/null 2>&1; then
  for pid in $(ss -ltnpH "sport = :__SERVER_PORT__" 2>/dev/null | grep -o 'pid=[0-9]*' | cut -d= -f2 | sort -u || true); do
   [ "$pid" = "$$" ] && continue
   kill "$1" "$pid" 2>/dev/null || true
  done
 fi
 if command -v fuser >/dev/null 2>&1; then
  fuser -k "$1" __SERVER_PORT__/tcp >/dev/null 2>&1 || true
 fi
 for d in /proc/[0-9]*; do
  pid=${d#/proc/}
  [ "$pid" = "$$" ] && continue
  argv0=$(tr '\0' '\n' < "$d/cmdline" 2>/dev/null | head -n 1 || true)
  case "$argv0" in
   ./homecloud|*/homecloud)
    cmd=$(tr '\0' ' ' < "$d/cmdline" 2>/dev/null || true)
    case "$cmd" in
     *"--addr=127.0.0.1:__SERVER_PORT__"*) kill "$1" "$pid" 2>/dev/null || true ;;
    esac
    ;;
  esac
 done
}
port_busy() {
 if command -v ss >/dev/null 2>&1; then
  if ss -ltnH "sport = :__SERVER_PORT__" 2>/dev/null | grep -q .; then
   return 0
  fi
 fi
 return 1
}
echo 'Stopping the previous server (if any)'
stop_old -TERM || true
i=0
while [ "$i" -lt 40 ]; do
 if ! port_busy; then
  break
 fi
 sleep 0.25
 i=$((i+1))
done
if port_busy; then
 stop_old -KILL || true
 sleep 1
fi
if port_busy; then
 echo 'Port __SERVER_PORT__ is still busy'
 exit 1
fi
cat > homecloud.upload
chmod 700 homecloud.upload
mv -f homecloud.upload homecloud
mkdir -p files state
HOMECLOUD_STORAGE="$PWD/files" HOMECLOUD_STATE="$PWD/state" nohup ./homecloud --mode=server --addr=127.0.0.1:__SERVER_PORT__ >server.log 2>&1 < /dev/null &
sleep 1
if command -v curl >/dev/null 2>&1; then
 i=0
 while [ "$i" -lt 30 ]; do
  body=$(curl -fsS "http://127.0.0.1:__SERVER_PORT__/api/v1/health" 2>/dev/null || true)
  case "$body" in
   *'"version":"__API_VERSION__"'*) echo 'Server healthy'; exit 0 ;;
  esac
  sleep 0.3
  i=$((i+1))
 done
 echo 'Server did not report version __API_VERSION__'
 echo "Last health response: ${body:-<none>}"
 tail -n 20 server.log 2>/dev/null || true
 exit 1
fi
echo 'Server launched'
`
