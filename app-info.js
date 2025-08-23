// App information
const appInfo = {
    name: 'Калькулятор ставок',
    version: '1.0.0',
    description: 'Приложение для расчета заработной платы с учетом различных типов ставок и вычетов',
    author: 'Разработчик',
    year: '2024',
    features: [
        'Календарный интерфейс для учета рабочих дней',
        '4 типа ставок с возможностью настройки',
        'Надбавки: 10% или 20% от стандартной ставки',
        'Гибкая система вычетов (ИПН, ОПВ, алименты, ВОСМС)',
        'Экспорт данных в CSV',
        'Автоматическое сохранение настроек'
    ],
    technologies: [
        'Electron',
        'HTML5',
        'CSS3', 
        'JavaScript (ES6+)',
        'LocalStorage'
    ]
};

// Function to show about dialog
function showAboutDialog() {
    const aboutHtml = `
        <div class="about-dialog">
            <div class="about-header">
                <h2>${appInfo.name}</h2>
                <p class="version">Версия ${appInfo.version}</p>
            </div>
            <div class="about-content">
                <p>${appInfo.description}</p>
                
                <h3>Возможности:</h3>
                <ul>
                    ${appInfo.features.map(feature => `<li>${feature}</li>`).join('')}
                </ul>
                
                <h3>Технологии:</h3>
                <p>${appInfo.technologies.join(', ')}</p>
                
                <div class="about-footer">
                    <p>&copy; ${appInfo.year} ${appInfo.author}</p>
                    <p>Лицензия: MIT</p>
                </div>
            </div>
        </div>
    `;
    
    // Create modal for about dialog
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.style.display = 'flex';
    
    const modalContent = document.createElement('div');
    modalContent.className = 'modal-content about-modal';
    modalContent.innerHTML = aboutHtml;
    
    // Add close button
    const closeBtn = document.createElement('span');
    closeBtn.className = 'close';
    closeBtn.innerHTML = '&times;';
    closeBtn.onclick = () => modal.remove();
    
    modalContent.appendChild(closeBtn);
    modal.appendChild(modalContent);
    
    // Close on outside click
    modal.onclick = (e) => {
        if (e.target === modal) modal.remove();
    };
    
    document.body.appendChild(modal);
}

// Export for use in main process
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { appInfo, showAboutDialog };
} else {
    // Make available globally for browser
    window.appInfo = appInfo;
    window.showAboutDialog = showAboutDialog;
}
