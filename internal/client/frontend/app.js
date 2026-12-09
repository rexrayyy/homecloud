'use strict';

// English source keys; owned display text is separate from raw server data.
const translations={
  "Your private workspace": "Ваше личное пространство",
  "Disconnected": "Нет подключения",
  "Token unavailable": "Токен недоступен",
  "Workspace": "Рабочее пространство",
  "Settings": "Настройки",
  "Connections": "Подключения",
  "Interface language": "Язык интерфейса",
  "Diagnostics": "Диагностика",
  "About": "О программе",
  "HomeCloud desktop client": "Клиент HomeCloud для Windows",
  "Reset search": "Сбросить поиск",
  "Remember password on this PC": "Запомнить пароль на этом ПК",
  "Password is cleared after each attempt.": "Пароль очищается после каждой попытки.",
  "Update the server? Current {0}, required {1}.": "Обновить сервер? Сейчас {0}, требуется {1}.",
  "Could not load saved devices.": "Не удалось загрузить устройства.",
  "Saved devices unavailable": "Устройства недоступны",
  "Mapping a drive letter is unavailable. Use the file list above to transfer files.": "Подключение буквы диска недоступно. Передавайте файлы через список выше.",
  "Install scrot, grim and xdotool on the server with sudo/apt?": "Установить scrot, grim и xdotool на сервере через sudo/apt?",
  "Dashboard": "Обзор",
  "Remote desktop": "Рабочий стол",
  "Stream the desktop into this window.": "Транслируйте рабочий стол в это окно.",
  "Install tools": "Инструменты",
  "Open in Windows RDP": "Windows RDP",
  "Installing tools on the server…": "Установка инструментов на сервере…",
  "Tools already installed.": "Инструменты уже установлены.",
  "Tools installed.": "Инструменты установлены.",
  "Remote desktop tools are ready.": "Инструменты для рабочего стола готовы.",
  "Launching Windows Remote Desktop…": "Запуск системного RDP…",
  "Connect to stream the remote desktop inside the app.": "Подключитесь, чтобы транслировать рабочий стол прямо в приложении.",
  "Streaming remote desktop…": "Трансляция рабочего стола…",
  "Screen capture failed. Press Tools to install scrot/grim on the server.": "Не удалось получить кадр. Нажмите «Инструменты», чтобы установить scrot/grim на сервере.",
  "Screen capture failed. Install scrot or imagemagick on the server.": "Не удалось получить кадр. Установите scrot или imagemagick на сервере.",
  "User": "Пользователь",
  "CPU": "ЦП",
  "Mem %": "Пам.%",
  "Load average": "Средняя нагрузка",
  "Uptime": "Аптайм",
  "No live snapshot yet": "Данные появятся через секунду",
  "Containers": "Контейнеры",
  "Files": "Файлы",
  "Media": "Медиа",
  "Terminal": "Терминал",
  "Connect securely to get started. Your password is never saved.": "Начните с безопасного подключения. Пароль никогда не сохраняется.",
  "Secure connection": "Безопасное подключение",
  "One SSH tunnel. Your services stay private.": "Один SSH-туннель. Ваши сервисы остаются приватными.",
  "Disconnect": "Отключиться",
  "Nearby servers": "Серверы рядом",
  "Scan network": "Сканировать сеть",
  "Looking for HomeCloud advertisements…": "Поиск объявлений HomeCloud…",
  "Discovery only hints at a server; it does not prove identity. Enter a private address manually.": "Обнаружение лишь подсказывает сервер и не подтверждает его подлинность. Введите приватный адрес вручную.",
  "Connect to an existing instance": "Подключиться к существующему экземпляру",
  "Host / IP": "Хост / IP",
  "SSH port": "Порт SSH",
  "HomeCloud port": "Порт HomeCloud",
  "SSH user": "Пользователь SSH",
  "Password": "Пароль",
  "1. Read host fingerprint": "1. Получить отпечаток ключа",
  "No host key inspected": "Ключ сервера ещё не проверен",
  "Compare this fingerprint through a trusted channel on the server, for example:": "Сравните отпечаток через доверенный канал на сервере, например:",
  "I independently verified this exact host fingerprint": "Я независимо проверил именно этот отпечаток ключа сервера",
  "2. Connect securely": "2. Безопасно подключиться",
  "Password cleared after each connection attempt.": "Пароль очищается после каждой попытки подключения.",
  "Install or start HomeCloud": "Установить или запустить HomeCloud",
  "Ubuntu · Intel/AMD x86_64 · no sudo. Uses the host, SSH credentials and verified key above.": "Ubuntu · Intel/AMD x86_64 · без sudo. Используются хост, данные SSH и проверенный ключ выше.",
  "Instance port": "Порт экземпляра",
  "Each port keeps separate files. The service stays private to the server. Start it again after a reboot. Deployment does not connect automatically.": "У каждого порта свои файлы. Сервис остаётся приватным на сервере. После перезагрузки запустите снова. Установка не подключает автоматически.",
  "Install / start instance": "Установить / запустить экземпляр",
  "No live snapshot yet": "Актуальных данных пока нет",
  "Refresh": "Обновить",
  "CPU utilization": "Загрузка процессора",
  "Memory used": "Занято памяти",
  "Total memory": "Всего памяти",
  "Server snapshot": "Данные сервера",
  "Processes": "Процессы",
  "Top 20 by memory": "20 крупнейших по памяти",
  "Name": "Имя",
  "Memory": "Память",
  "Connect and refresh to load processes.": "Подключитесь и обновите список процессов.",
  "Manage workloads on your server.": "Управляйте нагрузкой на сервере.",
  "Name / image": "Имя / образ",
  "State": "Состояние",
  "Actions": "Действия",
  "Connect and refresh to load containers.": "Подключитесь и обновите список контейнеров.",
  "Stop and restart require confirmation. Docker must be available on the server.": "Остановка и перезапуск требуют подтверждения. На сервере должен быть доступен Docker.",
  "Authenticated WebDAV over your SSH connection.": "WebDAV с аутентификацией через SSH-подключение.",
  "Upload file": "Загрузить файл",
  "Parent folder": "Родительская папка",
  "↑ Up": "↑ Вверх",
  "Directory": "Каталог",
  "Open / refresh": "Открыть / обновить",
  "Size": "Размер",
  "Modified": "Изменён",
  "Action": "Действие",
  "Connect to browse your files.": "Подключитесь для просмотра файлов.",
  "Map a Windows drive": "Подключить диск Windows",
  "Drive letter": "Буква диска",
  "Check mapping": "Проверить подключение диска",
  "Mapping a drive letter is unavailable. Use the file list to transfer files.": "Подключение буквы диска недоступно. Передавайте файлы через список.",
  "SSH shell · live output · plain-text terminal view": "Оболочка SSH · живой вывод · текстовый терминал",
  "Open session": "Открыть сеанс",
  "Close": "Закрыть",
  "Commands run as your SSH user. This safe text view strips ANSI styling; full-screen programs are not supported.": "Команды выполняются от пользователя SSH. Текстовый вывод удаляет ANSI-оформление; полноэкранные программы не поддерживаются.",
  "Terminal output": "Вывод терминала",
  "Command": "Команда",
  "Type a command": "Введите команду",
  "Send ↵": "Отправить ↵",
  "Clear view": "Очистить экран",
  "Activity & errors": "Действия и ошибки",
  "Clear log": "Очистить журнал",
  "Error console": "Консоль ошибок",
  "No errors.": "Ошибок нет.",
  "Unavailable operations": "Недоступные операции",
  "Requests are held as reminders only. Nothing is replayed automatically, especially writes.": "Запросы сохраняются только как напоминания. Ничего не повторяется автоматически, особенно запись.",
  "No pending operations.": "Ожидающих операций нет.",
  "Clear reminders": "Очистить напоминания",
  "HomeCloud · native workspace": "HomeCloud · рабочее пространство",
  "Checking desktop bridge…": "Проверка связи с приложением…",
  "Unknown error": "Неизвестная ошибка",
  "Connect from the SSH tab first. This operation has not been executed.": "Сначала подключитесь на вкладке SSH. Операция не выполнена.",
  "Enter a hostname or IP without a scheme, and an SSH port from 1 to 65535.": "Введите имя хоста или IP без схемы и порт SSH от 1 до 65535.",
  "Instance port must be 1024–65535.": "Порт экземпляра должен быть от 1024 до 65535.",
  "SSH user and password are required.": "Требуются пользователь и пароль SSH.",
  "Independently verify the host fingerprint first.": "Сначала независимо проверьте отпечаток ключа сервера.",
  "Token ready · protected": "Токен готов · защищён",
  "Installing and checking service…": "Установка и проверка сервиса…",
  "Establishing verified SSH connection…": "Установка проверенного SSH-подключения…",
  "Connected securely. Token stays in the native backend.": "Безопасное подключение установлено. Токен остаётся в нативной части приложения.",
  "Read host key": "Получение ключа сервера",
  "Invalid fingerprint returned.": "Получен недопустимый отпечаток.",
  "Host key retrieved but NOT trusted. Verify independently before checking the box.": "Ключ получен, но НЕ является доверенным. Проверьте его независимо, прежде чем установить флажок.",
  "Connect": "Подключение",
  "Deploy": "Установка",
  "Disconnected. Live snapshots may be stale.": "Отключено. Данные могут быть устаревшими.",
  "Scanning mDNS…": "Сканирование mDNS…",
  "Discovery selected. Confirm SSH port and verify the host key before connecting.": "Сервер выбран. Уточните порт SSH и проверьте ключ перед подключением.",
  "No advertisements found. Enter a host manually.": "Объявления не найдены. Введите хост вручную.",
  "Discovery unavailable. Enter a host manually.": "Обнаружение недоступно. Введите хост вручную.",
  "Discovery": "Обнаружение",
  "No processes returned.": "Процессы не получены.",
  "start": "Запустить",
  "stop": "Остановить",
  "restart": "Перезапустить",
  "running": "Работает",
  "exited": "Завершён",
  "created": "Создан",
  "paused": "Приостановлен",
  "restarting": "Перезапускается",
  "removing": "Удаляется",
  "dead": "Не работает",
  "No containers on this server.": "На сервере нет контейнеров.",
  "Use a relative path without traversal or backslashes.": "Используйте относительный путь без переходов .. и обратных косых черт.",
  "Folder": "Папка",
  "Open": "Открыть",
  "Download": "Скачать",
  "Download dialog completed.": "Диалог скачивания завершён.",
  "This folder is empty.": "Папка пуста.",
  "Upload": "Загрузка",
  "Upload files": "Загрузить файлы",
  "Upload a folder": "Загрузить папку",
  "Cancel": "Отмена",
  "Upload a file into this folder? A file with the same name may be overwritten.": "Загрузить файл в эту папку? Файл с таким именем может быть перезаписан.",
  "Upload dialog completed.": "Диалог загрузки завершён.",
  "Drive mapping": "Подключение диска",
  "Choose a drive letter D–Z.": "Выберите букву диска D–Z.",
  "MountDrive · requires a supported authenticated mapping solution": "MountDrive · требуется способ подключения с поддерживаемой аутентификацией",
  "Open terminal": "Открытие терминала",
  "terminal events": "События терминала",
  "Live terminal output is unavailable in this build.": "Живой вывод терминала недоступен в этой сборке.",
  "Close terminal": "Закрытие терминала",
  "Terminal emulator failed to load.": "Не удалось загрузить эмулятор терминала.",
  "Terminal input": "Ввод терминала",
  "This command may destroy data or interrupt services. Execute it?": "Команда может уничтожить данные или прервать работу сервисов. Выполнить?",
  "Interrupt": "Прерывание",
  "Clear terminal view": "Очистка экрана терминала",
  "Clear errors": "Очистка ошибок",
  "Terminal resize": "Изменение размера терминала",
  "Unexpected failure": "Неожиданная ошибка",
  "Static preview · native bridge unavailable": "Статический просмотр · нативный мост недоступен",
  "Open the native app for mDNS discovery; manual fields are available.": "Откройте приложение для обнаружения mDNS; доступен ручной ввод.",
  "Native desktop bridge": "Связь с приложением",
  "Connection closed": "Соединение закрыто",
  "Connection status": "Состояние подключения",
  "Language": "Язык",
  "Server response": "Ответ сервера",
  "Snapshot · {0}": "Снимок · {0}",
  "Updated · {0}": "Обновлено · {0}",
  "Live": "В реальном времени",
  "{0} server(s) found. Manual fields below always override discovery.": "Найдено серверов: {0}. Ручной ввод ниже имеет приоритет.",
  "{0} is unavailable in this build. Open the native desktop app or update it.": "{0} недоступен в этой сборке. Откройте или обновите нативное приложение.",
  "Install or start HomeCloud on {0}, instance {1}? This writes the application and starts a background service.": "Установить или запустить HomeCloud на {0}, экземпляр {1}? Будет записано приложение и запущен фоновый сервис.",
  "Container {0}": "Контейнер: {0}",
  "{0} {1}? Running work may be interrupted.": "{0} {1}? Текущая работа может быть прервана.",
  "Container {0} completed.": "Действие с контейнером «{0}» выполнено.",
  "[SSH session opened]": "[Сеанс SSH открыт]",
  "[Session closed]": "[Сеанс закрыт]",
  "Server": "Сервер",
  "Server settings": "Настройки сервера",
  "Connections & Keys": "Подключения и ключи"
};

