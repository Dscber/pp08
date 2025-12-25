// Модальное окно
document.addEventListener('DOMContentLoaded', function() {
    const modalOverlay = document.getElementById('modalOverlay');
    const openModalButtons = document.querySelectorAll('#openModal, #openModalMobile, #openModalFooter');
    const closeModalButton = document.getElementById('closeModal');
    const serviceForm = document.getElementById('serviceForm');

    // Открытие модального окна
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

    // Закрытие модального окна
    if (closeModalButton) {
        closeModalButton.addEventListener('click', () => {
            if (modalOverlay) {
                modalOverlay.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        });
    }

    // Закрытие модального окна при клике вне его
    if (modalOverlay) {
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) {
                modalOverlay.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        });
    }

    // Обработка формы
    if (serviceForm) {
        serviceForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Сбор данных формы
            const formData = {
                name: document.getElementById('name').value,
                phone: document.getElementById('phone').value,
                email: document.getElementById('email').value,
                service: document.getElementById('service').value,
                message: document.getElementById('message').value
            };

            // В реальном приложении здесь будет отправка данных на сервер
            console.log('Данные формы:', formData);

            // Сообщение об успешной отправке
            alert('Спасибо! Ваша заявка отправлена. Мы свяжемся с вами в ближайшее время.');

            // Закрытие модального окна и сброс формы
            if (modalOverlay) {
                modalOverlay.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
            serviceForm.reset();
        });
    }
});