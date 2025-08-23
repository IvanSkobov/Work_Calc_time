@echo off
echo ========================================
echo    Установщик Калькулятора ставок
echo ========================================
echo.

REM Проверяем права администратора
net session >nul 2>&1
if %errorLevel% == 0 (
    echo Права администратора получены.
) else (
    echo Требуются права администратора для установки.
    echo Пожалуйста, запустите этот файл от имени администратора.
    pause
    exit /b 1
)

echo.
echo Устанавливаем приложение...

REM Создаем папку для приложения
set "INSTALL_DIR=%ProgramFiles%\RateCalculator"
if not exist "%INSTALL_DIR%" mkdir "%INSTALL_DIR%"

REM Копируем файлы приложения
echo Копируем файлы...
xcopy "dist\rate-calculator-app-win32-x64\*" "%INSTALL_DIR%\" /E /I /Y

REM Создаем ярлык на рабочем столе
echo Создаем ярлык на рабочем столе...
set "DESKTOP=%USERPROFILE%\Desktop"
if exist "%DESKTOP%" (
    echo @echo off > "%DESKTOP%\Калькулятор ставок.bat"
    echo start "" "%INSTALL_DIR%\rate-calculator-app.exe" >> "%DESKTOP%\Калькулятор ставок.bat"
)

REM Создаем ярлык в меню Пуск
echo Создаем ярлык в меню Пуск...
set "START_MENU=%APPDATA%\Microsoft\Windows\Start Menu\Programs"
if not exist "%START_MENU%" mkdir "%START_MENU%"
if exist "%START_MENU%" (
    echo @echo off > "%START_MENU%\Калькулятор ставок.bat"
    echo start "" "%INSTALL_DIR%\rate-calculator-app.exe" >> "%START_MENU%\Калькулятор ставок.bat"
)

echo.
echo ========================================
echo    Установка завершена успешно!
echo ========================================
echo.
echo Приложение установлено в: %INSTALL_DIR%
echo.
echo Ярлыки созданы:
echo - На рабочем столе
echo - В меню Пуск
echo.
echo Теперь вы можете запустить приложение!
echo.
pause