// Additional translations for file manager grid view and RDP
Object.assign(translations, {
  "File manager over SSH connection.": "Файловый менеджер через SSH-подключение.",
  "Grid view": "Сетка",
  "Table view": "Таблица",
  "Toggle view": "Переключить вид",
  "Path": "Путь",
  "Remote Desktop": "Удалённый рабочий стол",
  "View the mini-PC screen via SSH (screenshot capture, view-only).": "Просмотр экрана мини-ПК через SSH (захват снимков, только просмотр).",
  "Capture screen": "Сделать снимок",
  "Auto refresh": "Автообновление",
  "Requires screenshot tools (scrot, imagemagick, or xwd) installed on the remote system. Display must be active.": "Требуются инструменты скриншотов (scrot, imagemagick или xwd) на удалённой системе. Дисплей должен быть активен.",
  "Not captured yet.": "Снимок ещё не сделан.",
  "Click 'Capture screen' to view the remote desktop.": "Нажмите «Сделать снимок» для просмотра удалённого рабочего стола.",
  "Screen captured": "Снимок экрана получен",
  "Capturing screen…": "Создание снимка экрана…",
  "Screen capture failed": "Ошибка снимка экрана",
  "Auto refresh started": "Автообновление включено",
  "Auto refresh stopped": "Автообновление выключено",
  "Stop auto refresh": "Остановить автообновление",
  "Screen dimensions: {0}": "Разрешение экрана: {0}",
  "Open folder": "Открыть папку",
  "Download file": "Скачать файл",
  "Folder": "Папка",
  "File": "Файл",
  "Empty folder": "Пустая папка",
  "This folder is empty.": "Эта папка пуста.",
  "Connect to browse your files.": "Подключитесь для просмотра файлов.",
  "Home": "Домой",
  "Home folder": "Домашняя папка",
  "Search this folder": "Поиск в этой папке",
  "Search": "Искать",
  "Searching…": "Поиск…",
  "Search results: {0}": "Найдено: {0}",
  "No matches.": "Совпадений нет.",
  "Enter a search term.": "Введите поисковый запрос.",
  "Search failed": "Ошибка поиска",
  "Downloaded to {0}": "Скачано в {0}",
  "Uploaded {0} file(s).": "Загружено файлов: {0}.",
  "Nothing was uploaded.": "Ничего не загружено.",
  "Upload files into {0}? Existing files with the same name may be overwritten.": "Загрузить файлы в {0}? Существующие файлы с теми же именами могут быть перезаписаны.",
  "Files will be saved to {0}.": "Файлы будут сохранены в {0}.",
  "Uploaded {0} file(s) to {1}.": "Загружено файлов: {0} в {1}.",
  "Connect to the mini-PC with mstsc.exe, or view a screenshot over SSH.": "Подключение к мини-ПК через mstsc.exe или просмотр снимка по SSH.",
  "Connect via RDP": "Подключиться по RDP",
  "Forget credentials": "Забыть учётные данные",
  "RDP host / IP": "Хост / IP RDP",
  "RDP port": "Порт RDP",
  "RDP user": "Пользователь RDP",
  "Width": "Ширина",
  "Height": "Высота",
  "Fullscreen": "Во весь экран",
  "Save credentials in Windows": "Сохранить учётные данные в Windows",
  "Check port": "Проверить порт",
  "Probe xrdp over SSH": "Проверить xrdp по SSH",
  "Not connected yet.": "Ещё не подключено.",
  "Launching Remote Desktop…": "Запуск удалённого рабочего стола…",
  "RDP session launched.": "RDP-сессия запущена.",
  "Checking RDP port…": "Проверка порта RDP…",
  "RDP port reachable.": "Порт RDP доступен.",
  "RDP port unreachable.": "Порт RDP недоступен.",
  "Probing xrdp over SSH…": "Проверка xrdp по SSH…",
  "xrdp ready.": "xrdp готов.",
  "xrdp unavailable.": "xrdp недоступен.",
  "RDP credentials removed.": "Учётные данные RDP удалены.",
  "Enter an RDP hostname or IP without a scheme.": "Введите имя хоста или IP RDP без схемы.",
  "RDP port must be 1–65535.": "Порт RDP должен быть 1–65535.",
  "Saved devices": "Сохранённые устройства",
  "Saved device": "Сохранённое устройство",
  "Load": "Загрузить",
  "Save": "Сохранить",
  "Delete": "Удалить",
  "Device name": "Имя устройства",
  "No saved devices.": "Нет сохранённых устройств.",
  "View-only screenshot over SSH": "Снимок экрана по SSH (только просмотр)",
  "Select a saved device first.": "Сначала выберите сохранённое устройство.",
  "Device loaded.": "Устройство загружено.",
  "Device saved.": "Устройство сохранено.",
  "Remember device": "Сохранение устройства",
  "Saved device restored.": "Сохранённое устройство восстановлено.",
  "Saved devices": "Сохранённые устройства",
  "Device deleted.": "Устройство удалено.",
  "Enter the RDP host and user to save.": "Укажите хост и пользователя RDP для сохранения.",
  "Delete this saved device?": "Удалить это сохранённое устройство?",
  "HomeDir is unavailable in this build.": "HomeDir недоступен в этой сборке.",
});

Object.assign(translations, {
  "Services": "Сервисы",
  "History": "История",
  "History range": "Диапазон истории",
  "Network": "Сеть",
  "Disks": "Диски",
  "System": "Система",
  "Mount": "Точка монтирования",
  "Used": "Занято",
  "Total": "Всего",
  "Temperature": "Температура",
  "No sensors": "Датчики недоступны",
  "Download speed": "Приём",
  "Upload speed": "Передача",
  "Interface": "Интерфейс",
  "Kernel": "Ядро",
  "Hostname": "Имя хоста",
  "Platform": "Платформа",
  "No disk data.": "Нет данных о дисках.",
  "No history yet": "Пока нет истории",
  "Waiting for samples…": "Ожидание данных…",
  "Compose projects": "Проекты Compose",
  "Project": "Проект",
  "No compose projects.": "Проекты Compose не найдены.",
  "Update image": "Обновить образ",
  "Delete": "Удалить",
  "Logs": "Логи",
  "Remove container {0}? This cannot be undone.": "Удалить контейнер {0}? Это необратимо.",
  "Pull the newest image for {0} and report the reference?": "Загрузить новейший образ для {0} и показать ссылку?",
  "Image updated: {0}": "Образ обновлён: {0}",
  "Container removed.": "Контейнер удалён.",
  "Compose {0} for {1}? Services may restart.": "Выполнить {0} для {1}? Сервисы могут перезапуститься.",
  "Compose {0} completed.": "Compose {0} выполнено.",
  "up": "Запустить",
  "down": "Остановить",
  "Unit": "Юнит",
  "Description": "Описание",
  "Connect and refresh to load services.": "Подключитесь и обновите список сервисов.",
  "Start, stop and restart require confirmation. systemd must be available on the server.": "Запуск, остановка и перезапуск требуют подтверждения. На сервере должен быть доступен systemd.",
  "No services returned.": "Сервисы не получены.",
  "systemd is not available on this server.": "systemd недоступен на этом сервере.",
  "Appearance": "Оформление",
  "Theme": "Тема",
  "Density": "Плотность",
  "Command palette": "Командная палитра",
  "Type a command…": "Введите команду…",
  "No matching commands.": "Нет подходящих команд.",
  "Keyboard shortcuts": "Горячие клавиши",
  "Toggle theme": "Переключить тему",
  "Compact mode": "Компактный режим",
  "Open settings": "Открыть настройки",
  "Disconnect": "Отключиться",
  "No logs.": "Логов нет.",
  "Logs unavailable": "Логи недоступны",
  "Start": "Запустить",
  "Stop": "Остановить",
  "Restart": "Перезапустить",
  "Logs for {0}": "Логи: {0}",
  "Refresh": "Обновить",
  "Close": "Закрыть",
  "active": "Работает",
  "activating": "Запускается",
  "deactivating": "Останавливается",
  "inactive": "Неактивен",
  "failed": "Ошибка",
  "reloading": "Перезагружается",
  "pull": "Загрузить образ",
  "Images": "Образы",
  "Repository / tag": "Репозиторий / тег",
  "Created": "Создан",
  "Connect and refresh to load images.": "Подключитесь и обновите список образов.",
  "No images on this server.": "На сервере нет образов.",
  "Run": "Запустить",
  "Run starts a new container from the selected image. Ports use host:container pairs, for example 8080:80.": "«Запустить» создаёт новый контейнер из выбранного образа. Порты задаются как хост:контейнер, например 8080:80.",
  "Run a container from {0}": "Запуск контейнера из образа {0}",
  "Update the server to list images. Reconnect and allow the update.": "Обновите сервер, чтобы увидеть образы: переподключитесь и разрешите обновление.",
  "Container name": "Имя контейнера",
  "Ports (host:container)": "Порты (хост:контейнер)",
  "Container started from {0}.": "Контейнер запущен из {0}.",
  "CPU and memory load, %": "Загрузка CPU и памяти, %",
  "Network throughput": "Сетевой трафик",
  "Receive": "Приём",
  "Transmit": "Передача",
  "Last {0}": "Последние {0}",
  "Peak {0}": "Пик {0}",
  "Average across all cores; 100% means fully busy.": "Среднее по всем ядрам; 100% — полная загрузка.",
  "Number of runnable processes; compare with CPU core count.": "Число готовых к работе процессов; сравните с количеством ядер.",
  "Load 1 / 5 / 15 min": "Нагрузка 1 / 5 / 15 мин",
  "Enter the private address of the mini-PC. Discovery is not available; identity is proven by the host key below.": "Введите приватный адрес мини-ПК. Автообнаружение недоступно; подлинность подтверждается ключом сервера ниже.",
  "Updating the server in the background…": "Обновляю сервер в фоне…",
  "The server is older than this client; some features are unavailable.": "Сервер старее клиента; часть функций недоступна.",
  "Server update": "Обновление сервера",
  "The server is older than this client; some features are unavailable. Use \"Install or start HomeCloud\" below to update it.": "Сервер старее клиента, часть функций недоступна. Обновите его кнопкой «Установить или запустить HomeCloud» ниже.",
});
const languageKey='homecloud.language';
let language='ru';
try{const saved=window.localStorage?.getItem(languageKey);if(saved==='en'||saved==='ru')language=saved;}catch{}
class Message{constructor(render){this.render=render;}toString(){return this.render();}}
function t(key,...args){return new Message(()=>{const template=language==='ru'?(translations[key]||key):key;return String(template).replace(/\{(\d+)\}/g,(_,i)=>String(args[i]??''));});}
function joinText(...parts){return new Message(()=>parts.map(String).join(''));}
class UIError extends Error{constructor(value){super(String(value));this.localized=value;}}
const textBindings=new Map();
function put(element,value){if(value instanceof Message)textBindings.set(element,value);else textBindings.delete(element);element.textContent=String(value??'');}
function initLanguage(){
 for(const el of document.querySelectorAll('[data-i18n]'))put(el,t(el.dataset.i18n));
 $('language').addEventListener('change',e=>setLanguage(e.target.value));
 window.addEventListener('storage',e=>{if(e.key===languageKey)setLanguage(e.newValue,false);});
 setLanguage(language,false);
}
function setLanguage(value,persist=true){
 language=value==='en'?'en':'ru';if(document.documentElement)document.documentElement.lang=language;const selector=$('language');if(selector)selector.value=language;
 if(persist)try{(window.localStorage||localStorage)?.setItem(languageKey,language);}catch{}
 for(const [el,message] of textBindings){if(el.isConnected===false){textBindings.delete(el);continue;}el.textContent=String(message);}
 for(const attr of ['aria-label','placeholder'])for(const el of document.querySelectorAll('[data-i18n-'+attr+']'))el.setAttribute(attr,String(t(el.getAttribute('data-i18n-'+attr))));
}

