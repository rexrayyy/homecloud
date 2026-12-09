//go:build windows

package client

import (
	"encoding/base64"
	"fmt"
	"strconv"
	"strings"
)

// remoteEnvPreamble resolves the desktop DISPLAY/XAUTHORITY for a login shell
// that does not inherit the graphical session environment.
const remoteEnvPreamble = `hc_env() {
  uid=$(id -u)
  for pid in $(pgrep -u "$uid" -f 'gnome-shell|Xorg|Xwayland|gnome-session|plasmashell|ksmserver|xfce4-session|mate-session' 2>/dev/null); do
    [ -r "/proc/$pid/environ" ] || continue
    while IFS='=' read -r k v; do
      case "$k" in
        DISPLAY|WAYLAND_DISPLAY|XAUTHORITY|XDG_RUNTIME_DIR|XDG_SESSION_TYPE) export "$k=$v" ;;
      esac
    done < <(tr '\0' '\n' < "/proc/$pid/environ" 2>/dev/null)
    [ -n "${WAYLAND_DISPLAY:-}" ] && break
    [ -n "${XAUTHORITY:-}" ] && [ -n "${DISPLAY:-}" ] && break
  done
  export DISPLAY="${DISPLAY:-:0}"
  if [ -z "${XAUTHORITY:-}" ]; then
    for f in "$HOME/.Xauthority" "/run/user/$uid/gdm/Xauthority" "/run/user/$uid/.Xauthority" /run/user/"$uid"/.mutter-Xwaylandauth.*; do
      if [ -f "$f" ]; then export XAUTHORITY="$f"; break; fi
    done
  fi
}
hc_env
`
func (a *App) runRemote(script string) (string, error) {
	a.mu.Lock()
	conn := a.conn
	a.mu.Unlock()
	if conn == nil {
		return "", fmt.Errorf("connect SSH first")
	}
	session, err := conn.NewSession()
	if err != nil {
		return "", err
	}
	defer session.Close()
	out, err := session.Output(remoteEnvPreamble + script)
	if err != nil {
		return "", err
	}
	return strings.TrimSpace(string(out)), nil
}

// RemoteFrame captures the live desktop as base64 PNG for the in-app viewer.
func (a *App) RemoteFrame() (string, error) {
	out, err := a.runRemote(`tmp=/tmp/hc_frame_$$.png
cap() { [ -s "$1" ] && base64 "$1"; }

# Wayland first: X11 tools often cannot see the compositor surface.
if [ -n "${WAYLAND_DISPLAY:-}" ] && command -v grim >/dev/null 2>&1; then
  if grim -t png "$tmp" >/dev/null 2>&1; then cap "$tmp" && rm -f "$tmp" && exit 0; fi
fi
if command -v scrot >/dev/null 2>&1; then
  if scrot -o "$tmp" >/dev/null 2>&1; then cap "$tmp" && rm -f "$tmp" && exit 0; fi
fi
if command -v import >/dev/null 2>&1; then
  if import -window root "$tmp" >/dev/null 2>&1; then cap "$tmp" && rm -f "$tmp" && exit 0; fi
fi
if command -v xwd >/dev/null 2>&1 && command -v convert >/dev/null 2>&1; then
  if xwd -root -silent 2>/dev/null | convert xwd:- png:"$tmp" >/dev/null 2>&1; then cap "$tmp" && rm -f "$tmp" && exit 0; fi
fi
rm -f "$tmp"
if [ -n "${WAYLAND_DISPLAY:-}" ]; then
  echo "wayland:${WAYLAND_DISPLAY}:grim=$(command -v grim >/dev/null 2>&1 && echo yes || echo no)" >&2
else
  echo "x11:${DISPLAY}:scrot=$(command -v scrot >/dev/null 2>&1 && echo yes || echo no)" >&2
fi
exit 1`)
	if err != nil {
		return "", fmt.Errorf("frame capture failed: %w", err)
	}
	b64 := strings.NewReplacer("\n", "", "\r", "", " ", "").Replace(out)
	if len(b64) < 100 {
		return "", fmt.Errorf("empty frame")
	}
	if _, err := base64.StdEncoding.DecodeString(b64); err != nil {
		return "", fmt.Errorf("invalid frame data")
	}
	return b64, nil
}
var allowedKeys = map[string]bool{
	"Return": true, "BackSpace": true, "Tab": true, "Escape": true, "space": true,
	"Up": true, "Down": true, "Left": true, "Right": true, "Home": true, "End": true,
	"Page_Up": true, "Page_Down": true, "Delete": true, "Insert": true,
	"shift": true, "ctrl": true, "alt": true, "super": true,
	"F1": true, "F2": true, "F3": true, "F4": true, "F5": true, "F6": true,
	"F7": true, "F8": true, "F9": true, "F10": true, "F11": true, "F12": true,
}

