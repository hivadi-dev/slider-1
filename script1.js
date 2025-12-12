// گرفتن المان‌ها
const slides = document.querySelectorAll('.slide');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const counter = document.getElementById('counter');

let index = 0; // اسلاید فعلی

// تابع بروزرسانی اسلایدها
function updateSlides() {
    slides.forEach(slide => {
        slide.classList.remove('current', 'next', 'prev');
        slide.classList.add('hidden'); // همه اسلایدها مخفی
    });

    // اسلاید فعلی
    slides[index].classList.remove('hidden');
    slides[index].classList.add('current');

    // اسلاید بعدی
    slides[(index + 1) % slides.length].classList.remove('hidden');
    slides[(index + 1) % slides.length].classList.add('next');

    // اسلاید قبلی
    slides[(index - 1 + slides.length) % slides.length].classList.remove('hidden');
    slides[(index - 1 + slides.length) % slides.length].classList.add('prev');

    // بروزرسانی شمارنده
    counter.textContent = `${index + 1} / ${slides.length}`;
}

// حرکت به اسلاید بعدی
function goNext() {
    index = (index + 1) % slides.length;
    updateSlides();
}

// حرکت به اسلاید قبلی
function goPrev() {
    index = (index - 1 + slides.length) % slides.length;
    updateSlides();
}

// دکمه‌ها
nextBtn.addEventListener('click', goNext);
prevBtn.addEventListener('click', goPrev);

// کیبورد
window.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') goNext();
    if (e.key === 'ArrowLeft') goPrev();
});

// نمایش اولیه اسلایدها
updateSlides();



const music = document.getElementById('_music');
music.volume = 0.6;

function playMusic() {
    music.play().catch(err => console.log(err));
}

// اجرا روی هر کلیک
window.addEventListener('click', playMusic);