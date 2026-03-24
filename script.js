document.addEventListener("DOMContentLoaded", () =>{
    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");





    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });


});

document.addEventListener("DOMContentLoaded", () => {
    const images = document.querySelector('.carousel-images');
    const dotsContainer = document.querySelector('.dots');
    const total = document.querySelectorAll('.carousel-images img').length;

    let index = 0;

    // Criar bolinhas
    for (let i = 0; i < total; i++) {
        const dot = document.createElement('span');
        dot.classList.add('dot');
        if (i === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(i));
        dotsContainer.appendChild(dot);
    }

    const dots = document.querySelectorAll('.dot');

    function showSlide(i) {
        index = (i + total) % total;
        images.style.transform = `translateX(${-index * 100}%)`;
        dots.forEach(dot => dot.classList.remove('active'));
        dots[index].classList.add('active');
    }

    function nextSlide() { showSlide(index + 1); }
    function prevSlide() { showSlide(index - 1); }
    function goToSlide(i) { showSlide(i); }

    document.querySelector('.next').addEventListener('click', nextSlide);
    document.querySelector('.prev').addEventListener('click', prevSlide);

    // autoplay
    setInterval(nextSlide, 4000);
});
