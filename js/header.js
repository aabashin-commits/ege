// header.js — бургер-меню. Поведение шапки при скролле (липкость) не подтверждено —
// добавить сюда после решения клиента.
(() => {
  'use strict';

  const header = document.querySelector('.header');
  if (!header) return;

  const menu = header.querySelector('.header__menu');
  const burger = header.querySelector('.header__burger');
  const close = header.querySelector('.header__menu-close');
  if (!menu || !burger || !close) return;

  const toggle = (open) => {
    menu.classList.toggle('is-open', open);
    document.body.classList.toggle('no-scroll', open);
    burger.setAttribute('aria-expanded', String(open));
  };

  burger.addEventListener('click', () => toggle(true));
  close.addEventListener('click', () => toggle(false));

  // Клик по якорю или CTA внутри меню закрывает его
  menu.addEventListener('click', (e) => {
    if (e.target.closest('a, [data-open-form]')) toggle(false);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('is-open')) toggle(false);
  });
})();