const $ = id => document.getElementById(id);
const state = {connected:false,terminalOpen:false,fingerprint:'',busy:false,tab:'ssh',errors:[],queue:[],fileView:'grid',rdpAuto:false,rdpTimer:null,currentFiles:[],searchResults:null,devices:[],statsInFlight:false,procInFlight:false,dashTick:0,allowServerUpdate:false,histRange:'1h',histInFlight:false,svcInFlight:false,logsTarget:null};
const bridge = () => window.go?.client?.App;
function redact(value) { return String(value).replace(/Bearer\s+\S+/gi,'Bearer [redacted]'); }
function normalize(error) { if(error instanceof UIError)return error.localized; let value=error?.message || error; if(typeof value==='object')value=value.error || JSON.stringify(value); return value?redact(value).slice(0,2000):t('Unknown error'); }
let noticeTimer=null;
function notice(message,error=false){
  const text=String(message instanceof Message?message:redact(message));
  if(!error){
    if(text)toast(text,false);
    return;
  }
  state.errors.push(new Date().toLocaleTimeString()+' '+text);
  state.errors=state.errors.slice(-80);
  put($('errors'),joinText(...state.errors.flatMap((e,i)=>i?['\n',e]:[e])));
  put($('error-count'),state.errors.length);
  const entry=$('open-diagnostics');
  if(entry)entry.classList.toggle('has-errors',state.errors.length>0);
}function toast(text,error=false){
  let host=document.getElementById('toasts');
  if(!host){host=document.createElement('div');host.id='toasts';host.className='toasts';document.body.append(host);}
  const el=document.createElement('div');el.className='toast'+(error?' error':'');put(el,text);
  host.append(el);
  setTimeout(()=>{el.classList.add('out');setTimeout(()=>el.remove(),250);},5000);
}
function report(error,label) { const message=normalize(error); const text=joinText(label instanceof Message?label:t(label),': ',message); notice(text,true); toast(text,true); }
function queue(label) { if(!state.queue.includes(label)) state.queue.push(label); state.queue=state.queue.slice(-30); $('queue').replaceChildren(...state.queue.map(x=>{const li=document.createElement('li');put(li,x);return li;})); }
async function call(method,...args) { if(typeof bridge()?.[method]!=='function') {queue(method);throw new UIError(t('{0} is unavailable in this build. Open the native desktop app or update it.',method));} return bridge()[method](...args); }
async function request(path,body='') { requireConnection(path); try {const raw=await call('Request',path,body);return typeof raw==='string'?JSON.parse(raw):raw;} catch(e) {if(/unavailable|404|503|not implemented/i.test(normalize(e)))queue(path);throw e;} }
function requireConnection(label) {if(!state.connected){queue(label);throw new UIError(t('Connect from the SSH tab first. This operation has not been executed.'));}}
async function action(label,fn,button) {if(button?.disabled)return; if(button)button.disabled=true;try {await fn();}catch(e){report(e,label);}finally{if(button)button.disabled=false;update();}}
function on(id,label,fn) {$(id).addEventListener('click',e=>action(label,fn,e.currentTarget));}
function form(id,label,fn) {$(id).addEventListener('submit',e=>{e.preventDefault();action(label,fn,$(id).querySelector('[type=submit]'));});}
function update() {for(const id of ['host','port','serverPort','user','password','deployPort','probe'])$(id).disabled=state.busy; $('trust').disabled=state.busy||!state.fingerprint; for(const id of ['connect','deploy'])$(id).disabled=state.busy||!state.fingerprint||!$('trust').checked; $('disconnect').disabled=state.busy||!state.connected; $('terminal-open').disabled=state.terminalOpen; $('terminal-close').disabled=!state.terminalOpen;}
function resetTrust(){state.fingerprint='';$('trust').checked=false;put($('fingerprint'),t('No host key inspected'));update();}
function config(deploy=false,probe=false) {const c={host:$('host').value.trim(),port:Number($('port').value),serverPort:Number($(deploy?'deployPort':'serverPort').value),user:$('user').value.trim(),password:probe?'':$('password').value,fingerprint:state.fingerprint};if(!c.host||/[\s/\\]/.test(c.host)||!Number.isInteger(c.port)||c.port<1||c.port>65535)throw new UIError(t('Enter a hostname or IP without a scheme, and an SSH port from 1 to 65535.'));if(!probe){if(!Number.isInteger(c.serverPort)||c.serverPort<1024||c.serverPort>65535)throw new UIError(t('Instance port must be 1024–65535.'));if(!c.user||!c.password)throw new UIError(t('SSH user and password are required.'));if(!c.fingerprint||!$('trust').checked)throw new UIError(t('Independently verify the host fingerprint first.'));}return c;}
function applyStatus(s) {Object.assign(state,{connected:!!s.connected,terminalOpen:!!s.terminalOpen});if(s.host)state.host=s.host;if(s.serverPort)state.serverPort=s.serverPort;put($('connection'),s.connected?`SSH · ${s.host}:${s.serverPort}`:t('Disconnected'));$('connection').classList.toggle('online',!!s.connected);const picker=$('server-select');if(picker)picker.classList.toggle('online',!!s.connected);put($('token'),s.tokenReady?t('Token ready · protected'):t('Token unavailable'));if(s.host)setActiveServer(s.host);update();}
function setActiveServer(host){state.host=host;const label=$('server-name');if(label&&host)put(label,host);}
async function status(){applyStatus(await call('Status'));}
async function rememberDevice(c){
  const existing=(state.devices||[]).find(d=>d.host===c.host&&Number(d.port||22)===Number(c.port||22)&&d.user===c.user);
  const body={host:c.host,port:c.port,serverPort:c.serverPort,user:c.user,fingerprint:c.fingerprint};
  if(existing){body.id=existing.id;body.name=existing.name;body.rdpPort=existing.rdpPort;}
  const remember=$('remember-password')?.checked;
  if(remember&&c.password)body.password=c.password;
  else if(existing&&existing.hasPassword)body.clearPassword=true;
  try{await call('SaveDevice',body);}catch(e){report(e,t('Remember device'));}
}
async function authenticate(deploy){
  const c=config(deploy);
  if(deploy&&!confirm(t('Install or start HomeCloud on {0}, instance {1}? This writes the application and starts a background service.',c.host,c.serverPort)))return;
  state.busy=true;update();
  notice(deploy?t('Installing and checking service…'):t('Establishing verified SSH connection…'));
  try{
    // Never upgrade the server implicitly during a plain connect: that path can
    // block on the remote restart. Connecting to the existing server is enough,
    // and the explicit "Install or start HomeCloud" button performs the update.
    c.allowUpdate=false;
    const result=await call(deploy?'Deploy':'Connect',c);
    // A version mismatch is a warning, not a failure: connect to the existing
    // server and explain how to upgrade it. Auto-upgrading here used to hang on
    // the confirmation step, so the upgrade is an explicit action instead.
    if(!deploy&&result&&/server_outdated/i.test(String(normalize(result.message||'')))){
      notice(t('The server is older than this client; some features are unavailable. Use "Install or start HomeCloud" below to update it.'));
    }
    if(deploy){$('serverPort').value=c.serverPort;notice(joinText(t('Server response'),': ',redact(result)));}
    else{applyStatus(result);await rememberDevice(c);notice(result.message&&!/server_outdated/i.test(String(result.message))?joinText(t('Server response'),': ',redact(result.message)):t('Connected securely. Token stays in the native backend.'));}
  }finally{$('password').value='';c.password='';state.busy=false;update();}
}
for(const id of ['host','port'])$(id).addEventListener('input',resetTrust);
$('trust').addEventListener('change',update);
on('probe',t('Read host key'),async()=>{const c=config(false,true);resetTrust();state.busy=true;update();try{const fp=await call('ProbeHostKey',c);if(!/^SHA256:/.test(fp))throw new UIError(t('Invalid fingerprint returned.'));state.fingerprint=fp;put($('fingerprint'),fp);notice(t('Host key retrieved but NOT trusted. Verify independently before checking the box.'));}finally{state.busy=false;update();}});
form('connect-form','Connect',()=>authenticate(false));form('deploy-form','Deploy',()=>authenticate(true));
on('disconnect','Disconnect',async()=>{await call('Disconnect');rdpStop(true);applyStatus({});$('password').value='';notice(t('Disconnected. Live snapshots may be stale.'));});

