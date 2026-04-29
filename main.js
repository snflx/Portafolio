/**
 * PORTAFOLIO JS - Lógica de Interfaz de Usuario
 * Arquitectura: Vainilla JS (ES6+) sin frameworks externos pesados.
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Manejo dinámico del Navbar (Scroll y Mobile)
    const navbar = document.getElementById('mainNav');
    const bsCollapse = new bootstrap.Collapse(document.getElementById('navbarContent'), { toggle: false });
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Efecto de vidrio (glassmorphism) al scrollear
    const setupNavbarScroll = () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', setupNavbarScroll);
    setupNavbarScroll(); // Comprobar al cargar la página

    // Cerrar el menú principal al hacer clic en un link (Mobile UX)
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            const collapseElement = document.getElementById('navbarContent');
            if (collapseElement.classList.contains('show')) {
                bsCollapse.hide();
            }
        });
    });

    // 2. Transición Tema Claro / Oscuro (Dark Mode Toggle)
    const themeToggleBtn = document.getElementById('themeToggle');
    const themeIcon = document.getElementById('themeIcon');
    const htmlElement = document.documentElement;
    
    const currentTheme = localStorage.getItem('theme') || 
        (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    
    const setTheme = (theme) => {
        htmlElement.setAttribute('data-bs-theme', theme);
        localStorage.setItem('theme', theme);
        
        if (theme === 'dark') {
            themeIcon.classList.replace('bi-moon-fill', 'bi-sun-fill');
            themeIcon.classList.add('text-warning');
        } else {
            themeIcon.classList.replace('bi-sun-fill', 'bi-moon-fill');
            themeIcon.classList.remove('text-warning');
        }
    };

    setTheme(currentTheme);

    themeToggleBtn.addEventListener('click', () => {
        const newTheme = htmlElement.getAttribute('data-bs-theme') === 'light' ? 'dark' : 'light';
        setTheme(newTheme);
    });

    // 3. Boton Volver Arriba
    const backToTopBtn = document.getElementById('backToTop');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            backToTopBtn.classList.add('active');
        } else {
            backToTopBtn.classList.remove('active');
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // 4. API Intersection Observer
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };
    
    const elementsToAnimate = document.querySelectorAll('.fade-in-up');
    
    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    elementsToAnimate.forEach(el => {
        scrollObserver.observe(el);
    });

    // 5. Automatizacion de Fecha
    const yearSpan = document.getElementById('currentYear');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
});
