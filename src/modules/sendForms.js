const sendForms = (endpoint) => {
  const forms = document.querySelectorAll(
    'form[name="action-form"], form[name="action-form2"], .header-modal form, .services-modal form',
  );
  const calcTotal = document.querySelector('#calc-total');

  forms.forEach((form) => {
    const nameInput = form.querySelector('[name="fio"]');
    const phoneInput = form.querySelector('[name="phone"]');
    const submitButton = form.querySelector('button[type="submit"]');

    if (!nameInput || !phoneInput || !submitButton) return;

    phoneInput.type = 'tel';

    const status = document.createElement('p');
    status.className = 'help-block';
    status.setAttribute('role', 'status');
    form.append(status);

    nameInput.addEventListener('input', () => {
      nameInput.value = nameInput.value.replace(/[^A-Za-zА-Яа-яЁё]/g, '');
    });

    phoneInput.addEventListener('input', () => {
      const value = phoneInput.value.replace(/[^+0-9]/g, '');
      const prefix = value.startsWith('+') ? '+' : '';
      const digits = value.replace(/[^0-9]/g, '').slice(0, 16);

      phoneInput.value = prefix + digits;
    });

    form.addEventListener('submit', async (event) => {
      event.preventDefault();

      if (submitButton.disabled) return;

      if (!/^[A-Za-zА-Яа-яЁё]+$/.test(nameInput.value)) {
        status.textContent = 'Введите имя русскими или латинскими буквами.';
        nameInput.focus();
        return;
      }

      if (!/^\+?[0-9]{1,16}$/.test(phoneInput.value)) {
        status.textContent =
          'Введите номер телефона: до 16 цифр, плюс в начале по желанию.';
        phoneInput.focus();
        return;
      }

      if (!endpoint) {
        status.textContent = 'Адрес для отправки заявок ещё не настроен.';
        return;
      }

      const data = Object.fromEntries(new FormData(form));

      if (calcTotal) {
        data['calc-total'] = calcTotal.value;
      }

      submitButton.disabled = true;
      status.textContent = 'Отправляем заявку…';

      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        });

        if (!response.ok) throw new Error(`HTTP ${response.status}`);

        form.reset();
        status.textContent = 'Заявка отправлена.';
      } catch {
        status.textContent = 'Не удалось отправить заявку. Попробуйте ещё раз.';
      } finally {
        submitButton.disabled = false;
      }
    });
  });
};

export default sendForms;
