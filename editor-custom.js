// SvoiKadr/script.js
// Находим форму и место, где будет показано сообщение
const form = document.getElementById("request-form");
const message = document.getElementById("form-message");

// Проверяем, что форма есть на странице
if (form && message) {
    form.addEventListener("submit", function(event) {
        // Не перезагружаем страницу при отправке
        event.preventDefault();

        const company = document.getElementById("company").value.trim();
        const position = document.getElementById("position").value;

        // Показываем подтверждение
        message.textContent = "Спасибо, " + company + "! Ваша заявка на подбор: " + position + ". Данные не отправлены, это демонстрация формы.";

        // Очищаем поля после отправки
        form.reset();
    });
}