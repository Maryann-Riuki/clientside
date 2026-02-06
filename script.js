// Smooth scroll to sections
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href'))
            .scrollIntoView({ behavior: 'smooth' });
    });
});

// Scroll animation
const animatedSections = document.querySelectorAll('.scroll-card');

window.addEventListener('scroll', () => {
    animatedSections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        const screenHeight = window.innerHeight;

        if (sectionTop < screenHeight - 100) {
            section.classList.add('show');
        }
    });
});

// Mobile navbar toggle
function toggleMenu() {
    document.querySelector('.nav-links').classList.toggle('active');
}

// Page navigation
function goToPage(page) {
    window.location.href = page;
}
