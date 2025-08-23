@echo off
echo ========================================
echo    Удаление Калькулятора ставок
echo ========================================
echo.

REM Проверяем права администратора
net session >nul 2>&1
if %errorLevel% == 0 (
    echo Права администратора получены.
) else (
    echo Требуются права администратора для удаления.
    echo Пожалуйста, запустите этот файл от имени администратора.
    pause
    exit /b 1
)

echo.
echo Удаляем приложение...

REM Удаляем папку приложения
set "INSTALL_DIR=%ProgramFiles%\RateCalculator"
if exist "%INSTALL_DIR%" (
    echo Удаляем файлы приложения...
    rmdir /s /q "%INSTALL_DIR%"
    echo Файлы приложения удалены.
) else (
    echo Приложение не найдено в %INSTALL_DIR%
)

REM Удаляем ярлыки
echo Удаляем ярлыки...

REM Удаляем ярлык с рабочего стола
set "DESKTOP=%USERPROFILE%\Desktop"
if exist "%DESKTOP%\Калькулятор ставок.bat" (
    del "%DESKTOP%\Калькулятор ставок.bat"
    echo Ярлык с рабочего стола удален.
)

REM Удаляем ярлык из меню Пуск
set "START_MENU=%APPDATA%\Microsoft\Windows\Start Menu\Programs"
if exist "%START_MENU%\Калькулятор ставок.bat" (
    del "%START_MENU%\Калькулятор ставок.bat"
    echo Ярлык из меню Пуск удален.
)

echo.
echo ========================================
echo    Удаление завершено успешно!
echo ========================================
echo.
echo Приложение полностью удалено с компьютера.
echo.
pause
