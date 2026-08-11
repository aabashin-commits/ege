// form.js — блок 20: маска телефона, валидация, отправка, экран успеха.
// Форма живёт только в модалке; открывает её window.openForm(topic) из main.js.
//
// ⚠️ Отличие от основного сайта: вместо радиогруппы филиалов здесь селект
// предмета. Карточки предметов передают предмет через data-open-form, и он
// подставляется в селект (см. open()). Значения option обязаны совпадать
// с data-open-form карточек — иначе предвыбор молча не сработает.
(() => {
  'use strict';

  const modal = document.getElementById('form');
  if (!modal) return;

  const windowEl = modal.querySelector('.form-modal__window');
  const form = modal.querySelector('.form');
  const success = modal.querySelector('.form-modal__success');
  const nameInput = form.querySelector('[name="name"]');
  const phoneInput = form.querySelector('[name="phone"]');
  const consentInput = form.querySelector('[name="consent"]');
  const subjectInput = form.querySelector('[name="subject"]');
  const topicInput = form.querySelector('[name="topic"]');
  const submitBtn = form.querySelector('.form__submit');
  const closeBtn = windowEl.querySelector('.form-modal__close');

  // Телефоны — тот же порог, что и в CSS (мобильная раскладка формы ≤767)
  const isMobile = () => window.matchMedia('(max-width: 767px)').matches;

  let lastFocused = null;

  /* ---------- маска +7 (___) ___-__-__ ---------- */

  function formatPhone(raw) {
    let digits = raw.replace(/\D/g, '');

    // 8 и 7 в начале считаем кодом страны
    if (digits[0] === '8' || digits[0] === '7') digits = digits.slice(1);
    digits = digits.slice(0, 10);

    if (!digits) return '';

    let out = '+7 (' + digits.slice(0, 3);
    if (digits.length >= 3) out += ') ' + digits.slice(3, 6);
    if (digits.length >= 6) out += '-' + digits.slice(6, 8);
    if (digits.length >= 8) out += '-' + digits.slice(8, 10);
    return out;
  }

  // Национальные цифры номера — без кода страны. Маска всегда держит значение
  // в виде «+7 (…)», поэтому первая цифра — семёрка кода: её отбрасываем, иначе
  // полный номер даёт 11 цифр и валидатор (ждёт 10) никогда не пропускает форму.
  const phoneDigits = () => {
    let d = phoneInput.value.replace(/\D/g, '');
    if (d[0] === '8' || d[0] === '7') d = d.slice(1);
    return d;
  };

  phoneInput.addEventListener('input', () => {
    phoneInput.value = formatPhone(phoneInput.value);
  });

  // Клик в пустое поле сразу ставит +7, чтобы не пришлось его набирать
  phoneInput.addEventListener('focus', () => {
    if (!phoneInput.value) phoneInput.value = '+7 (';
  });

  phoneInput.addEventListener('blur', () => {
    if (phoneDigits().length <= 1) phoneInput.value = '';
  });

  /* ---------- валидация ---------- */

  function setError(input, message) {
    const field = input.closest('.form__field');
    const box = form.querySelector('[data-error-for="' + input.name + '"]');

    if (field) field.classList.toggle('form__field--error', Boolean(message));
    if (box) box.textContent = message || '';
    input.setAttribute('aria-invalid', message ? 'true' : 'false');
  }

  // Плейсхолдер селекта («Выберите предмет») должен быть серым, как у полей
  // ввода, а выбранный предмет — чёрным. Отличить одно от другого можно только
  // по пустому value, поэтому состояние держим классом.
  function syncSubjectPlaceholder() {
    if (!subjectInput) return;
    subjectInput.classList.toggle('form__select--empty', !subjectInput.value);
  }

  function validate() {
    let firstInvalid = null;

    if (!nameInput.value.trim()) {
      setError(nameInput, 'Укажите имя');
      firstInvalid = firstInvalid || nameInput;
    } else {
      setError(nameInput, '');
    }

    // 10 цифр без кода страны — полный российский номер
    if (phoneDigits().length !== 10) {
      setError(phoneInput, 'Укажите номер полностью');
      firstInvalid = firstInvalid || phoneInput;
    } else {
      setError(phoneInput, '');
    }

    // У селекта, в отличие от прежней радиогруппы филиалов, есть собственная
    // .form__field — поэтому хватает общей setError(), отдельная функция
    // для группы (setSchoolError) здесь не нужна и удалена
    if (subjectInput) {
      setError(subjectInput, subjectInput.value ? '' : 'Выберите предмет');
      if (!subjectInput.value) firstInvalid = firstInvalid || subjectInput;
    }

    if (!consentInput.checked) {
      setError(consentInput, 'Нужно согласие на обработку данных');
      firstInvalid = firstInvalid || consentInput;
    } else {
      setError(consentInput, '');
    }

    return firstInvalid;
  }

  [nameInput, phoneInput].forEach((input) => {
    input.addEventListener('input', () => {
      if (input.getAttribute('aria-invalid') === 'true') validate();
    });
  });

  consentInput.addEventListener('change', () => {
    if (consentInput.getAttribute('aria-invalid') === 'true') validate();
  });

  // Выбрал предмет — ошибка снимается сразу, не дожидаясь повторной отправки
  if (subjectInput) {
    subjectInput.addEventListener('change', () => {
      syncSubjectPlaceholder();
      if (subjectInput.getAttribute('aria-invalid') === 'true') validate();
    });
  }

  /* ---------- отправка ---------- */

  // Куда слать заявки, клиент ещё не решил (почта / Telegram / CRM).
  // Пока имитация; когда решит — здесь появится один fetch, остальное не меняется.
  function sendLead(data) {
    return new Promise((resolve) => {
      console.info('Заявка (имитация отправки):', data);
      setTimeout(resolve, 600);
    });
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const invalid = validate();
    if (invalid) {
      invalid.focus();
      return;
    }

    const data = Object.fromEntries(new FormData(form).entries());
    submitBtn.disabled = true;

    sendLead(data).then(() => {
      submitBtn.disabled = false;
      form.hidden = true;
      success.hidden = false;
      success.querySelector('.form-modal__success-btn').focus();
    });
  });

  /* ---------- открытие и закрытие ---------- */

  // Если тема, с которой открыли форму, совпадает с одним из предметов —
  // выбираем его. Так карточка «Химия» открывает форму с уже выбранной химией,
  // а CTA без темы («записаться на курс») оставляет плейсхолдер.
  function preselectSubject(topic) {
    if (!subjectInput) return;

    const match = Array.from(subjectInput.options)
      .find((option) => option.value && option.value === topic);

    subjectInput.value = match ? match.value : '';
    syncSubjectPlaceholder();
  }

  function open(topic = '') {
    form.hidden = false;
    success.hidden = true;

    // reset() обязательно до подстановки темы — иначе он затрёт и скрытое поле,
    // и предвыбранный предмет
    form.reset();
    topicInput.value = topic || '';
    preselectSubject(topic);
    [nameInput, phoneInput, consentInput].forEach((i) => setError(i, ''));
    if (subjectInput) setError(subjectInput, '');

    lastFocused = document.activeElement;
    modal.hidden = false;
    window.lockScroll();

    // ⚠️ На телефоне фокус в поле НЕ ставим (просьба клиента 22.07.2026 по
    // основному сайту, здесь то же). iOS поднимает клавиатуру и сам подкручивает
    // форму к активному полю — верх окна с крестиком уезжает за экран, и закрыть
    // форму нечем. Фокус отдаём крестику: клавиатура не появляется, но точка
    // входа остаётся внутри модалки — это нужно ловушке фокуса, Esc и скринридеру.
    if (isMobile()) closeBtn.focus();
    else nameInput.focus();
  }

  function close() {
    if (modal.hidden) return;

    modal.hidden = true;
    window.unlockScroll();

    if (lastFocused) lastFocused.focus();
    lastFocused = null;
  }

  modal.addEventListener('click', (e) => {
    if (e.target.closest('[data-form-close]')) close();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
  });

  // Фокус не должен уходить из открытой модалки
  document.addEventListener('focusin', (e) => {
    if (modal.hidden || windowEl.contains(e.target)) return;
    windowEl.querySelector('.form-modal__close').focus();
  });

  // Стартовое состояние плейсхолдера: форма может открыться и без темы
  syncSubjectPlaceholder();

  // Заменяем заглушку из main.js на реальное открытие модалки
  window.openForm = open;
})();
