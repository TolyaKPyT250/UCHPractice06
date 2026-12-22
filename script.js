const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.nav');

if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('is-open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Закрыть меню' : 'Открыть меню');
  });

  navigation.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navigation.classList.remove('is-open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Открыть меню');
    });
  });
}

document.querySelectorAll('[data-position]').forEach((link) => {
  link.addEventListener('click', () => {
    const position = document.querySelector('#position');
    if (position) {
      const option = Array.from(position.options).find((item) => item.value === link.dataset.position);
      if (option) position.value = option.value;
    }
  });
});

const requestForm = document.querySelector('#request-form');
const result = document.querySelector('#form-result');

if (requestForm && result) {
  requestForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!requestForm.reportValidity()) return;

    const company = document.querySelector('#company').value.trim();
    const position = document.querySelector('#position').value;
    result.textContent = `Спасибо, ${company}! Демонстрационная заявка на направление «${position}» заполнена. В этой учебной версии данные не отправляются на сервер.`;
    result.classList.add('is-visible');
    requestForm.reset();
  });
}

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();