function bytes(n){n=Number(n);if(!Number.isFinite(n)||n<0)return '—';const units=['B','KiB','MiB','GiB','TiB'];let i=0;while(n>=1024&&i<4){n/=1024;i++;}return `${n.toFixed(i?1:0)} ${units[i]}`;}
function cell(row,value){const td=document.createElement('td');put(td,value??'—');row.append(td);return td;}
function empty(id,count,text){const row=document.createElement('tr');cell(row,text).colSpan=count;$(id).replaceChildren(row);}
const spark = {cpu: [], mem: [], len: 60};

function sparkBars(host, values, max, cls) {
  if (!host) return;
  const n = spark.len;
  const padded = values.slice(-n);
  let html = '';
  for (let i = 0; i < n; i++) {
    const idx = i - (n - padded.length);
    const v = idx >= 0 ? padded[idx] : 0;
    const pct = max > 0 ? Math.max(0, Math.min(100, (v / max) * 100)) : 0;
    html += '<i style="height:' + pct.toFixed(1) + '%"></i>';
  }
  host.className = 'spark ' + (cls || '');
  host.innerHTML = html;
}

function fmtUptime(sec) {
  sec = Number(sec) || 0;
  const d = Math.floor(sec / 86400);
  const h = Math.floor((sec % 86400) / 3600);
  const m = Math.floor((sec % 3600) / 60);
  if (d > 0) return d + 'd ' + h + 'h';
  if (h > 0) return h + 'h ' + m + 'm';
  return m + 'm';
}

function renderCores(cores) {
  const host = $('cpu-cores');
  if (!host) return;
  const list = Array.isArray(cores) ? cores : [];
  let html = '';
  for (const c of list) {
    const v = Math.max(0, Math.min(100, Number(c) || 0));
    html += '<span class="core"><i style="width:' + v.toFixed(1) + '%"></i></span>';
  }
  host.innerHTML = html;
}

async function loadStats(silent){
  if(state.statsInFlight)return;
  state.statsInFlight=true;
  try{
    const s=await request('/api/v1/stats');
    if(state.tab!=='dashboard')return;
    const cpu=Number(Array.isArray(s.cpu_percent)?s.cpu_percent[0]:s.cpu_percent)||0;
    const m=s.memory||{};
    const used=Number(m.used)||0;
    const total=Number(m.total)||0;
    const usedPct=total>0?(used/total)*100:0;
    put($('cpu'),cpu.toFixed(1)+'%');
    put($('memory'),bytes(used));
    put($('memory-total'),bytes(total));
    $('memory-bar').value=usedPct;
    if($('memory-pct'))put($('memory-pct'),usedPct.toFixed(1)+'%');
    const ld=s.load||{};
    if($('load'))put($('load'),(Number(ld.load1)||0).toFixed(2));
    if($('load-detail'))put($('load-detail'),[ld.load1,ld.load5,ld.load15].map(v=>(Number(v)||0).toFixed(2)).join(' / '));
    if($('uptime'))put($('uptime'),fmtUptime(s.uptime));
    spark.cpu.push(cpu);
    spark.mem.push(usedPct);
    if(spark.cpu.length>spark.len)spark.cpu.shift();
    if(spark.mem.length>spark.len)spark.mem.shift();
    sparkBars($('cpu-spark'),spark.cpu,100,'cpu');
    sparkBars($('mem-spark'),spark.mem,100,'mem');
    renderCores(s.cpu_cores);
  }catch(e){if(!silent)throw e;}
  finally{state.statsInFlight=false;}
}
async function loadProcesses(silent){
  if(state.procInFlight)return;
  state.procInFlight=true;
  try{
    const ps=await request('/api/v1/processes');
    if(state.tab!=='dashboard')return;
    if($('proc-count'))put($('proc-count'),String((ps||[]).length));
    const body=$('processes');
    const frag=document.createDocumentFragment();
    for(const p of ps||[]){
      const r=document.createElement('tr');
      cell(r,p.pid);
      cell(r,p.user||'вЂ”');
      const nameCell=cell(r,p.name||'');
      nameCell.className='proc-name';
      const cpuCell=cell(r,(Number(p.cpu_percent)||0).toFixed(1)+'%');
      cpuCell.className='num';
      const memCell=cell(r,bytes(p.memory_bytes));
      memCell.className='num';
      const pctCell=cell(r,(Number(p.memory_percent)||0).toFixed(1)+'%');
      pctCell.className='num';
      frag.append(r);
    }
    body.replaceChildren(frag);
    if(!ps||!ps.length)empty('processes',6,t('No processes returned.'));
  }catch(e){if(!silent)throw e;}
  finally{state.procInFlight=false;}
}
function svgLine(points,key,maxY){
  if(!points.length)return '';
  const n=points.length;
  const x=i=>n===1?0:(i/(n-1))*100;
  const y=v=>100-Math.max(0,Math.min(100,(Number(v)||0)/maxY*100));
  return points.map((p,i)=>`${i?'L':'M'}${x(i).toFixed(2)} ${y(p[key]).toFixed(2)}`).join(' ');
}
function renderOneChart(host,lines){
  if(!host)return;
  if(!lines.some(l=>l.points&&l.points.length)){host.innerHTML='<div class="chart-empty">'+String(t('No history yet'))+'</div>';return;}
  let out='<svg viewBox="0 0 100 100" preserveAspectRatio="none">';
  for(const g of [0,25,50,75,100])out+=`<line class="grid" x1="0" y1="${g}" x2="100" y2="${g}"/>`;
  for(const l of lines)out+=`<path class="line ${l.cls}" d="${svgLine(l.points,'v',l.max||100)}"/>`;
  out+='</svg>';
  host.innerHTML=out;
}
function fmtSpeed(v){return bytes(v)+'/s';}
function renderHistory(data){
  const cpu=(data&&data.cpu)||[], mem=(data&&data.memory)||[], rx=(data&&data.rx)||[], tx=(data&&data.tx)||[];
  renderOneChart($('hist-chart'),[{points:cpu,cls:'cpu'},{points:mem,cls:'mem'}]);
  const maxRx=Math.max(1,...rx.map(p=>Number(p.v)||0),...tx.map(p=>Number(p.v)||0));
  renderOneChart($('net-chart'),[{points:rx,cls:'rx',max:maxRx},{points:tx,cls:'tx',max:maxRx}]);
  const y=$('net-y');
  if(y)y.replaceChildren(...[fmtSpeed(maxRx),fmtSpeed(maxRx/2),'0'].map(v=>{const s=document.createElement('span');put(s,v);return s;}));
  const now=Date.now();
  const winMin={'1h':60,'24h':1440,'7d':10080}[state.histRange]||60;
  const label=v=>new Date(v).toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'});
  if($('hist-range-label'))put($('hist-range-label'),t('Last {0}',state.histRange==='7d'?'7 d':state.histRange));
  if($('hist-axis'))put($('hist-axis'),label(now-winMin*60000)+' → '+label(now));
  if($('net-max'))put($('net-max'),t('Peak {0}',fmtSpeed(maxRx)));
}
async function loadHistory(silent){
  if(state.histInFlight)return;
  state.histInFlight=true;
  try{
    const raw=await call('Query','/api/v1/history?window='+encodeURIComponent(state.histRange));
    const data=typeof raw==='string'?JSON.parse(raw):raw;
    if(state.tab!=='dashboard')return;
    renderHistory(data);
  }catch(e){if(!silent)throw e;}
  finally{state.histInFlight=false;}
}
async function loadSystem(silent){
  try{
    const [diskList,sens,net]=await Promise.all([request('/api/v1/disks'),request('/api/v1/sensors'),request('/api/v1/network')]);
    if(state.tab!=='dashboard')return;
    const body=$('disks');
    if(body){
      body.replaceChildren();
      const rootOnly=(diskList||[]).filter(d=>d.mount==='/');
      for(const d of rootOnly){
        const r=document.createElement('tr');
        cell(r,d.mount||'—');
        cell(r,bytes(d.used));
        cell(r,bytes(d.total));
        const pct=Math.max(0,Math.min(100,Number(d.used_pct)||0));
        const td=document.createElement('td');td.className='num';
        const bar=document.createElement('span');bar.className='disk-bar'+(pct>=90?' crit':pct>=75?' warn':'');
        const fill=document.createElement('i');fill.style.width=pct.toFixed(1)+'%';bar.append(fill);
        td.append(bar,document.createTextNode(pct.toFixed(0)+'%'));
        r.append(td);
        body.append(r);
      }
      if(!rootOnly.length)empty('disks',4,t('No disk data.'));
    }
    const kv=$('sys-info');
    if(kv){
      const rows=[
        [t('Hostname'),sens.hostname||'—'],
        [t('Platform'),sens.platform||'—'],
        [t('Kernel'),sens.kernel||'—'],
        [t('Temperature'),sens.has_sensors?(sens.cpu?`${sens.cpu.toFixed(0)} °C`:`${sens.max.toFixed(0)} °C`):t('No sensors')],
        [t('Interface'),net.iface||'—'],
        [t('Download speed'),bytes(net.rx_bps)+'/s'],
        [t('Upload speed'),bytes(net.tx_bps)+'/s'],
      ];
      kv.replaceChildren(...rows.map(([k,v])=>{const d=document.createElement('div');const a=document.createElement('span');put(a,k);const b=document.createElement('span');put(b,v);d.append(a,b);return d;}));
    }
  }catch(e){if(!silent)throw e;}
}
async function dashboard(){
  await Promise.all([loadStats(false),loadProcesses(false),loadSystem(false),loadHistory(false)]);
  put($('updated'),t('Updated · {0}',new Date().toLocaleTimeString()));
  $('updated').classList.add('live');
}

