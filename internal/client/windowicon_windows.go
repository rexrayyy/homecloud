//go:build windows

package client

import (
	"os"
	"syscall"
	"time"
	"unsafe"

	"golang.org/x/sys/windows"
)

// Wails loads the window icon from its own hard-coded resource id, which does
// not match the id our resource compiler assigns, so the title bar falls back
// to a generic glyph. Extract the first icon group from our own executable and
// apply it to every top-level window we own.

var (
	user32              = syscall.NewLazyDLL("user32.dll")
	procEnumWindows     = user32.NewProc("EnumWindows")
	procGetWindowThread = user32.NewProc("GetWindowThreadProcessId")
	procSendMessage     = user32.NewProc("SendMessageW")
	procSetClassLongPtr = user32.NewProc("SetClassLongPtrW")
	procExtractIconEx   = windows.NewLazySystemDLL("shell32.dll").NewProc("ExtractIconExW")
)

const (
	wmSetIcon = 0x0080
	iconSmall = 0
	iconBig   = 1
)

var (
	gclpHIcon   int32 = -14
	gclpHIconSm int32 = -34
)

func loadAppIcon() uintptr {
	exe, err := os.Executable()
	if err != nil || exe == "" {
		return 0
	}
	path, err := syscall.UTF16PtrFromString(exe)
	if err != nil {
		return 0
	}
	var large, small uintptr
	n, _, _ := procExtractIconEx.Call(
		uintptr(unsafe.Pointer(path)),
		0,
		uintptr(unsafe.Pointer(&large)),
		uintptr(unsafe.Pointer(&small)),
		1,
	)
	if n == 0 {
		return 0
	}
	if large != 0 {
		return large
	}
	return small
}

// applyWindowIcon runs alongside the UI and retries briefly, because the
// toolkit assigns its own icon shortly after the main window is created.
func applyWindowIcon() {
	icon := loadAppIcon()
	if icon == 0 {
		return
	}
	pid := uint32(syscall.Getpid())
	var applied uintptr

	callback := syscall.NewCallback(func(hwnd uintptr, _ uintptr) uintptr {
		var owner uint32
		procGetWindowThread.Call(hwnd, uintptr(unsafe.Pointer(&owner)))
		if owner != pid {
			return 1
		}
		procSendMessage.Call(hwnd, wmSetIcon, iconBig, icon)
		procSendMessage.Call(hwnd, wmSetIcon, iconSmall, icon)
		procSetClassLongPtr.Call(hwnd, uintptr(gclpHIcon), icon)
		procSetClassLongPtr.Call(hwnd, uintptr(gclpHIconSm), icon)
		applied++
		return 1
	})

	apply := func() bool {
		applied = 0
		procEnumWindows.Call(callback, 0)
		return applied > 0
	}

	deadline := time.Now().Add(15 * time.Second)
	for time.Now().Before(deadline) {
		if apply() {
			break
		}
		time.Sleep(120 * time.Millisecond)
	}
	for i := 0; i < 8; i++ {
		time.Sleep(250 * time.Millisecond)
		apply()
	}
}
