# HomeCloud

A self-hosted home server you control from a Windows desktop app.

HomeCloud is two parts that talk over your local network:

- **Server** — a small headless Go binary for a Linux box (mini-PC, NAS,
  Raspberry Pi). It exposes a REST API over HTTP, a WebDAV file share, and
  announces itself on the LAN via mDNS.
- **Client** — a native Windows desktop app (Wails) that discovers servers
  automatically and then lets you manage them: live system stats, Docker
  containers and Compose stacks, systemd services, an SSH file manager, an
  interactive remote desktop view and a full SSH terminal.

No cloud account, no telemetry — everything stays on your machines.

## Screenshots

| Dashboard | Network |
|:---------:|:-------:|
| ![Dashboard](docs/stats.png) | ![Network](docs/net.png) |

| Containers | Images |
|:----------:|:------:|
| ![Containers](docs/containers.png) | ![Images](docs/images.png) |

| Services | Files |
|:--------:|:-----:|
| ![Services](docs/services.png) | ![Files](docs/files.png) |

| Remote Desktop | Terminal |
|:--------------:|:--------:|
| ![Remote Desktop](docs/rdp.png) | ![Terminal](docs/terminal.png) |

## Features

- **Automatic discovery** — finds HomeCloud servers on the LAN over mDNS
  (`_homecloud._tcp`); no manual IP entry required.
- **Host key verification** — reads and shows the server's SSH host fingerprint
  before you connect, so you can compare it over a trusted channel.
- **Dashboard** — live CPU and memory usage, load history, disk usage, network
  throughput and hardware sensors (temperatures, fans) from the server.
- **Containers** — list Docker workloads with live stats and logs; create,
  start, stop, restart, pull images and remove containers (with confirmation).
- **Compose stacks** — inspect Docker Compose projects and run
  up / down / restart on them.
- **Images** — browse local Docker images and pull new ones.
- **Services** — list systemd units, control them and read their logs.
- **Files over SSH** — browse, upload and download files through the SSH
  connection, plus a WebDAV share for mounting storage in other apps.
- **Remote Desktop** — open the mini-PC in `mstsc.exe`, or drive an interactive
  remote view (screenshot + mouse/keyboard) captured over SSH.
- **SSH terminal** — a full terminal emulator (xterm.js) embedded in the app.
- **Local, encrypted storage** — saved devices and credentials live in a local
  SQLite database; passwords are encrypted with Windows DPAPI.
- **Token auth** — the server issues a bearer token on first start; the client
  sends it with every request.

## Architecture

```mermaid
flowchart LR
    C[HomeCloud client<br/>Wails + WebView2]
    M[(mDNS<br/>_homecloud._tcp)]
    S[homecloud server<br/>REST + WebDAV]
    D[Docker]
    OS[OS: /proc, systemd, disks]
    C -- discover --> M
    C -- REST + Bearer token --> S
    C -- SSH: tunnel, terminal, files --> S
    S --> D
    S --> OS
```

- The **server** registers itself with
  `zeroconf.Register("homecloud", "_homecloud._tcp", ...)` (only when bound to a
  non-loopback address) and serves the REST API on `127.0.0.1:8080` by default.
  It generates a random bearer token on first start and stores it in
  `state/homecloud.db`; every request must send `Authorization: Bearer <token>`.
- The **client** discovers servers over mDNS, opens an SSH tunnel to the chosen
  host and talks to the server over HTTP through it.

### REST API

| Method | Path | Purpose |
|--------|------|---------|
| `GET`  | `/api/v1/health` | health check |
| `GET`  | `/api/v1/stats` | CPU / memory snapshot |
| `GET`  | `/api/v1/history` | CPU / memory history |
| `GET`  | `/api/v1/processes` | top processes |
| `GET`  | `/api/v1/disks` | disk usage |
| `GET`  | `/api/v1/network` | network interfaces / throughput |
| `GET`  | `/api/v1/sensors` | hardware sensors |
| `GET`  | `/api/v1/containers` | Docker container list |
| `GET`  | `/api/v1/containers/stats` | per-container stats |
| `GET`  | `/api/v1/containers/logs` | container logs |
| `POST` | `/api/v1/containers/control` | start / stop / restart |
| `POST` | `/api/v1/containers/create` | create a container |
| `POST` | `/api/v1/containers/pull` | pull an image |
| `POST` | `/api/v1/containers/remove` | remove a container |
| `GET`  | `/api/v1/images` | Docker images |
| `GET`  | `/api/v1/compose` | Compose projects |
| `POST` | `/api/v1/compose/control` | up / down / restart a stack |
| `GET`  | `/api/v1/services` | systemd units |
| `POST` | `/api/v1/services/control` | start / stop / restart a unit |
| `GET`  | `/api/v1/services/logs` | unit logs |
| `*`    | `/dav/` | WebDAV share over the storage directory |

