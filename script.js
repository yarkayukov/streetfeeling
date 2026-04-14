// Функция для прокрутки к форме бронирования и предвыбора типа экскурсии
function openBooking(tourName) {
    // Находим селект в форме
    const select = document.getElementById('tourType');
    
    // Устанавливаем значение
    select.value = tourName;
    
    // Плавно скроллим к секции бронирования
    document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
}

// Обработка отправки формы
document.getElementById('bookingForm').addEventListener('submit', function(e) {
    e.preventDefault(); // Предотвращаем перезагрузку страницы
    
    // Собираем данные
    const name = document.getElementById('name').value;
    const tour = document.getElementById('tourType').value;
    
    // Имитация успешной отправки для инвесторов
    alert(`Успешно! Спасибо, ${name}. Ваша заявка на тур "${tour}" принята. В реальной версии здесь будет интеграция с CRM-системой проекта StreetFeeling и эквайрингом.`);
    
    // Очищаем форму
    this.reset();
});
// Анимация появления элементов при прокрутке
function revealOnScroll() {
    let reveals = document.querySelectorAll('.reveal');
    for (let i = 0; i < reveals.length; i++) {
        let windowHeight = window.innerHeight;
        let elementTop = reveals[i].getBoundingClientRect().top;
        let elementVisible = 100; // Насколько пикселей элемент должен показаться, чтобы сработала анимация

        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add('active');
        }
    }
}

window.addEventListener('scroll', revealOnScroll);
revealOnScroll(); // Запускаем один раз при загрузке страницы
// Логика мобильного меню
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

// Переключение меню при клике на гамбургер
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    
    // Блокируем прокрутку страницы при открытом меню
    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : 'auto';
});

// Закрытие меню при клике на любую ссылку
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
});