let dashboardTimer=null;
function startDashboardLive(){
  if(dashboardTimer)return;
  dashboardTimer=setInterval(()=>{
    if(state.tab!=='dashboard'||!state.connected)return;
    if(document.visibilityState!=='visible')return;
    state.dashTick=(state.dashTick||0)+1;
    if(state.dashTick%10===0){loadProcesses(true);loadSystem(true);}
    else if(state.dashTick%4===0)loadStats(true);
    if(state.dashTick%15===0)loadHistory(true);
  },1000);
}
function stopDashboardLive(){if(dashboardTimer){clearInterval(dashboardTimer);dashboardTimer=null;}}
if(typeof document.addEventListener==='function'){
  document.addEventListener('visibilitychange',()=>{
    if(document.visibilityState==='visible'&&state.tab==='dashboard'&&state.connected){loadStats(true);loadProcesses(true);}
  });
}
on('refresh-dashboard',t('Dashboard'),dashboard);
async function loadImages(){
  let list=[];
  try{list=await request('/api/v1/images');}
  catch(e){
    const msg=normalize(e);
    const body=$('image-list');
    if(body)empty('image-list',4,/404|not found/i.test(msg)?t('Update the server to list images. Reconnect and allow the update.'):msg);
    return;
  }
  const body=$('image-list');
  if(!body)return;
  body.replaceChildren();
  for(const img of list||[]){
    const r=document.createElement('tr');
    const tags=(img.repo_tags||[]).filter(Boolean);
    const name=tags.length?tags.join(', '):(img.id||'').replace(/^sha256:/,'').slice(0,12)+' <none>';
    cell(r,name);
    cell(r,bytes(img.size)).className='num';
    cell(r,img.created?new Date(img.created*1000).toLocaleDateString():'—');
    const td=cell(r,'');
    const b=document.createElement('button');
    put(b,t('Run'));
    const image=tags[0]||img.id;
    b.onclick=()=>action(t('Run'),()=>runImage(image),b);
    td.append(b);
    body.append(r);
  }
  if(!list?.length)empty('image-list',4,t('No images on this server.'));
}
function runImage(image){
  return new Promise((resolve,reject)=>{
    const box=document.createElement('div');box.className='modal';
    const card=document.createElement('div');card.className='modal-card';card.setAttribute('role','dialog');card.setAttribute('aria-modal','true');
    const lead=document.createElement('p');put(lead,t('Run a container from {0}',image));
    const form=document.createElement('form');form.className='form-grid';
    const mk=(label,id,placeholder,value)=>{const l=document.createElement('label');const s=document.createElement('span');put(s,t(label));const i=document.createElement('input');i.id=id;i.placeholder=placeholder||'';i.value=value||'';l.append(s,i);return {label:l,input:i};};
    const nm=mk('Container name','run-name','my-app');
    const pm=mk('Ports (host:container)','run-ports','8080:80');
    const cm=mk('Command','run-command','');
    form.append(nm.label,pm.label,cm.label);
    const bar=document.createElement('div');bar.className='toolbar';
    const go=document.createElement('button');go.type='submit';go.className='primary';put(go,t('Run'));
    const cancel=document.createElement('button');cancel.type='button';put(cancel,t('Cancel'));
    bar.append(go,cancel);card.append(lead,form,bar);box.append(card);
    const done=err=>{box.remove();err?reject(err):resolve();};
    cancel.onclick=()=>done();
    box.addEventListener('click',e=>{if(e.target===box)done();});
    form.addEventListener('submit',async e=>{
      e.preventDefault();go.disabled=true;
      try{
        await request('/api/v1/containers/create',JSON.stringify({image,name:nm.input.value.trim(),ports:pm.input.value.trim(),command:cm.input.value.trim()}));
        done();
        notice(t('Container started from {0}.',image));
        await containers().catch(()=>{});
        await loadImages().catch(()=>{});
      }catch(err){go.disabled=false;report(err,t('Run'));}
    });
    document.body.append(box);
    nm.input.focus();
  });
}
on('refresh-images',t('Images'),loadImages);

async function containers(){
  let list=[],stats=[];
  try{[list,stats]=await Promise.all([request('/api/v1/containers'),request('/api/v1/containers/stats').catch(()=>[])]);}catch(e){list=await request('/api/v1/containers');}
  const statById=new Map((stats||[]).map(s=>[s.id,s]));
  $('container-list').replaceChildren();
  for(const c of list||[]){
    const r=document.createElement('tr');
    const name=((c.Names||[])[0]||c.Id?.slice(0,12)||'').replace(/^\/+/,'');
    const title=cell(r,name);
    title.className='c-name';
    const sub=document.createElement('small');
    put(sub,c.Image);
    title.append(sub);
    const st=String(c.State||'').toLowerCase();
    const stateCell=document.createElement('td');
    const wrap=document.createElement('span');
    wrap.className='c-state '+st;
    const dot=document.createElement('span');dot.className='dot';
    wrap.append(dot,document.createTextNode(String(t(c.State||'')||c.State||'')));
    stateCell.append(wrap);
    const s=statById.get(c.Id);
    if(s&&s.health){const h=document.createElement('span');h.className='health '+s.health;h.textContent=' · '+s.health;stateCell.append(h);}
    r.append(stateCell);
    cell(r,s&&st==='running'?(Number(s.cpu_percent)||0).toFixed(1)+'%':'—').className='num';
    cell(r,s&&st==='running'?bytes(s.mem_usage):'—').className='num';
    const actions=cell(r,'');
    const b=document.createElement('button');
    b.type='button';
    b.className='row-menu-btn';
    b.setAttribute('aria-label',String(t('Actions')));
    b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="5" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="12" cy="19" r="1"/></svg>';
    b.onclick=e=>{e.stopPropagation();openContainerMenu(b,c,name);};
    actions.append(b);
    r.onclick=e=>{if(e.target.closest('button'))return;openContainerMenu(b,c,name);};
    $('container-list').append(r);
  }
  if(!list?.length)empty('container-list',5,t('No containers on this server.'));
  await compose().catch(()=>{});
}
async function compose(){
  const list=await request('/api/v1/compose');
  const body=$('compose-list');
  if(!body)return;
  body.replaceChildren();
  for(const p of list||[]){
    const r=document.createElement('tr');
    cell(r,p.name);
    cell(r,(p.services||[]).join(', ')||'—');
    const td=cell(r,'');
    const b=document.createElement('button');
    b.type='button';b.className='row-menu-btn';b.setAttribute('aria-label',String(t('Actions')));
    b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="5" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="12" cy="19" r="1"/></svg>';
    b.onclick=e=>{e.stopPropagation();showMenu(b,[
      {label:t('up'),run:()=>composeAction(p,'up')},
      {label:t('restart'),run:()=>composeAction(p,'restart')},
      {label:t('Update image'),run:()=>composeAction(p,'pull')},
      {label:t('down'),danger:true,run:()=>composeAction(p,'down')},
    ]);};
    td.append(b);r.append(td);
    body.append(r);
  }
  if(!list?.length)empty('compose-list',3,t('No compose projects.'));
}
function composeAction(p,action){
  return action(t('Compose {0} for {1}? Services may restart.',t(action),p.name),async()=>{
    if(action==='down'&&!confirm(t('Compose {0} for {1}? Services may restart.',t(action),p.name)))return;
    await request('/api/v1/compose/control',JSON.stringify({config_file:p.config_files,action}));
    await containers();
    notice(t('Compose {0} completed.',t(action)));
  });
}
function showMenu(anchor,items){
  closeContainerMenu();
  const menu=document.createElement('div');
  menu.className='row-menu';
  menu.setAttribute('role','menu');
  for(const it of items){
    const b=document.createElement('button');
    b.type='button';b.setAttribute('role','menuitem');
    if(it.danger)b.className='danger';
    put(b,it.label);
    b.onclick=async e=>{e.stopPropagation();e.preventDefault();closeContainerMenu();await it.run();};
    menu.append(b);
  }
  document.body.append(menu);
  const r=anchor.getBoundingClientRect();
  const w=menu.offsetWidth,h=menu.offsetHeight;
  let left=Math.min(r.right-w,window.innerWidth-w-8);
  let top=r.bottom+4;
  if(top+h>window.innerHeight-8)top=r.top-h-4;
  menu.style.left=Math.max(8,left)+'px';
  menu.style.top=Math.max(8,top)+'px';
  activeRowMenu=menu;
  document.addEventListener('click',outsideMenuClick,true);
  document.addEventListener('keydown',rowMenuKey,true);
  window.addEventListener('resize',closeContainerMenu);
}
function outsideMenuClick(e){
  // Ignore clicks on the menu itself: the item handler must run. Only clicks
  // outside close the menu.
  if(activeRowMenu&&activeRowMenu.contains(e.target))return;
  closeContainerMenu();
}
let activeRowMenu=null;
function closeContainerMenu(){
  if(activeRowMenu){activeRowMenu.remove();activeRowMenu=null;}
  document.removeEventListener('click',outsideMenuClick,true);
  document.removeEventListener('keydown',rowMenuKey,true);
  window.removeEventListener('resize',closeContainerMenu);
}
function rowMenuKey(e){if(e.key==='Escape')closeContainerMenu();}
function containerActions(c){const st=String(c&&c.State||'').toLowerCase();const running=st==='running'||st==='restarting'||st==='paused';return running?['stop','restart']:['start','restart'];}
function openContainerMenu(anchor,c,name){
  const items=[];
  for(const verb of containerActions(c)){
    items.push({label:t(verb),danger:verb==='stop',run:()=>action(t('Container {0}',t(verb)),async()=>{
      if(verb!=='start'&&!confirm(t('{0} {1}? Running work may be interrupted.',t(verb),name)))return;
      await request('/api/v1/containers/control',JSON.stringify({container_id:c.Id,action:verb}));
      await containers();
      notice(t('Container {0} completed.',t(verb)));
    })});
  }
  items.push({label:t('Logs'),run:()=>openLogs(t('Logs for {0}',name),async()=>{
    const raw=await call('Query','/api/v1/containers/logs?id='+encodeURIComponent(c.Id)+'&tail=300');
    const data=typeof raw==='string'?JSON.parse(raw):raw;
    return data.logs||'';
  })});
  items.push({label:t('Update image'),run:()=>action(t('Update image'),async()=>{
    if(!confirm(t('Pull the newest image for {0} and report the reference?',name)))return;
    const raw=await request('/api/v1/containers/pull',JSON.stringify({container_id:c.Id}));
    notice(t('Image updated: {0}',raw.image||''));
  })});
  items.push({label:t('Delete'),danger:true,run:()=>action(t('Delete'),async()=>{
    if(!confirm(t('Remove container {0}? This cannot be undone.',name)))return;
    await request('/api/v1/containers/remove',JSON.stringify({container_id:c.Id,force:true}));
    await containers();
    notice(t('Container removed.'));
  })});
  showMenu(anchor,items);
}
on('refresh-containers',t('Containers'),containers);
function safePath(value){if(/[\x00-\x1f\\]/.test(value)||value.split('/').includes('..'))throw new UIError(t('Use a relative path without traversal or backslashes.'));return value;}
function fileSvg(kind){
  const p={folder:'<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/>',image:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-4.5-4.5L5 21"/>',video:'<rect x="2" y="4" width="14" height="16" rx="2"/><path d="m16 10 6-3v10l-6-3"/>',audio:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',archive:'<path d="M21 8v8a2 2 0 0 1-1 1.73l-7 4a2 2 0 0 1-2 0l-7-4A2 2 0 0 1 3 16V8a2 2 0 0 1 1-1.73l7-4a2 2 0 0 1 2 0l7 4A2 2 0 0 1 21 8Z"/><path d="M12 12v9"/>',code:'<path d="m16 18 6-6-6-6"/><path d="m8 6-6 6 6 6"/>',data:'<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/>',text:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h6"/>',file:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/>'};
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(p[kind]||p.file)+'</svg>';
}
function iconFor(f){
  if(f.isDir)return fileSvg('folder');
  const ext=(f.name.split('.').pop()||'').toLowerCase();
  const groups={image:['jpg','jpeg','png','gif','bmp','webp','svg','ico'],video:['mp4','mkv','avi','mov','webm','wmv'],audio:['mp3','wav','ogg','flac','aac','m4a'],archive:['zip','tar','gz','rar','7z','bz2','xz','iso'],code:['js','ts','py','sh','go','rs','c','cpp','html','css','php','rb','yml','yaml','toml','ini'],data:['json','xml','csv','db','sql','sqlite'],text:['txt','md','log','conf','cfg']};
  for(const kind of Object.keys(groups))if(groups[kind].includes(ext))return fileSvg(kind);
  return fileSvg('file');
}
function updateBreadcrumb(){
  const parts=$('file-path').value.split('/').filter(Boolean);
  const bc=$('breadcrumb');
  bc.replaceChildren();
  const root=document.createElement('button');
  root.type='button';
  root.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/></svg>';
  root.onclick=async()=>{$('file-path').value='/';await files();};
  bc.append(root);
  let accumulated='';
  for(const part of parts){
    const sep=document.createElement('span');
    sep.className='sep';
    sep.textContent='/';
    bc.append(sep);
    accumulated+='/'+part;
    const b=document.createElement('button');
    b.type='button';
    put(b,part);
    b.onclick=async()=>{$('file-path').value=accumulated;await files();};
    bc.append(b);
  }
}
function fileIconEl(f){
  const icon=document.createElement('div');
  icon.className='icon';
  icon.innerHTML=iconFor(f);
  return icon;
}
function renderFileGrid(list){
  const grid=$('file-grid');
  grid.replaceChildren();
  for(const f of list||[]){
    const item=document.createElement('div');
    item.className='file-item'+(f.isDir?' dir':'');
    const name=document.createElement('div');
    name.className='name';
    name.textContent=f.name;
    name.title=f.name;
    const meta=document.createElement('div');
    meta.className='meta';
    put(meta,f.isDir?t('Folder'):bytes(f.size));
    item.append(fileIconEl(f),name,meta);
    item.onclick=async()=>{if(f.isDir){$('file-path').value=f.path;await files();}else{requireConnection('DownloadFile');await call('DownloadFile',safePath(f.path));notice(t('Download dialog completed.'));}};
    grid.append(item);
  }
  if(!list?.length){
    const empty=document.createElement('p');
    empty.className='hint';
    empty.style.textAlign='center';
    empty.style.padding='30px';
    put(empty,t('This folder is empty.'));
    grid.append(empty);
  }
}
function renderFileTable(list){$('file-list').replaceChildren();for(const f of list||[]){const r=document.createElement('tr');cell(r,`${f.isDir?'▸ ':''}${f.name}`);cell(r,f.isDir?t('Folder'):bytes(f.size));cell(r,f.modified||'—');const td=cell(r,'');const b=document.createElement('button');put(b,f.isDir?t('Open'):t('Download'));b.onclick=()=>action(f.isDir?t('Open'):t('Download'),async()=>{if(f.isDir){$('file-path').value=f.path;await files();}else{requireConnection('DownloadFile');await call('DownloadFile',safePath(f.path));notice(t('Download dialog completed.'));}},b);td.append(b);$('file-list').append(r);}if(!list?.length)empty('file-list',4,t('This folder is empty.'));}
async function files(){requireConnection('ListFiles');let path=safePath($('file-path').value.trim()||'/');let list=await call('ListFiles',path);if(path==='/'){try{const home=await call('HomeDir');if(home&&home!=='/'){const homeList=await call('ListFiles',home);path=home;list=homeList;$('file-path').value=home;}}catch{}}state.currentFiles=list||[];state.searchResults=null;updateBreadcrumb();if(state.fileView==='grid'){$('file-grid').hidden=false;$('file-table-wrap').hidden=true;renderFileGrid(list);}else{$('file-grid').hidden=true;$('file-table-wrap').hidden=false;renderFileTable(list);}}
async function download(path){requireConnection('DownloadFile');const saved=await call('DownloadFile',safePath(path));notice(saved?t('Downloaded to {0}',saved):t('Download dialog completed.'));}
function renderSearchResults(list){
  state.currentFiles=list||[];
  updateBreadcrumb();
  $('file-grid').hidden=false;
  $('file-table-wrap').hidden=true;
  const grid=$('file-grid');
  grid.replaceChildren();
  for(const f of list||[]){
    const item=document.createElement('div');
    item.className='file-item'+(f.isDir?' dir':'');
    const name=document.createElement('div');
    name.className='name';
    name.textContent=f.name;
    name.title=f.path;
    const meta=document.createElement('div');
    meta.className='meta';
    meta.textContent=f.path;
    item.append(fileIconEl(f),name,meta);
    item.onclick=async()=>{if(f.isDir){$('file-path').value=f.path;await files();}else{await download(f.path);}};
    grid.append(item);
  }
  if(!list?.length){
    const empty=document.createElement('p');
    empty.className='hint';
    empty.style.textAlign='center';
    empty.style.padding='30px';
    put(empty,t('No matches.'));
    grid.append(empty);
  }
}on('view-toggle',t('Toggle view'),async()=>{state.fileView=state.fileView==='grid'?'table':'grid';$('view-toggle').querySelector('span').textContent=state.fileView==='grid'?t('Grid view'):t('Table view');await files();});
form('path-form',t('Files'),files);on('parent',t('Parent folder'),async()=>{const parts=$('file-path').value.split('/').filter(Boolean);parts.pop();$('file-path').value='/'+parts.join('/');await files();});on('file-home',t('Home folder'),async()=>{requireConnection('HomeDir');const home=await call('HomeDir');if(home){$('file-path').value=home;}await files();});form('search-form',t('Search'),async()=>{requireConnection('SearchFiles');const query=$('file-search').value.trim();if(!query)throw new UIError(t('Enter a search term.'));const dir=safePath($('file-path').value.trim()||'/');put($('search-status'),t('Searching…'));const list=await call('SearchFiles',dir,query);put($('search-status'),t('Search results: {0}',list?.length||0));renderSearchResults(list);});on('search-reset',t('Reset search'),async()=>{$('file-search').value='';put($('search-status'),'');state.searchResults=null;await files();});on('upload',t('Upload'),async()=>{requireConnection('UploadFile');let dir=safePath($('file-path').value.trim()||'/');if(dir==='/'){try{const home=await call('HomeDir');if(home&&home!=='/'){dir=home;$('file-path').value=home;}}catch{}}const choice=await new Promise(resolve=>{const box=document.createElement('div');box.className='modal';const card=document.createElement('div');card.className='modal-card';card.setAttribute('role','dialog');card.setAttribute('aria-modal','true');const lead=document.createElement('p');put(lead,t('Upload files into {0}? Existing files with the same name may be overwritten.',dir));const where=document.createElement('code');where.textContent=dir;const note=document.createElement('p');put(note,t('Files will be saved to {0}.',dir));const bar=document.createElement('div');bar.className='toolbar';const filesBtn=document.createElement('button');filesBtn.type='button';put(filesBtn,t('Upload files'));const folderBtn=document.createElement('button');folderBtn.type='button';put(folderBtn,t('Upload a folder'));const cancelBtn=document.createElement('button');cancelBtn.type='button';put(cancelBtn,t('Cancel'));bar.append(filesBtn,folderBtn,cancelBtn);card.append(lead,where,note,bar);box.append(card);const done=v=>{box.remove();resolve(v);};filesBtn.onclick=()=>done('files');folderBtn.onclick=()=>done('folder');cancelBtn.onclick=()=>done('');box.addEventListener('click',e=>{if(e.target===box)done('');});document.body.append(box);});if(!choice)return;const uploaded=await call(choice==='folder'?'UploadFolder':'UploadFile',dir);$('file-path').value=dir;await files();notice(uploaded?.length?t('Uploaded {0} file(s) to {1}.',uploaded.length,dir):t('Nothing was uploaded.'));});
// Bounded mirror of the most recent terminal output; kept for diagnostics and tests only.
let terminalTail='';