Errors are JSON `{ "error": "human text", "code": "machine_code" }`.

## Requirements

**To run the client:** Windows 10/11 (64-bit). Nothing else — the embedded
server binary is bundled inside the exe.

**To run the server:** a Linux host (x86-64 or ARM64) with SSH access. Docker is
optional — container, image and Compose features are disabled if it is absent.

**To build from source:**

- [Go](https://go.dev/dl/) 1.23+
- Windows with the [Wails](https://wails.io/) toolchain (WebView2 runtime)
- PowerShell 5+ (for `build.ps1`)
- `rsrc` (`go install github.com/akavel/rsrc@latest`) to embed the app icon

## Getting started

### 1. Download the client

Grab `HomeCloud-<version>-win64.zip` from the
[Releases](https://github.com/rexrayyy/homecloud/releases) page, unpack it and
run `HomeCloud.exe`. No installation required.

### 2. Run a server

On your Linux host, start the server binary:

```bash
./homecloud -mode server -addr :8080
```

It keeps running in the foreground and announces itself on the LAN. Bind to a
specific interface (for example `-addr 192.168.0.10:8080`) if you have several.

### 3. Connect

Open `HomeCloud.exe`. Servers on your network appear under **Nearby servers**;
pick one, verify the host fingerprint, then connect. If the client and server
speak different API versions, the app offers to update the remote server.

## Building from source

From the repository root:

```powershell
.\build.ps1
```

This cross-compiles the server for `linux/amd64`, embeds it into the client
(`//go:embed`), generates the Windows icon resource from `ico/` and produces a
Windows GUI build (`-H=windowsgui`) as `homecloud.exe`.

> The embedded server (`internal/client/payload/homecloud-linux-amd64`) is a
> build artifact and is **not committed** — run `build.ps1` once before the
> first build of a fresh clone.

Run the tests and static checks:

```powershell
go test ./...
go vet ./...
```

The frontend also has Node-based tests:

```powershell
node internal/client/frontend/frontend.test.cjs
```

## Releasing

`homecloud.exe` is a ~43 MB artifact and is deliberately kept out of git; ship
it as a GitHub Release asset instead:

```powershell
.\package-release.ps1 -Version 1.0.0
# -> dist\HomeCloud-1.0.0-win64.zip
```

Then create a release on GitHub and attach that zip, for example with the
GitHub CLI:

```powershell
git tag -a v1.0.0 -m "HomeCloud 1.0.0"
git push origin v1.0.0
gh release create v1.0.0 dist\HomeCloud-1.0.0-win64.zip --title "HomeCloud 1.0.0"
```

## Configuration

| Variable | Default | Applies to | Meaning |
|----------|---------|------------|---------|
| `HOMECLOUD_STATE` | `./state` | server | state dir; holds `homecloud.db` with the auth token |
| `HOMECLOUD_STORAGE` | `./storage` | server | file storage root, also exported over `/dav/` |
| `HOMECLOUD_CLIENT_DB` | `%LOCALAPPDATA%\HomeCloud\client.db` | client | override the client database location |

## Where your data lives

The client keeps everything in your user profile, never next to the exe:

| What | Where |
|------|-------|
| Saved devices + encrypted credentials | `%LOCALAPPDATA%\HomeCloud\client.db` (SQLite) |
| Passwords | Optional, encrypted with Windows DPAPI (per-user key) |

The server keeps its own state and files under `HOMECLOUD_STATE` and
`HOMECLOUD_STORAGE` (default `./state` and `./storage`).

## Project layout

```
cmd/                      entry point (server / client dispatch)
internal/server/          headless HTTP server, Docker/Compose, system info, mDNS
internal/client/          Wails desktop client (Windows)
internal/client/frontend/ UI (HTML/CSS/JS, xterm.js terminal)
internal/client/payload/  embedded Linux server binary (build artifact)
ico/                      app icon + Windows manifest
build.ps1                 cross-compile + embed + Windows build
package-release.ps1       pack a release zip
UX-API.md                 frontend <-> Go client contract
```

## Documentation

- [`UX-API.md`](UX-API.md) — the contract between the Wails frontend and the Go
  client (methods, events, JSON shapes and UI rules).
