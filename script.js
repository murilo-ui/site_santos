document.addEventListener('DOMContentLoaded', () => {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    let current = 0;
    let timer;

    function showSlide(n) {
        slides.forEach(s => s.classList.remove('active'));
        dots.forEach(d => d.classList.remove('active'));
        slides[n].classList.add('active');
        dots[n].classList.add('active');
        current = n;
    }

    function nextSlide() {
        current = (current + 1) % slides.length;
        showSlide(current);
    }

    function goToSlide(n) {
        clearInterval(timer);
        showSlide(n);
        startTimer();
    }

    function startTimer() {
        timer = setInterval(nextSlide, 5000);
    }

    // Eventos nos dots
    dots.forEach(dot => {
        dot.addEventListener('click', () => {
            const slideIndex = parseInt(dot.getAttribute('data-slide'));
            goToSlide(slideIndex);
        });
    });

    // Pausar no hover
    const slider = document.querySelector('.slider');
    slider.addEventListener('mouseenter', () => clearInterval(timer));
    slider.addEventListener('mouseleave', startTimer);

    // Iniciar
    startTimer();
});