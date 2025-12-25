// FAQ аккордеон
document.addEventListener('DOMContentLoaded', function() {
    const faqItems = document.querySelectorAll('.faq-item');

    if (faqItems.length > 0) {
        faqItems.forEach(item => {
            const question = item.querySelector('.faq-question');
            const toggle = item.querySelector('.faq-toggle');

            if (question && toggle) {
                question.addEventListener('click', () => {
                    // Закрываем все остальные элементы
                    faqItems.forEach(otherItem => {
                        if (otherItem !== item && otherItem.classList.contains('active')) {
                            otherItem.classList.remove('active');
                            const otherToggle = otherItem.querySelector('.faq-toggle');
                            if (otherToggle) otherToggle.textContent = '+';
                        }
                    });

                    // Открываем/закрываем текущий элемент
                    item.classList.toggle('active');

                    // Меняем иконку
                    if (item.classList.contains('active')) {
                        toggle.textContent = '−';
                    } else {
                        toggle.textContent = '+';
                    }
                });
            }
        });
    }
});