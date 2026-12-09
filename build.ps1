$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot

# Embed the Windows application icon (ico\app.ico) into the exe via a
# generated resource object. The .syso is picked up automatically by the Go
# toolchain for windows/amd64 builds only.
$icon = Join-Path $PSScriptRoot 'ico\app.ico'
$syso = Join-Path $PSScriptRoot 'cmd\rsrc_windows_amd64.syso'
if (Test-Path $icon) {
    $rsrc = Join-Path $env:USERPROFILE 'go\bin\rsrc.exe'
    if (-not (Test-Path $rsrc)) { $rsrc = 'rsrc' }
    $stale = -not (Test-Path $syso) -or ((Get-Item $icon).LastWriteTime -gt (Get-Item $syso).LastWriteTime) -or ((Get-Item (Join-Path $PSScriptRoot 'ico\app.manifest')).LastWriteTime -gt (Get-Item $syso).LastWriteTime)
    if ($stale) {
        $manifest = Join-Path $PSScriptRoot 'ico\app.manifest'
        & $rsrc -manifest $manifest -ico $icon -o $syso -arch amd64
        if ($LASTEXITCODE -ne 0) { throw 'Icon resource generation failed. Install it with: go install github.com/akavel/rsrc@latest' }
    }
} elseif (-not (Test-Path $syso)) {
    Write-Warning "No icon found at ico\app.ico; building without a custom icon."
}

$oldOS = $env:GOOS; $oldArch = $env:GOARCH; $oldCGO = $env:CGO_ENABLED
try {
    New-Item -ItemType Directory -Force "$PSScriptRoot\internal\client\payload" | Out-Null
    $env:GOOS = 'linux'; $env:GOARCH = 'amd64'; $env:CGO_ENABLED = '0'
    go build -trimpath -o "$PSScriptRoot\internal\client\payload\homecloud-linux-amd64" ./cmd
    if ($LASTEXITCODE -ne 0) { throw 'Linux build failed' }
    $env:GOOS = 'windows'; $env:GOARCH = 'amd64'
    go build -trimpath -tags production -ldflags '-H=windowsgui' -o "$PSScriptRoot\homecloud.exe" ./cmd
    if ($LASTEXITCODE -ne 0) { throw 'Windows build failed. Close HomeCloud before rebuilding.' }
} finally {
    $env:GOOS = $oldOS; $env:GOARCH = $oldArch; $env:CGO_ENABLED = $oldCGO
}
