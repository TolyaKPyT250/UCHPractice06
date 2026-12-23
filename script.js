// Получаем форму и место для сообщения
const form = document.getElementById("request-form");
const message = document.getElementById("form-message");

// Проверяем отправку формы
form.addEventListener("submit", function(event) {
    event.preventDefault();

    const company = document.getElementById("company").value;
    const position = document.getElementById("position").value;

    message.textContent = "Спасибо, " + company + "! Ваша заявка на подбор: " + position + ".";
    form.reset();
});