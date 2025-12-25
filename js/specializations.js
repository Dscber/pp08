// Дополнительный JavaScript для страницы специализаций
document.addEventListener('DOMContentLoaded', function() {
    // Инициализация интерактивных элементов на странице специализаций

    // Анимация появления карточек при скролле
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Наблюдаем за карточками специализаций
    const specCards = document.querySelectorAll('.spec-card');
    specCards.forEach(card => {
        observer.observe(card);
    });

    // Наблюдаем за шагами процесса
    const processSteps = document.querySelectorAll('.process-step');
    processSteps.forEach(step => {
        observer.observe(step);
    });

    // Наблюдаем за технологиями
    const techCategories = document.querySelectorAll('.tech-category');
    techCategories.forEach(category => {
        observer.observe(category);
    });

    // Добавляем CSS для анимаций
    const style = document.createElement('style');
    style.textContent = `
        .spec-card, .process-step, .tech-category {
            opacity: 0;
            transform: translateY(30px);
            transition: opacity 0.5s ease, transform 0.5s ease;
        }
        
        .spec-card.animate-in, 
        .process-step.animate-in, 
        .tech-category.animate-in {
            opacity: 1;
            transform: translateY(0);
        }
        
        .spec-card:nth-child(2) { transition-delay: 0.1s; }
        .spec-card:nth-child(3) { transition-delay: 0.2s; }
        .spec-card:nth-child(4) { transition-delay: 0.3s; }
        
        .process-step:nth-child(2) { transition-delay: 0.1s; }
        .process-step:nth-child(3) { transition-delay: 0.2s; }
        .process-step:nth-child(4) { transition-delay: 0.3s; }
        
        .tech-category:nth-child(2) { transition-delay: 0.1s; }
        .tech-category:nth-child(3) { transition-delay: 0.2s; }
    `;
    document.head.appendChild(style);

    // Обработка формы на странице специализаций
    const specializationsForm = document.getElementById('specializationsForm');
    if (specializationsForm) {
        specializationsForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Сбор данных формы
            const formData = {
                name: document.getElementById('spec-name').value,
                phone: document.getElementById('spec-phone').value,
                service: document.getElementById('spec-service').value,
                budget: document.getElementById('spec-budget').value,
                message: document.getElementById('spec-message').value
            };

            // В реальном приложении здесь будет отправка данных на сервер
            console.log('Данные формы специализаций:', formData);

            // Сообщение об успешной отправке
            alert('Спасибо! Ваша заявка на консультацию отправлена. Наш специалист свяжется с вами в течение 2 часов в рабочее время.');

            // Закрытие модального окна и сброс формы
            const modalOverlay = document.getElementById('modalOverlay');
            if (modalOverlay) {
                modalOverlay.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
            specializationsForm.reset();
        });
    }

    // Открытие модального окна для специализаций
    const openModalButtons = document.querySelectorAll('#openModalSpecializations, #openModalFooter');
    const closeModalButton = document.getElementById('closeModal');
    const modalOverlay = document.getElementById('modalOverlay');

    if (openModalButtons.length > 0) {
        openModalButtons.forEach(button => {
            button.addEventListener('click', () => {
                if (modalOverlay) {
                    modalOverlay.style.display = 'flex';
                    document.body.style.overflow = 'hidden';

                    // Закрыть мобильное меню если открыто
                    const mobileNav = document.getElementById('mobileNav');
                    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
                    if (mobileNav && mobileNav.classList.contains('active')) {
                        mobileNav.classList.remove('active');
                        mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
                    }
                }
            });
        });
    }

    if (closeModalButton) {
        closeModalButton.addEventListener('click', () => {
            if (modalOverlay) {
                modalOverlay.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        });
    }

    if (modalOverlay) {
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) {
                modalOverlay.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        });
    }

    // Обновляем активное состояние меню
    const currentPage = window.location.pathname.split('/').pop();
    if (currentPage === 'specializations.html') {
        const navLinks = document.querySelectorAll('.nav-links a, .mobile-nav a');
        navLinks.forEach(link => {
            if (link.getAttribute('href') === 'specializations.html') {
                link.classList.add('active');
            }
        });
    }
});