// Remote Desktop (mstsc.exe) + saved devices
function rdpRequest(){return {host:$('rdp-host').value.trim(),port:Number($('rdp-port').value),user:$('rdp-user').value.trim(),password:$('rdp-password').value,width:Number($('rdp-width').value),height:Number($('rdp-height').value),fullscreen:$('rdp-fullscreen').checked,remember:$('rdp-remember').checked};}
async function refreshDevices(){let failure=null;try{const list=await call('ListDevices');state.devices=list||[];}catch(e){state.devices=[];failure=e;}const select=$('device-list');select.replaceChildren();if(failure){const opt=document.createElement('option');opt.value='';put(opt,t('Could not load saved devices.'));select.append(opt);const st=$('device-status');if(st)put(st,joinText(t('Saved devices unavailable'),': ',normalize(failure)));return;}if(!state.devices.length){const opt=document.createElement('option');opt.value='';put(opt,t('No saved devices.'));select.append(opt);return;}for(const d of state.devices){const opt=document.createElement('option');opt.value=d.id;put(opt,d.name?d.name+' · '+d.host+':'+(d.rdpPort||3389):d.host+':'+(d.rdpPort||3389));select.append(opt);}}
/* ---- In-app remote desktop streaming over the open SSH session ---- */
const rdpView={timer:null,lastMove:0,streaming:false,inFlight:false};
function rdpScale(){
  const img=$('rdp-frame');
  const nw=img.naturalWidth||1, nh=img.naturalHeight||1;
  const rw=img.clientWidth||1, rh=img.clientHeight||1;
  return {x:nw/rw,y:nh/rh};
}
async function rdpSend(kind,payload){
  const clamp=v=>Math.max(0,Math.min(20000,Math.round(Number(v)||0)));
  try{requireConnection('RemoteInput');await call('RemoteInput',kind,clamp(payload.x),clamp(payload.y),payload.delta||0,payload.key||'',!!payload.ctrl,!!payload.alt,!!payload.shift);}
  catch(e){if(!/xdotool/i.test(normalize(e)))report(e,t('Remote Desktop'));}
}
function rdpStopStream(){
  if(rdpView.timer){clearInterval(rdpView.timer);rdpView.timer=null;}
  rdpView.streaming=false;
  const view=$('rdp-view');if(view)view.classList.remove('streaming');
  const btn=$('rdp-forget');if(btn)btn.disabled=true;
}
async function rdpFrame(){
  if(!state.connected||rdpView.inFlight||document.visibilityState!=='visible')return;
  rdpView.inFlight=true;
  try{
    const b64=await call('RemoteFrame');
    if(!b64)return;
    const img=$('rdp-frame');
    img.src='data:image/png;base64,'+b64;
    img.style.visibility='visible';
    if($('rdp-empty'))$('rdp-empty').style.display='none';
  }catch(e){
    rdpStopStream();
    put($('rdp-status'),t('Screen capture failed. Press Tools to install scrot/grim on the server.'));
    report(e,t('Remote Desktop'));
  }finally{rdpView.inFlight=false;}
}
async function rdpStartStream(){
  requireConnection('Remote Desktop');
  if(rdpView.streaming)return;
  rdpView.streaming=true;
  const view=$('rdp-view');if(view)view.classList.add('streaming');
  const btn=$('rdp-forget');if(btn)btn.disabled=false;
  put($('rdp-status'),t('Streaming remote desktop…'));
  await rdpFrame();
  rdpView.timer=setInterval(rdpFrame,1500);
}

