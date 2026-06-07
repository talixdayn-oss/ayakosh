document.addEventListener('DOMContentLoaded', () => {
    const intro = document.getElementById('intro');
    const startBtn = document.getElementById('start-btn');
    const mainContent = document.getElementById('main-content');
    const music = document.getElementById('bg-music');

    // 1. Логика для стартового экрана и включения музыки
    if (startBtn && intro && mainContent && music) {
        startBtn.addEventListener('click', () => {
            // Запуск аудио
            music.play().catch(err => console.log("Музыканы қосу қатесі:", err));
            
            // Плавное исчезновение заставки
            intro.style.opacity = '0';
            intro.style.visibility = 'hidden';
            
            // Отображение основного сайта
            mainContent.classList.remove('hidden');
            
            // Запуск слайд-шоу фотографий
            startSlideshow();
            
            // Проверка элементов в зоне видимости
            checkElementsVisibility();
        });
    }

    // 2. Логика автоматического слайд-шоу (эффект исчезновения/появления)
    function startSlideshow() {
        const slides = document.querySelectorAll('.slide');
        let currentSlide = 0;
        const slideInterval = 3000; // Фотография меняется каждые 3 секунды

        setInterval(() => {
            // Скрываем текущую фотографию
            slides[currentSlide].classList.remove('active');
            
            // Переходим к следующей
            currentSlide = (currentSlide + 1) % slides.length;
            
            // Показываем следующую фотографию
            slides[currentSlide].classList.add('active');
        }, slideInterval);
    }

    // 3. Логика плавной анимации элементов при скролле страницы
    const scrollElements = document.querySelectorAll('.animate-on-scroll');

    const checkElementsVisibility = () => {
        scrollElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            const elementTop = rect.top;
            const windowHeight = window.innerHeight;

            if (elementTop < windowHeight * 0.9) {
                el.classList.add('appear');
            }
        });
    };

    window.addEventListener('scroll', checkElementsVisibility);
});