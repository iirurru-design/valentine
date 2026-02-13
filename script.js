// Массив с текстом для кнопки "Нет"
const noButtonTexts = [
    "Ты уверена??",
    "Пожалуйста пожалуйста.",
    "Подумай хорошенько!",
    "Ты точно не хочешь?",
    "Может быть, все-таки да?"
];

let textIndex = 0;
const noButton = document.getElementById('noBtn');
const yesButton = document.getElementById('yesBtn');

// Функция для получения случайной позиции
function getRandomPosition() {
    const maxX = window.innerWidth - noButton.offsetWidth - 20;
    const maxY = window.innerHeight - noButton.offsetHeight - 20;
    
    // Ограничиваем, чтобы кнопка не уходила слишком далеко
    const x = Math.max(20, Math.min(maxX, Math.random() * maxX));
    const y = Math.max(20, Math.min(maxY, Math.random() * maxY));
    
    return { x, y };
}

// Обработчик для кнопки "Нет"
noButton.addEventListener('click', function(e) {
    e.preventDefault();
    
    // Меняем текст кнопки
    textIndex = (textIndex + 1) % noButtonTexts.length;
    noButton.textContent = noButtonTexts[textIndex];
    
    // Убегаем в случайное место
    const { x, y } = getRandomPosition();
    
    // Добавляем позиционирование
    noButton.style.position = 'fixed';
    noButton.style.left = x + 'px';
    noButton.style.top = y + 'px';
    noButton.style.transform = 'none';
    
    // Небольшая анимация при перемещении
    noButton.style.transition = 'all 0.3s ease';
    
    // Убеждаемся, что кнопка не исчезает за границами экрана
    setTimeout(() => {
        noButton.style.transition = 'all 0.2s ease';
    }, 300);
});

// Обработчик для кнопки "Да"
yesButton.addEventListener('click', function() {
    window.location.href = 'yes_page.html';
});

// Сбрасываем позицию кнопки при изменении размера окна
window.addEventListener('resize', function() {
    if (noButton.style.position === 'fixed') {
        const { x, y } = getRandomPosition();
        noButton.style.left = x + 'px';
        noButton.style.top = y + 'px';
    }
});

// Добавляем эффект при наведении на кнопку "Нет" (она может немного дёргаться)
noButton.addEventListener('mouseover', function() {
    if (Math.random() > 0.5) { // 50% шанс небольшого движения при наведении
        this.style.transform = `translate(${Math.random() * 10 - 5}px, ${Math.random() * 10 - 5}px)`;
    }
});

noButton.addEventListener('mouseout', function() {
    this.style.transform = 'translate(0, 0)';
});