on('rdp-install-tools',t('Install tools'),async()=>{requireConnection('Remote Desktop');if(!confirm(t('Install scrot, grim and xdotool on the server with sudo/apt?')))return;put($('rdp-status'),t('Installing tools on the server…'));const msg=await call('InstallRemoteTools');put($('rdp-status'),msg==='ready'?t('Tools already installed.'):t('Tools installed.'));notice(t('Remote desktop tools are ready.'));});
on('rdp-external',t('Open in Windows RDP'),async()=>{put($('rdp-status'),t('Launching Windows Remote Desktop…'));const msg=await call('RDPConnect',rdpRequest());$('rdp-password').value='';put($('rdp-status'),msg);notice(t('RDP session launched.'));});
on('rdp-connect',t('Connect'),rdpStartStream);
on('rdp-empty-connect',t('Connect'),rdpStartStream);
on('rdp-forget',t('Disconnect'),()=>{rdpStopStream();put($('rdp-status'),t('Disconnected'));$('rdp-frame').style.visibility='hidden';if($('rdp-empty'))$('rdp-empty').style.display='';});
(function initRdpView(){
  const view=$('rdp-view');
  if(!view)return;
  view.addEventListener('click',e=>{
    if(!rdpView.streaming)return;
    const s=rdpScale();
    rdpSend('click',{x:e.offsetX*s.x,y:e.offsetY*s.y,delta:e.button===2?3:1});
    view.focus();
  });
  view.addEventListener('contextmenu',e=>e.preventDefault());
  let pending=null;
  view.addEventListener('mousemove',e=>{
    if(!rdpView.streaming)return;
    if(pending){clearTimeout(pending.pid);}
    const s=rdpScale();
    const now=Date.now();
    if(now-rdpView.lastMove<140)return;
    rdpView.lastMove=now;
    rdpSend('move',{x:e.offsetX*s.x,y:e.offsetY*s.y});
  });
  view.addEventListener('wheel',e=>{
    if(!rdpView.streaming)return;
    e.preventDefault();
    const s=rdpScale();
    rdpSend('scroll',{x:e.offsetX*s.x,y:e.offsetY*s.y,delta:e.deltaY>0?-1:1});
  },{passive:false});
  view.addEventListener('keydown',e=>{
    if(!rdpView.streaming)return;
    if(e.key==='Tab')return;
    if(e.key==='Escape'){rdpStopStream();put($('rdp-status'),t('Disconnected'));view.blur();return;}
    const key=e.key;
    const isMod=['Control','Shift','Alt','Meta'].includes(key);
    if(isMod)return;
    if(e.key===' '||key.length===1||['Enter','Backspace','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(key))e.preventDefault();
    rdpSend('key',{key,ctrl:e.ctrlKey,alt:e.altKey,shift:e.shiftKey});
  });
})();
function applyDevice(d){$('host').value=d.host||'';$('port').value=d.port||22;$('serverPort').value=d.serverPort||8081;$('user').value=d.user||'';$('password').value='';$('rdp-host').value=d.host||'';$('rdp-port').value=d.rdpPort||3389;$('rdp-user').value=d.user||'';$('rdp-password').value='';$('device-name').value=d.name||'';if(d.fingerprint){state.fingerprint=d.fingerprint;put($('fingerprint'),d.fingerprint);$('trust').checked=false;const note=$('fingerprint-note');if(note){note.hidden=false;put(note,t('Saved fingerprint — verify it manually before connecting.'));}}else{resetTrust();}update();}
on('device-load',t('Load'),async()=>{const id=$('device-list').value;if(!id)throw new UIError(t('Select a saved device first.'));applyDevice(await call('GetDevice',id));put($('device-status'),t('Device loaded.'));});
on('device-save',t('Save'),async()=>{const host=$('rdp-host').value.trim();const user=$('rdp-user').value.trim();if(!host||!user)throw new UIError(t('Enter the RDP host and user to save.'));const id=$('device-list').value;const existing=(state.devices||[]).find(d=>d.id===id);const same=existing&&existing.host===host;const saved=await call('SaveDevice',{id,name:$('device-name').value.trim(),host,port:(same&&existing.port)||Number($('port').value)||22,serverPort:(same&&existing.serverPort)||Number($('serverPort').value)||8081,user,password:$('rdp-password').value,rdpPort:Number($('rdp-port').value)||3389,fingerprint:(same&&existing.fingerprint)||''});await refreshDevices();$('device-list').value=saved.id||'';put($('device-status'),t('Device saved.'));});
on('device-delete',t('Delete'),async()=>{const id=$('device-list').value;if(!id)throw new UIError(t('Select a saved device first.'));if(!confirm(t('Delete this saved device?')))return;await call('DeleteDevice',id);await refreshDevices();put($('device-status'),t('Device deleted.'));});
async function rdpTab(){await refreshDevices();await rdpInfo();}
function rdpStop(silent){
  if(state.rdpTimer){clearInterval(state.rdpTimer);state.rdpTimer=null;}
  if(state.rdpAuto){
    state.rdpAuto=false;
    const btn=$('rdp-auto');
    if(btn){const s=btn.querySelector('span');if(s)s.textContent=t('Auto refresh');else btn.textContent=t('Auto refresh');}
    if(!silent)notice(t('Auto refresh stopped'));
  }
}
async function rdpCapture(){
  requireConnection('CaptureScreen');
  put($('rdp-shot-status'),t('Capturing screen…'));
  try{
    const b64=await call('CaptureScreen');
    const img=$('rdp-screen');
    img.src='data:image/png;base64,'+b64;
    img.style.display='block';
    $('rdp-placeholder').style.display='none';
    put($('rdp-shot-status'),joinText(t('Screen captured'),' · ',new Date().toLocaleTimeString()));
  }catch(e){
    put($('rdp-shot-status'),joinText(t('Screen capture failed'),': ',normalize(e)));
    throw e;
  }
}
on('rdp-capture',t('Capture screen'),rdpCapture);
on('rdp-auto',t('Auto refresh'),async()=>{
  state.rdpAuto=!state.rdpAuto;
  if(state.rdpAuto){
    $('rdp-auto').querySelector('span').textContent=t('Stop auto refresh');
    await rdpCapture();
    state.rdpTimer=setInterval(()=>{
      if(state.connected&&!state.busy){
        rdpCapture().catch(()=>{});
      }
    },3000);
    notice(t('Auto refresh started'));
  }else{
    rdpStop();
  }
});
async function rdpInfo(){
  if(!state.connected)return;
  try{
    const info=await call('GetScreenInfo');
    if(info&&info.dimensions){
      put($('rdp-info'),t('Screen dimensions: {0}',info.dimensions));
    }
  }catch(e){
    // Screen info is optional, ignore errors
  }
}
/* ---- Services ---- */
async function services(){
  if(state.svcInFlight)return;
  state.svcInFlight=true;
  try{
    const list=await request('/api/v1/services');
    if(state.tab!=='services')return;
    const body=$('service-list');
    body.replaceChildren();
    for(const s of list||[]){
      const r=document.createElement('tr');
      cell(r,s.name);
      const st=document.createElement('td');
      const wrap=document.createElement('span');
      wrap.className='svc-state '+String(s.active||'');
      const dot=document.createElement('span');dot.className='dot';
      wrap.append(dot,document.createTextNode(String(t(s.active||'')||s.active||'')+(s.sub?' · '+s.sub:'')));
      st.append(wrap);r.append(st);
      cell(r,s.description||'—');
      const td=cell(r,'');
      const b=document.createElement('button');
      b.type='button';b.className='row-menu-btn';b.setAttribute('aria-label',String(t('Actions')));
      b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="5" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="12" cy="19" r="1"/></svg>';
      b.onclick=e=>{e.stopPropagation();showMenu(b,[
        {label:t('Start'),run:()=>serviceAction(s,'start')},
        {label:t('Restart'),run:()=>serviceAction(s,'restart')},
        {label:t('Stop'),danger:true,run:()=>serviceAction(s,'stop')},
        {label:t('Logs'),run:()=>openLogs(t('Logs for {0}',s.name),async()=>{
          const raw=await call('Query','/api/v1/services/logs?unit='+encodeURIComponent(s.name)+'&lines=300');
          const data=typeof raw==='string'?JSON.parse(raw):raw;
          return data.logs||'';
        })},
      ]);};
      td.append(b);r.append(td);
      body.append(r);
    }
    if(!list?.length)empty('service-list',4,t('No services returned.'));
  }catch(e){
    const body=$('service-list');
    if(body)empty('service-list',4,/systemd|not available|503/i.test(normalize(e))?t('systemd is not available on this server.'):normalize(e));
    throw e;
  }finally{state.svcInFlight=false;}
}
function serviceAction(s,verb){
  return action(t('Services'),async()=>{
    if(verb!=='start'&&!confirm(t('{0} {1}? Running work may be interrupted.',t(verb),s.name)))return;
    await request('/api/v1/services/control',JSON.stringify({unit:s.name,action:verb}));
    await services();
  });
}
on('refresh-services',t('Services'),services);

/* ---- Logs dialog ---- */
async function refreshLogs(){
  const loader=state.logsTarget;
  if(!loader)return;
  try{const text=await loader();put($('logs-output'),text||t('No logs.'));}
  catch(e){put($('logs-output'),joinText(t('Logs unavailable'),': ',normalize(e)));}
}
function openLogs(title,loader){
  const dlg=$('logs-dialog');
  if(!dlg)return;
  state.logsTarget=loader;
  put($('logs-title'),title);
  put($('logs-output'),t('Waiting for samples…'));
  if(dlg.showModal&&!dlg.open)dlg.showModal();
  refreshLogs();
}
(function initLogsDialog(){
  const refresh=$('logs-refresh');if(refresh)refresh.addEventListener('click',refreshLogs);
  const close=$('logs-close');if(close)close.addEventListener('click',()=>{const d=$('logs-dialog');if(d&&d.open)d.close();});
  const dlg=$('logs-dialog');
  if(dlg)dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close();});
})();

/* ---- Theme / density ---- */
const themeKey='homecloud.theme',densityKey='homecloud.density';
function applyTheme(v,persist=true){
  const light=v==='light';
  document.body.classList.toggle('light',light);
  const d=$('theme-dark'),l=$('theme-light');
  if(d)d.setAttribute('aria-pressed',String(!light));
  if(l)l.setAttribute('aria-pressed',String(light));
  if(persist)try{localStorage.setItem(themeKey,v);}catch{}
}
function applyDensity(v,persist=true){
  const compact=v==='compact';
  document.body.classList.toggle('compact',compact);
  const c=$('density-comfort'),k=$('density-compact');
  if(c)c.setAttribute('aria-pressed',String(!compact));
  if(k)k.setAttribute('aria-pressed',String(compact));
  if(persist)try{localStorage.setItem(densityKey,v);}catch{}
}
function toggleTheme(){applyTheme(document.body.classList.contains('light')?'dark':'light');}
function toggleDensity(){applyDensity(document.body.classList.contains('compact')?'comfort':'compact');}

