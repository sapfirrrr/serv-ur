// ===================== ХЕДЕР ПРИ СКРОЛЛЕ =====================
const header = document.getElementById('header');
const scrollTopBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('header--scrolled');
    } else {
        header.classList.remove('header--scrolled');
    }

    if (window.scrollY > 400) {
        scrollTopBtn.classList.add('visible');
    } else {
        scrollTopBtn.classList.remove('visible');
    }
});

// ===================== БУРГЕР-МЕНЮ =====================
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');

burger.addEventListener('click', () => {
    burger.classList.toggle('active');
    nav.classList.toggle('active');
});

// Закрыть меню при клике на ссылку
nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        burger.classList.remove('active');
        nav.classList.remove('active');
    });
});

// ===================== ПЛАВНЫЙ СКРОЛЛ =====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        const target = document.querySelector(targetId);
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// ===================== КНОПКА НАВЕРХ =====================
scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===================== СЧЁТЧИКИ =====================
function animateCounters() {
    const counters = document.querySelectorAll('[data-count]');
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-count'));
        const duration = 2000;
        const step = Math.max(1, Math.floor(target / (duration / 16)));
        let current = 0;
        const updateCounter = () => {
            current += step;
            if (current < target) {
                counter.textContent = current.toLocaleString('ru-RU');
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target.toLocaleString('ru-RU');
            }
        };
        updateCounter();
    });
}

// ===================== АНИМАЦИИ ПРИ СКРОЛЛЕ =====================
const revealElements = document.querySelectorAll('.section__header, .service-card, .about__card, .about__feature, .contact-item, .booking-form, .review-card');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('reveal', 'visible');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.15 });

revealElements.forEach(el => {
    el.classList.add('reveal');
    revealObserver.observe(el);
});

// Запуск счётчиков при появлении hero
const heroStats = document.querySelector('.hero__stats');
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounters();
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

if (heroStats) {
    statsObserver.observe(heroStats);
}

// ===================== СЛАЙДЕР ОТЗЫВОВ =====================
const track = document.getElementById('reviewsTrack');
const slides = track.querySelectorAll('.review-card');
const prevBtn = document.getElementById('reviewPrev');
const nextBtn = document.getElementById('reviewNext');
const dotsContainer = document.getElementById('reviewsDots');

let currentSlide = 0;
const slidesCount = slides.length;

// Создание точек
for (let i = 0; i < slidesCount; i++) {
    const dot = document.createElement('button');
    dot.classList.add('reviews__dot');
    dot.setAttribute('aria-label', `Отзыв ${i + 1}`);
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToSlide(i));
    dotsContainer.appendChild(dot);
}

const dots = dotsContainer.querySelectorAll('.reviews__dot');

function goToSlide(index) {
    currentSlide = index;
    if (currentSlide < 0) currentSlide = slidesCount - 1;
    if (currentSlide >= slidesCount) currentSlide = 0;
    track.style.transform = `translateX(-${currentSlide * 100}%)`;
    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === currentSlide);
    });
}

prevBtn.addEventListener('click', () => goToSlide(currentSlide - 1));
nextBtn.addEventListener('click', () => goToSlide(currentSlide + 1));

// Автопрокрутка
let autoSlide = setInterval(() => goToSlide(currentSlide + 1), 6000);

const slider = document.getElementById('reviewsSlider');
slider.addEventListener('mouseenter', () => clearInterval(autoSlide));
slider.addEventListener('mouseleave', () => {
    autoSlide = setInterval(() => goToSlide(currentSlide + 1), 6000);
});

// ===================== ФОРМА ЗАПИСИ =====================
const bookingForm = document.getElementById('bookingForm');
const successModal = document.getElementById('successModal');
const modalClose = document.getElementById('modalClose');
const modalOverlay = document.getElementById('modalOverlay');
const phoneInput = document.getElementById('phone');

// Маска телефона
phoneInput.addEventListener('input', (e) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.startsWith('7') || value.startsWith('8')) {
        value = value.slice(1);
    }
    if (value.length > 10) value = value.slice(0, 10);
    let formatted = '+7 (';
    if (value.length > 0) formatted += value.slice(0, 3);
    if (value.length >= 3) formatted += ') ';
    if (value.length > 3) formatted += value.slice(3, 6);
    if (value.length >= 6) formatted += '-' + value.slice(6, 8);
    if (value.length >= 8) formatted += '-' + value.slice(8, 10);
    e.target.value = formatted;
});

bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Простая валидация
    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    
    if (!name) {
        alert('Пожалуйста, укажите ваше имя');
        return;
    }
    if (phone.replace(/\D/g, '').length < 11) {
        alert('Пожалуйста, укажите корректный телефон');
        return;
    }
    
    // Имитация отправки
    const submitBtn = bookingForm.querySelector('button[type="submit"]');
    submitBtn.textContent = 'Отправка...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
        submitBtn.textContent = 'Отправить заявку';
        submitBtn.disabled = false;
        bookingForm.reset();
        successModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }, 1500);
});

function closeModal() {
    successModal.classList.remove('active');
    document.body.style.overflow = '';
}

modalClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', closeModal);

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && successModal.classList.contains('active')) {
        closeModal();
    }
});

// ===================== ПАРАЛЛАКС ДЛЯ HERO ГЛОУ =====================
window.addEventListener('mousemove', (e) => {
    const glows = document.querySelectorAll('.hero__glow');
    const x = (e.clientX / window.innerWidth - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * 20;
    
    glows.forEach((glow, i) => {
        const speed = i === 0 ? 1 : -1;
        glow.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
    });
});