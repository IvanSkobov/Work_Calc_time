#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 Начинаем сборку приложения...\n');

// Check if package.json exists
if (!fs.existsSync('package.json')) {
    console.error('❌ package.json не найден! Убедитесь, что вы находитесь в корневой папке проекта.');
    process.exit(1);
}

// Check if main.js exists
if (!fs.existsSync('main.js')) {
    console.error('❌ main.js не найден! Убедитесь, что все файлы Electron созданы.');
    process.exit(1);
}

// Function to run command and handle errors
function runCommand(command, description) {
    try {
        console.log(`📦 ${description}...`);
        execSync(command, { stdio: 'inherit' });
        console.log(`✅ ${description} завершено успешно!\n`);
    } catch (error) {
        console.error(`❌ Ошибка при ${description.toLowerCase()}:`, error.message);
        process.exit(1);
    }
}

// Function to check if dependencies are installed
function checkDependencies() {
    if (!fs.existsSync('node_modules')) {
        console.log('📥 Устанавливаем зависимости...');
        runCommand('npm install', 'Установка зависимостей');
    } else {
        console.log('✅ Зависимости уже установлены\n');
    }
}

// Main build process
async function build() {
    try {
        // Check dependencies
        checkDependencies();
        
        // Get platform from command line arguments
        const platform = process.argv[2] || 'win';
        
        console.log(`🎯 Сборка для платформы: ${platform.toUpperCase()}\n`);
        
        switch (platform.toLowerCase()) {
            case 'win':
            case 'windows':
                runCommand('npm run build-win', 'Сборка для Windows');
                break;
                
            case 'mac':
            case 'macos':
                runCommand('npm run build -- --mac', 'Сборка для macOS');
                break;
                
            case 'linux':
                runCommand('npm run build -- --linux', 'Сборка для Linux');
                break;
                
            case 'all':
                runCommand('npm run build', 'Сборка для всех платформ');
                break;
                
            default:
                console.log('⚠️  Неизвестная платформа. Используем Windows по умолчанию.');
                runCommand('npm run build-win', 'Сборка для Windows');
        }
        
        // Check if build was successful
        if (fs.existsSync('dist')) {
            const distContents = fs.readdirSync('dist');
            console.log('\n📁 Содержимое папки dist/:');
            distContents.forEach(file => {
                const stats = fs.statSync(path.join('dist', file));
                const size = (stats.size / 1024 / 1024).toFixed(2);
                console.log(`   📄 ${file} (${size} MB)`);
            });
            
            console.log('\n🎉 Сборка завершена успешно!');
            console.log('📂 Установочные файлы находятся в папке dist/');
            
            if (platform === 'win' || platform === 'windows') {
                console.log('\n💡 Для установки на Windows:');
                console.log('   1. Найдите файл .exe в папке dist/');
                console.log('   2. Запустите его от имени администратора');
                console.log('   3. Следуйте инструкциям установщика');
            }
        } else {
            console.error('❌ Папка dist/ не создана. Сборка не удалась.');
            process.exit(1);
        }
        
    } catch (error) {
        console.error('❌ Критическая ошибка при сборке:', error.message);
        process.exit(1);
    }
}

// Show help if requested
if (process.argv.includes('--help') || process.argv.includes('-h')) {
    console.log(`
🧮 Скрипт сборки Калькулятора ставок

Использование:
    node build.js [платформа]

Платформы:
    win, windows    - Сборка для Windows (по умолчанию)
    mac, macos      - Сборка для macOS
    linux           - Сборка для Linux
    all             - Сборка для всех платформ

Примеры:
    node build.js           # Сборка для Windows
    node build.js mac       # Сборка для macOS
    node build.js all       # Сборка для всех платформ

Флаги:
    --help, -h     - Показать эту справку
`);
    process.exit(0);
}

// Run build
build();