// remoteKey normalizes a browser KeyboardEvent.key into an xdotool key name.
func remoteKey(key string, ctrl, alt, shift bool) (string, bool) {
	name := ""
	switch key {
	case "Enter":
		name = "Return"
	case "Backspace":
		name = "BackSpace"
	case " ":
		name = "space"
	case "ArrowUp":
		name = "Up"
	case "ArrowDown":
		name = "Down"
	case "ArrowLeft":
		name = "Left"
	case "ArrowRight":
		name = "Right"
	case "Control", "Shift", "Alt", "Meta":
		return "", false
	default:
		if len([]rune(key)) == 1 {
			name = key
		} else if allowedKeys[key] {
			name = key
		}
	}
	if name == "" {
		return "", false
	}
	parts := make([]string, 0, 4)
	if ctrl {
		parts = append(parts, "ctrl")
	}
	if alt {
		parts = append(parts, "alt")
	}
	if shift {
		parts = append(parts, "shift")
	}
	parts = append(parts, name)
	return strings.Join(parts, "+"), true
}

// RemoteInput forwards mouse and keyboard events to the remote X session.
// kind is one of: click, move, scroll, key.
func (a *App) RemoteInput(kind string, x, y, delta int, key string, ctrl, alt, shift bool) error {
	switch kind {
	case "click":
		if x < 0 || y < 0 || x > 20000 || y > 20000 {
			return fmt.Errorf("pointer out of range")
		}
		button := "1"
		if delta == 3 {
			button = "3"
		}
		_, err := a.runRemote(fmt.Sprintf(`command -v xdotool >/dev/null 2>&1 || { echo "xdotool missing" >&2; exit 2; }
xdotool mousemove %d %d click %s`, x, y, button))
		return err
	case "move":
		if x < 0 || y < 0 || x > 20000 || y > 20000 {
			return fmt.Errorf("pointer out of range")
		}
		_, err := a.runRemote(fmt.Sprintf(`command -v xdotool >/dev/null 2>&1 || exit 2
xdotool mousemove %d %d`, x, y))
		return err
	case "scroll":
		if x < 0 || y < 0 || x > 20000 || y > 20000 {
			return fmt.Errorf("pointer out of range")
		}
		btn := "4"
		if delta < 0 {
			btn = "5"
		}
		_, err := a.runRemote(fmt.Sprintf(`command -v xdotool >/dev/null 2>&1 || exit 2
xdotool mousemove %d %d click %s`, x, y, btn))
		return err
	case "key":
		combo, ok := remoteKey(key, ctrl, alt, shift)
		if !ok {
			return nil
		}
		// Only characters and whitelisted names reach the shell.
		for _, r := range combo {
			if !(r == '+' || r == ' ' || (r >= 'a' && r <= 'z') || (r >= 'A' && r <= 'Z') ||
				(r >= '0' && r <= '9') || strings.ContainsRune("_-=[];,./\\`~!@#$%^&*(){}|:\"'<>?", r)) {
				return fmt.Errorf("unsupported key")
			}
		}
		_, err := a.runRemote(`command -v xdotool >/dev/null 2>&1 || { echo "xdotool missing" >&2; exit 2; }
xdotool key --clearmodifiers ` + strconv.Quote(combo))
		return err
	default:
		return fmt.Errorf("unsupported input")
	}
}

// InstallRemoteTools installs scrot, xdotool and ImageMagick on the server over
// the open SSH session. It uses non-interactive sudo with the connection
// password supplied on stdin; the password is never placed in argv or logs.
func (a *App) InstallRemoteTools() (string, error) {
	a.mu.Lock()
	conn := a.conn
	pass := a.sudoPass
	a.mu.Unlock()
	if conn == nil {
		return "", fmt.Errorf("connect SSH first")
	}
	script := `set -u
command -v apt-get >/dev/null 2>&1 || { echo "unsupported: apt-get not found"; exit 3; }
missing=""
for t in scrot xdotool grim; do command -v "$t" >/dev/null 2>&1 || missing="$missing $t"; done
if ! command -v import >/dev/null 2>&1 && ! command -v convert >/dev/null 2>&1; then
  missing="$missing imagemagick"
fi
if [ -z "$missing" ]; then echo "ready"; exit 0; fi
echo "installing:$missing"
if [ "$(id -u)" = 0 ]; then
  DEBIAN_FRONTEND=noninteractive apt-get install -y -qq $missing || true
else
  IFS= read -r PW
  printf '%s\n' "$PW" | sudo -S -p '' DEBIAN_FRONTEND=noninteractive apt-get update -qq >/dev/null 2>&1 || true
  printf '%s\n' "$PW" | sudo -S -p '' DEBIAN_FRONTEND=noninteractive apt-get install -y -qq $missing || true
fi
command -v scrot >/dev/null 2>&1 || command -v grim >/dev/null 2>&1 || { echo "missing:screenshot"; exit 4; }
echo "installed"
`
	session, err := conn.NewSession()
	if err != nil {
		return "", err
	}
	defer session.Close()
	session.Stdin = strings.NewReader(pass + "\n")
	out, err := session.CombinedOutput(script)
	text := strings.TrimSpace(string(out))
	if err != nil {
		if strings.Contains(text, "unsupported: apt-get not found") {
			return "", fmt.Errorf("на сервере нет apt-get: установите scrot, xdotool и imagemagick вручную")
		}
		if strings.Contains(text, "Sorry, try again") || strings.Contains(text, "incorrect password") {
			return "", fmt.Errorf("sudo отклонил пароль SSH; установите пакеты вручную: sudo apt install scrot xdotool imagemagick")
		}
		return "", fmt.Errorf("установка не удалась: %v (%s)", err, text)
	}
	return text, nil
}