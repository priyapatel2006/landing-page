function toggleFaq(element) {
    const answer = element.parentElement.querySelector('p');
    const icon = element.querySelector('img');
    const faqItem = element.parentElement;

    answer.classList.toggle('hidden');

    if (answer.classList.contains('hidden')) {
        icon.src = './icons/add.svg';
        faqItem.classList.remove('bg-white');
        faqItem.classList.add('bg-accent');
    } else {
        icon.src = './icons/minus.svg';
        faqItem.classList.remove('bg-accent');
        faqItem.classList.add('bg-white');
    }
}

let currentSlide = 0;

function slideCarousel(direction) {
    const carousel = document.getElementById('testimonialCarousel');
    const isMobile = window.innerWidth < 1024;

    if (direction === 'next') {
        currentSlide++;
        if (currentSlide > 5) currentSlide = 0;
    } else {
        currentSlide--;
        if (currentSlide < 0) currentSlide = 5;
    }

    const moveAmount = isMobile ? currentSlide * 104 : currentSlide * 52;
    carousel.style.transform = `translateX(-${moveAmount}%)`;
}

let animated = false;

function animateNumbers() {
    if (animated) return;
    animated = true;

    const numbers = document.querySelectorAll('footer h1');
    numbers.forEach(number => {
        const target = 420;
        let current = 0;
        const increment = target / 50;
        number.textContent = '0';
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            number.textContent = Math.floor(current);
        }, 50);
    });
}

function toggleFooterCard(element) {
    const cards = document.querySelectorAll('.footer-card');
    cards.forEach(card => {
        card.classList.remove('bg-white');
        card.classList.add('bg-accent');
    });
    element.classList.remove('bg-accent');
    element.classList.add('bg-white');
}

window.addEventListener('scroll', () => {
    const footer = document.querySelector('footer');
    const rect = footer.getBoundingClientRect();
    if (rect.top < window.innerHeight) {
        animateNumbers();
    }
});