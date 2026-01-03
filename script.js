// Данные слайдов
const slides = [
    {
        projectName: "ROSTOV-ON-DON, ADMIRAL",
        city: "Rostov-on-Don<br>LCD admiral",
        area: "81 m2",
        time: "3.5 months",
        cost: "Upon request",
        image: "picture1.jpg"
    },
    {
        projectName: "SOCHI THIEVES",
        city: "Sochi<br>Thieves",
        area: "105 m2",
        time: "4 months",
        cost: "Upon request",
        image: "picture2.jpg"
    },
    {
        projectName: "ROSTOV-ON-DON PATRIOTIC",
        city: "Rostov-on-Don<br>Patriotic",
        area: "93 m2",
        time: "3 months",
        cost: "Upon request",
        image: "picture3.jpg"
    }
];

// Текущий индекс слайда
let currentSlide = 0;

// Элементы DOM
const cityValue = document.getElementById('city-value');
const areaValue = document.getElementById('area-value');
const timeValue = document.getElementById('time-value');
const costValue = document.getElementById('cost-value');
const sliderImage = document.getElementById('slider-image');
const projectNames = document.querySelectorAll('.project-name');
const dots = document.querySelectorAll('.dot');
const prevArrow = document.querySelector('.prev');
const nextArrow = document.querySelector('.next');

// Функция обновления слайда
function updateSlide(index) {
    const slide = slides[index];
    
    // Обновляем данные
    cityValue.innerHTML = slide.city;
    areaValue.textContent = slide.area;
    timeValue.textContent = slide.time;
    costValue.textContent = slide.cost;
    sliderImage.src = slide.image;
    sliderImage.alt = slide.projectName;
    
    // Обновляем активный проект
    projectNames.forEach((name, i) => {
        if (i === index) {
            name.classList.add('active');
        } else {
            name.classList.remove('active');
        }
    });
    
    // Обновляем точки
    dots.forEach((dot, i) => {
        if (i === index) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });
    
    currentSlide = index;
}

// Функция перехода к следующему слайду
function nextSlide() {
    let nextIndex = currentSlide + 1;
    if (nextIndex >= slides.length) {
        nextIndex = 0;
    }
    updateSlide(nextIndex);
}

// Функция перехода к предыдущему слайду
function prevSlide() {
    let prevIndex = currentSlide - 1;
    if (prevIndex < 0) {
        prevIndex = slides.length - 1;
    }
    updateSlide(prevIndex);
}

// Обработчики событий для стрелок
prevArrow.addEventListener('click', prevSlide);
nextArrow.addEventListener('click', nextSlide);

// Обработчики событий для точек
dots.forEach(dot => {
    dot.addEventListener('click', () => {
        const index = parseInt(dot.getAttribute('data-index'));
        updateSlide(index);
    });
});

// Обработчики событий для названий проектов
projectNames.forEach(name => {
    name.addEventListener('click', () => {
        const index = parseInt(name.getAttribute('data-index'));
        updateSlide(index);
    });
});

// Автоматическое переключение слайдов (опционально)
let autoSlideInterval;

function startAutoSlide() {
    autoSlideInterval = setInterval(nextSlide, 5000);
}

function stopAutoSlide() {
    clearInterval(autoSlideInterval);
}

// Инициализация слайдера
updateSlide(0);

// Запускаем автопереключение
startAutoSlide();

// Останавливаем автопереключение при наведении на слайдер
const slider = document.querySelector('.slider');
slider.addEventListener('mouseenter', stopAutoSlide);
slider.addEventListener('mouseleave', startAutoSlide);

// Клавиатурная навигация
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
        prevSlide();
    } else if (e.key === 'ArrowRight') {
        nextSlide();
    }
});

// Добавляем плавные переходы
document.addEventListener('DOMContentLoaded', () => {
    const style = document.createElement('style');
    style.textContent = `
        .detail-value, #slider-image {
            transition: all 0.5s ease;
        }
    `;
    document.head.appendChild(style);
});