/* ---- Command palette ---- */
const paletteState={items:[],filtered:[],index:0};
const tabOrder=['ssh','dashboard','containers','images','services','files','rdp','terminal'];
function paletteCommands(){
  return [
    {label:t('Dashboard'),hint:'Alt+2',run:()=>selectTab('dashboard')},
    {label:t('Containers'),hint:'Alt+3',run:()=>selectTab('containers')},
    {label:t('Images'),hint:'Alt+4',run:()=>selectTab('images')},
    {label:t('Services'),hint:'Alt+5',run:()=>selectTab('services')},
    {label:t('Files'),hint:'Alt+6',run:()=>selectTab('files')},
    {label:t('Terminal'),hint:'Alt+8',run:()=>selectTab('terminal')},
    {label:t('Connections & Keys'),hint:'Alt+1',run:()=>selectTab('ssh')},
    {label:t('Refresh'),hint:'Ctrl+R',run:refreshCurrent},
    {label:t('Toggle theme'),run:toggleTheme},
    {label:t('Compact mode'),run:toggleDensity},
    {label:t('Open settings'),run:()=>selectTab('settings')},
    {label:t('Diagnostics'),run:()=>openDiagnostics(true)},
    {label:t('Disconnect'),run:()=>action(t('Disconnect'),async()=>{await call('Disconnect');rdpStop(true);applyStatus({});})},
  ];
}
function refreshCurrent(){
  const map={dashboard,containers,services,files,images:loadImages};
  const fn=map[state.tab];
  if(fn)return action(t('Refresh'),fn);
}
function openPalette(){
  const el=$('palette');if(!el)return;
  paletteState.items=paletteCommands();
  $('palette-input').value='';
  renderPalette('');
  el.hidden=false;
  $('palette-input').focus();
}
function closePalette(){const el=$('palette');if(el)el.hidden=true;}
function renderPalette(query){
  const q=query.trim().toLowerCase();
  paletteState.filtered=paletteState.items.filter(c=>!q||String(c.label).toLowerCase().includes(q));
  paletteState.index=0;
  const list=$('palette-list');list.replaceChildren();
  if(!paletteState.filtered.length){
    const li=document.createElement('li');li.setAttribute('aria-disabled','true');put(li,t('No matching commands.'));list.append(li);return;
  }
  paletteState.filtered.forEach((c,i)=>{
    const li=document.createElement('li');
    li.setAttribute('role','option');li.setAttribute('aria-selected',String(i===0));
    put(li,c.label);
    if(c.hint){const k=document.createElement('span');k.className='kbd';k.textContent=c.hint;li.append(k);}
    li.onclick=()=>runPalette(i);
    list.append(li);
  });
}
function movePalette(delta){
  const n=paletteState.filtered.length;if(!n)return;
  paletteState.index=(paletteState.index+delta+n)%n;
  const items=$('palette-list').children;
  for(let i=0;i<items.length;i++)items[i].setAttribute('aria-selected',String(i===paletteState.index));
}
function runPalette(i){
  const c=paletteState.filtered[i];if(!c)return;
  closePalette();
  Promise.resolve(c.run()).catch(e=>report(e,t('Command palette')));
}
(function initPalette(){
  const input=$('palette-input');
  if(input)input.addEventListener('input',e=>renderPalette(e.target.value));
  const el=$('palette');
  if(el)el.addEventListener('click',e=>{if(e.target===el)closePalette();});
  document.addEventListener('keydown',e=>{
    if((e.ctrlKey||e.metaKey)&&(e.key==='k'||e.key==='K')){e.preventDefault();openPalette();return;}
    const box=$('palette');
    if(box&&!box.hidden){
      if(e.key==='Escape'){e.preventDefault();closePalette();}
      else if(e.key==='ArrowDown'){e.preventDefault();movePalette(1);}
      else if(e.key==='ArrowUp'){e.preventDefault();movePalette(-1);}
      else if(e.key==='Enter'){e.preventDefault();runPalette(paletteState.index);}
      return;
    }
    if(e.altKey&&/^[1-8]$/.test(e.key)){e.preventDefault();selectTab(tabOrder[Number(e.key)-1]);return;}
    if((e.ctrlKey||e.metaKey)&&(e.key==='r'||e.key==='R')&&state.tab!=='terminal'){e.preventDefault();refreshCurrent();}
  });
})();

let term, termFit, termReady = false;
function terminalCtor(){return typeof window.Terminal==='function'?window.Terminal:(typeof Terminal==='function'?Terminal:null);}
function terminalFit(){return window.FitAddon&&typeof window.FitAddon.FitAddon==='function'?window.FitAddon.FitAddon:(typeof FitAddon!=='undefined'&&FitAddon&&typeof FitAddon.FitAddon==='function'?FitAddon.FitAddon:null);}
function ensureTerminal(){
  if(termReady)return true;
  const Ctor=terminalCtor();
  const Fit=terminalFit();
  if(!Ctor||!Fit)return false;
  term=new Ctor({cursorBlink:true,scrollback:5000,fontFamily:'Consolas, "Cascadia Mono", ui-monospace, monospace',fontSize:14,theme:{background:'#0B0B0D',foreground:'#E4E4E7',cursor:'#10B981',selectionBackground:'#27272A'}});
  termFit=new Fit();
  term.loadAddon(termFit);
  term.open($('terminal-output'));
  term.onData(data=>{if(!state.terminalOpen)return;call('TerminalInput',data).catch(e=>report(e,t('Terminal input')));});
  term.attachCustomKeyEventHandler(event=>{
    if(event.type!=='keydown'||event.key!=='Enter'||event.ctrlKey||event.altKey||event.metaKey||event.shiftKey)return true;
    const line=(term.buffer?.active?.getLine(term.buffer.active.cursorY+term.buffer.active.baseY)?.translateToString(true)||'').trim();
    if(/\b(rm|rmdir|mkfs|dd|shutdown|reboot|halt|poweroff)\b/.test(line)&&!confirm(t('This command may destroy data or interrupt services. Execute it?')))return false;
    return true;
  });
  termReady=true;
  return true;
}
function terminalOutput(data){const text=String(data??'');terminalTail=(terminalTail+text).slice(-150000);if(!ensureTerminal())return;term.write(text);}
async function resizeTerminal(){if(!state.terminalOpen||!ensureTerminal()||!bridge()?.ResizeTerminal)return;termFit.fit();const cols=Math.max(2,Math.min(500,term.cols)),rows=Math.max(2,Math.min(200,term.rows));await call('ResizeTerminal',cols,rows);}
on('terminal-open',t('Open terminal'),async()=>{requireConnection('OpenTerminal');if(!window.runtime?.EventsOn){queue(t('terminal events'));throw new UIError(t('Live terminal output is unavailable in this build.'));}if(!ensureTerminal())throw new UIError(t('Terminal emulator failed to load.'));term.reset();await call('OpenTerminal');state.terminalOpen=true;notice(t('[SSH session opened]'));await resizeTerminal();term.focus();update();});
on('terminal-close',t('Close terminal'),async()=>{await call('CloseTerminal');state.terminalOpen=false;update();});
on('clear-errors',t('Clear errors'),()=>{state.errors=[];put($('errors'),t('No errors.'));put($('error-count'),'0');const entry=$('open-diagnostics');if(entry)entry.classList.remove('has-errors');});on('clear-queue',t('Clear reminders'),()=>{state.queue=[];$('queue').replaceChildren();});
function openDiagnostics(open){const dlg=$('diagnostics');if(!dlg)return;if(open){if(dlg.showModal&&!dlg.open)dlg.showModal();}else if(dlg.close&&dlg.open)dlg.close();}
function initDiagnostics(){const btn=$('open-diagnostics');if(btn)btn.addEventListener('click',()=>openDiagnostics(true));const close=$('close-diagnostics');if(close)close.addEventListener('click',()=>openDiagnostics(false));const dlg=$('diagnostics');if(dlg)dlg.addEventListener('click',e=>{if(e.target===dlg)openDiagnostics(false);});}
function initShell(){
  const picker=$('server-select');if(picker)picker.addEventListener('click',()=>{selectTab('ssh');const field=$('host');if(field)field.focus();});
  const nav=$('tab-ssh');if(nav)nav.addEventListener('click',()=>selectTab('ssh'));
  for(const pair of [['lang-en','en'],['lang-ru','ru']]){const b=$(pair[0]);if(b)b.addEventListener('click',()=>setLanguage(pair[1]));}
  const td=$('theme-dark'),tl=$('theme-light');if(td)td.addEventListener('click',()=>applyTheme('dark'));if(tl)tl.addEventListener('click',()=>applyTheme('light'));
  const dc=$('density-comfort'),dk=$('density-compact');if(dc)dc.addEventListener('click',()=>applyDensity('comfort'));if(dk)dk.addEventListener('click',()=>applyDensity('compact'));
  let savedTheme='dark',savedDensity='comfort';
  try{savedTheme=localStorage.getItem(themeKey)||'dark';savedDensity=localStorage.getItem(densityKey)||'comfort';}catch{}
  applyTheme(savedTheme,false);applyDensity(savedDensity,false);
  const range=$('hist-range');
  if(range)range.addEventListener('click',e=>{
    const b=e.target.closest('button[data-range]');if(!b)return;
    state.histRange=b.dataset.range;
    for(const x of range.querySelectorAll('button'))x.setAttribute('aria-pressed',String(x===b));
    action(t('History'),()=>loadHistory(false));
  });
}
const tabs=[...document.querySelectorAll('[data-tab]')];
function selectTab(name){state.tab=name;for(const button of tabs){const selected=button.dataset.tab===name;button.setAttribute('aria-selected',String(selected));button.tabIndex=selected?0:-1;}for(const panel of ['ssh','dashboard','containers','images','services','files','rdp','terminal','settings']){const el=$(panel);if(el)el.hidden=panel!==name;}const utility=$('tab-ssh');if(utility)utility.setAttribute('aria-current',name==='ssh'?'page':'false');if(name!=='rdp')rdpStop(true);if(name==='rdp'){action(t('Remote Desktop'),rdpTab);return;}if(state.connected){const load={dashboard,containers,images:loadImages,services,files,terminal:resizeTerminal}[name];if(load)action(t({dashboard:'Dashboard',containers:'Containers',images:'Images',services:'Services',files:'Files',terminal:'Terminal'}[name]),load);}}
for(const button of tabs){button.onclick=()=>selectTab(button.dataset.tab);button.addEventListener('keydown',e=>{let i=tabs.indexOf(button);if(e.key==='ArrowRight')i=(i+1)%tabs.length;else if(e.key==='ArrowLeft')i=(i+tabs.length-1)%tabs.length;else if(e.key==='Home')i=0;else if(e.key==='End')i=tabs.length-1;else return;e.preventDefault();selectTab(tabs[i].dataset.tab);tabs[i].focus();});}
let resizeTimer;window.addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(()=>action(t('Terminal resize'),resizeTerminal),200);});
window.addEventListener('unhandledrejection',e=>{e.preventDefault();report(e.reason,t('Unexpected failure'));});
let unsubscribers=[];
async function restoreDevice(){await refreshDevices();const id=(state.devices||[])[0]?.id;if(!id)return;applyDevice(await call('GetDevice',id));if($('device-list'))$('device-list').value=id;notice(t('Saved device restored.'));}
async function init(){initShell();initDiagnostics();selectTab('ssh');update();if(!bridge()){put($('runtime-state'),t('Static preview · native bridge unavailable'));return;}put($('runtime-state'),t('Native desktop bridge'));startDashboardLive();if(window.runtime?.EventsOn){unsubscribers.push(window.runtime.EventsOn('terminal:output',terminalOutput),window.runtime.EventsOn('terminal:closed',message=>{state.terminalOpen=false;notice(joinText(t('[Session closed]'),' ',redact(message||'')));update();}),window.runtime.EventsOn('connection:closed',message=>{state.connected=false;state.terminalOpen=false;applyStatus({});report(message,t('Connection closed'));}));}await action(t('Connection status'),status);await action(t('Saved devices'),restoreDevice);}
window.addEventListener('beforeunload',()=>{$('password').value='';for(const off of unsubscribers)if(typeof off==='function')off();});
initLanguage();
init();
