# 🚀 Руководство по развертыванию

## 📋 Предварительные требования

### Для разработки:
- [Node.js](https://nodejs.org/) версии 16 или выше
- npm или yarn
- Git

### Для сборки:
- **Windows**: Требуется только Node.js
- **macOS**: Требуется Xcode Command Line Tools
- **Linux**: Требуются дополнительные зависимости (см. ниже)

## 🔧 Установка зависимостей для Linux

```bash
# Ubuntu/Debian
sudo apt-get install --no-install-recommends -y \
    libgtk-3-dev \
    libwebkit2gtk-4.0-dev \
    libappindicator3-dev \
    librsvg2-dev \
    patchelf

# CentOS/RHEL/Fedora
sudo yum install -y \
    gtk3-devel \
    webkitgtk3-devel \
    libappindicator-gtk3-devel \
    librsvg2-devel

# Arch Linux
sudo pacman -S \
    gtk3 \
    webkit2gtk \
    libappindicator-gtk3 \
    librsvg
```

## 🏗️ Процесс сборки

### 1. Клонирование и установка
```bash
git clone <your-repo-url>
cd rate-calculator-app
npm install
```

### 2. Тестирование в режиме разработки
```bash
npm start
```

### 3. Сборка приложения

#### Автоматическая сборка (рекомендуется)
```bash
# Сборка для Windows
npm run build-script

# Сборка для macOS
npm run build-script mac

# Сборка для Linux
npm run build-script linux

# Сборка для всех платформ
npm run build-script all
```

#### Ручная сборка
```bash
# Windows
npm run build-win

# macOS
npm run build-mac

# Linux
npm run build-linux

# Все платформы
npm run build
```

## 📦 Результаты сборки

После успешной сборки в папке `dist/` появятся файлы:

### Windows
- `Калькулятор ставок Setup.exe` - установщик
- `win-unpacked/` - распакованная версия

### macOS
- `Калькулятор ставок.dmg` - образ диска
- `mac/` - папка с приложением

### Linux
- `Калькулятор ставок.AppImage` - переносимый файл
- `linux-unpacked/` - распакованная версия

## 🎯 Распространение

### Windows
1. **Установщик (.exe)**: Отправьте пользователям файл `Калькулятор ставок Setup.exe`
2. **Портативная версия**: Упакуйте папку `win-unpacked/` в ZIP-архив

### macOS
1. **DMG образ**: Отправьте файл `Калькулятор ставок.dmg`
2. **Прямая установка**: Пользователи могут перетащить приложение в папку Applications

### Linux
1. **AppImage**: Отправьте файл `Калькулятор ставок.AppImage`
2. **Пакет**: Создайте .deb или .rpm пакет для дистрибутивов

## 🔒 Подписание приложений

### Windows
```bash
# Создание сертификата
makecert -r -pe -n "CN=Your Company" -ss CA -a sha256 -cy end -sky signature -sv CA.pvk CA.cer

# Подписание приложения
signtool sign /f CA.pfx /p password "dist/Калькулятор ставок Setup.exe"
```

### macOS
```bash
# Подписание с Apple Developer ID
codesign --deep --force --verify --verbose --sign "Developer ID Application: Your Name" "dist/mac/Калькулятор ставок.app"
```

## 📱 Создание ярлыков

### Windows
- Установщик автоматически создает ярлыки на рабочем столе и в меню "Пуск"
- Для портативной версии создайте ярлык вручную

### macOS
- Приложение автоматически добавляется в Launchpad
- Создайте ярлык на Dock перетаскиванием

### Linux
- Создайте .desktop файл для интеграции с меню приложений

## 🧪 Тестирование

### Перед распространением:
1. ✅ Приложение запускается без ошибок
2. ✅ Все функции работают корректно
3. ✅ Данные сохраняются и загружаются
4. ✅ Экспорт работает правильно
5. ✅ Интерфейс отображается корректно

### Тестирование на разных платформах:
- **Windows**: Windows 10/11 (x64)
- **macOS**: macOS 10.15+ (Intel/Apple Silicon)
- **Linux**: Ubuntu 18.04+, CentOS 7+, Fedora 30+

## 🚨 Устранение проблем

### Ошибка "electron-builder not found"
```bash
npm install --save-dev electron-builder
```

### Ошибка при сборке для macOS на Windows
- Сборка для macOS возможна только на macOS
- Используйте CI/CD или виртуальную машину

### Ошибка при сборке для Linux
```bash
# Установите зависимости
sudo apt-get install --no-install-recommends -y \
    libgtk-3-dev \
    libwebkit2gtk-4.0-dev \
    libappindicator3-dev \
    librsvg2-dev \
    patchelf
```

### Большой размер приложения
- Используйте `npm run pack` для создания распакованной версии
- Настройте `files` в package.json для исключения ненужных файлов

## 📊 Мониторинг и обновления

### Автоматические обновления
Для реализации автоматических обновлений используйте:
- [electron-updater](https://github.com/electron-userland/electron-updater)
- [electron-simple-updater](https://github.com/megahertz/electron-simple-updater)

### Версионирование
```bash
# Обновление версии
npm version patch  # 1.0.0 → 1.0.1
npm version minor  # 1.0.0 → 1.1.0
npm version major  # 1.0.0 → 2.0.0
```

## 🌐 CI/CD интеграция

### GitHub Actions
```yaml
name: Build and Release
on:
  push:
    tags:
      - 'v*'

jobs:
  build:
    runs-on: ${{ matrix.os }}
    strategy:
      matrix:
        os: [windows-latest, macos-latest, ubuntu-latest]
    
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '16'
      
      - run: npm ci
      - run: npm run build-${{ matrix.os }}
      
      - uses: actions/upload-artifact@v2
        with:
          name: ${{ matrix.os }}-build
          path: dist/
```

## 📞 Поддержка

При возникновении проблем:
1. Проверьте логи сборки
2. Убедитесь, что все зависимости установлены
3. Проверьте совместимость версий
4. Создайте issue в репозитории

---

**Удачи с развертыванием! 🎉**
