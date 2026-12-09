# HomeCloud UX API

Contract between the Wails frontend (`window.go.client.App`) and the Go client.
Changing a method name or JSON field requires updating this file.

## Window

- Default size: **1180 × 760**
- Minimum size: **860 × 560**
- Background: `#0E0E10`

## Events

- `terminal:output` — string, SSH terminal output
- `terminal:closed` — string, session ended
- `connection:closed` — string, SSH transport dropped

Subscribe with `window.runtime.EventsOn(name, handler)`; it returns an unsubscribe function.

## Connection

`Status() ConnectionStatus`

```json
{ "connected": true, "host": "192.168.0.227", "serverPort": 8081,
  "tokenReady": true, "terminalOpen": false, "message": "" }
```

`Connect(c SSHConfig) ConnectionStatus` — verifies the host fingerprint, then
opens the tunnel. `SSHConfig`:

```json
{ "host": "192.168.0.227", "port": 22, "serverPort": 8081, "user": "alice",
  "password": "…", "fingerprint": "SHA256:…", "allowUpdate": false }
```

If the remote server speaks an older API and `allowUpdate` is `false`, `Connect`
fails with `server_outdated current=<v> required=<v>`. The UI must ask the user,
then retry with `allowUpdate: true`.

`Disconnect() error`, `ProbeHostKey(c SSHConfig) string`, `Deploy(c SSHConfig) string`.

## HTTP proxy

`Request(path, body string) (string, error)` — JSON text. Only these paths are allowed:

- `GET /api/v1/health`
- `GET /api/v1/stats`
- `GET /api/v1/processes`
- `GET /api/v1/containers`
- `POST /api/v1/containers/control` — body `{"container_id":"…","action":"start|stop|restart"}`

Server errors are JSON `{ "error": "human text", "code": "machine_code" }` and the
client surfaces `server_error code=<code> status=<n>: <error>`.

## Devices

`ListDevices() []Device` — never includes passwords.
`GetDevice(id) Device` — includes the decrypted password only if one was saved.
`SaveDevice(d Device) Device` — an empty `password` keeps the stored secret;
`clearPassword: true` erases it. Missing `name`/`rdpPort`/`serverPort` keep the
existing values.
`DeleteDevice(id) error`.

## Files and terminal

`ListFiles(path) []FileEntry`, `HomeDir() string`, `SearchFiles(dir, query) []FileEntry`,
`DownloadFile(path) string`, `UploadFile(dir) []string`, `UploadFolder(dir) []string`,
`ResizeTerminal(cols, rows) error`, `OpenTerminal() error`, `CloseTerminal() error`,
`TerminalInput(data) error`.

## Remote desktop

- `RemoteFrame() string` — base64 PNG of the remote desktop.
- `RemoteInput(kind, x, y, delta int, key string, ctrl, alt, shift bool) error` —
  `kind` is `click`, `move`, `scroll`, or `key`.
- `InstallRemoteTools() string` — installs `scrot`, `grim`, `xdotool`, `imagemagick`
  with sudo/apt; the UI must confirm first.
- `RDPConnect(r RDPRequest) string` — launches the system RDP client.
- `RDPCheck(r) RDPStatus`, `RDPProbe(port) map`, `RDPForget() string`,
  `CaptureScreen() string`, `GetScreenInfo() map`.

## Local file dialogs

`SelectUploadFile() string`, `SelectUploadFolder() string`, `SelectDownloadTarget(name) string`.

## UI rules

- Server data is untrusted: render with `textContent`/`createElement`, never `innerHTML`.
- Passwords are not persisted or autofilled unless the user opts in.
- A saved fingerprint is shown as saved but is never auto-trusted.
- Destructive actions (server update, tool install, container stop) require explicit confirmation.
