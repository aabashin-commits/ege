// main.js — инициализация и общие хелперы.
(() => {
  'use strict';

  // Все CTA страницы ведут на форму заявки (блок 18) — она существует только
  // как модалка. Реальную реализацию подставляет form.js, который грузится позже;
  // здесь заглушка на случай, если form.js не загрузился.
  window.openForm = () => {};

  // Блокировка прокрутки страницы под модалками (форма, лайтбокс).
  // Одного `overflow: hidden` на body мало: на телефоне страница всё равно
  // «пробивается» свайпом — Safari его игнорирует. Поэтому body фиксируем,
  // а чтобы он при этом не прыгнул в начало страницы, запоминаем позицию
  // и возвращаем её при разблокировке.
  let savedScroll = 0;

  window.lockScroll = () => {
    savedScroll = window.scrollY;
    document.body.style.top = -savedScroll + 'px';
    document.body.classList.add('no-scroll');
  };

  window.unlockScroll = () => {
    document.body.classList.remove('no-scroll');
    document.body.style.top = '';
    // Пока body был fixed, он не занимал места и высота документа схлопывалась
    // до экрана. Если сразу вызвать scrollTo, браузер обрежет значение по этой
    // старой высоте (получали 0 вместо 1947), поэтому сначала форсируем пересчёт
    // чтением layout-свойства — оно заставляет применить снятые стили.
    void document.body.offsetHeight;
    // behavior: 'instant' обязателен: у html стоит scroll-behavior: smooth
    // (плавные якоря), и обычный scrollTo возвращал бы позицию анимацией —
    // после закрытия страница на пару секунд уезжала бы к началу и обратно.
    window.scrollTo({ top: savedScroll, behavior: 'instant' });
  };

  document.addEventListener('click', (e) => {
    const cta = e.target.closest('[data-open-form]');
    if (!cta) return;
    e.preventDefault();
    window.openForm(cta.dataset.openForm);
  });

  // Лайтбокс: затемнение на весь экран + произвольное содержимое.
  // Используется отзывами (видео); тем же оверлеем откроется форма-модалка.
  let lightbox = null;
  let lastFocused = null;

  function buildLightbox() {
    const root = document.createElement('div');
    root.className = 'lightbox';
    root.hidden = true;
    root.innerHTML =
      '<div class="lightbox__backdrop" data-lightbox-close></div>' +
      '<div class="lightbox__window" role="dialog" aria-modal="true">' +
      '<button class="lightbox__close" type="button" aria-label="Закрыть" data-lightbox-close>' +
      '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
      '<path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>' +
      '</svg></button>' +
      '<div class="lightbox__content"></div>' +
      '</div>';

    root.addEventListener('click', (e) => {
      if (e.target.closest('[data-lightbox-close]')) window.closeLightbox();
    });

    document.body.appendChild(root);
    return root;
  }

  window.openLightbox = (node, label = '') => {
    if (!lightbox) lightbox = buildLightbox();

    const content = lightbox.querySelector('.lightbox__content');
    content.innerHTML = '';
    content.appendChild(node);

    lightbox.querySelector('.lightbox__window')
      .setAttribute('aria-label', label || 'Просмотр');

    lastFocused = document.activeElement;
    lightbox.hidden = false;
    window.lockScroll();
    lightbox.querySelector('.lightbox__close').focus();
  };

  window.closeLightbox = () => {
    if (!lightbox || lightbox.hidden) return;

    // Чистим содержимое, иначе видео продолжит играть в фоне
    lightbox.querySelector('.lightbox__content').innerHTML = '';
    lightbox.hidden = true;
    window.unlockScroll();

    if (lastFocused) lastFocused.focus();
    lastFocused = null;
  };

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') window.closeLightbox();
  });

  // Горизонтальная лента со стрелками. На телефоне (≤767) в карусели
  // превращаются два блока — педсостав в «О нас» и факультативы, — и механика
  // у них одна, поэтому она живёт здесь, а не дублируется в двух файлах.
  //
  // track — прокручиваемый контейнер, nav — строка кнопок .scroll-nav
  // с [data-scroll="prev"|"next"]. Шаг прокрутки равен ширине первой карточки
  // вместе с зазором, так что лента всегда встаёт по границе карточки.
  //
  // itemSelector обязателен там, где карточки лежат не прямо в треке:
  // у факультативов между треком и карточками стоят ряды бенто, а они на
  // телефоне идут с display: contents — своего бокса у них нет, и мерить
  // ширину по firstElementChild было бы нельзя (вернулся бы нулевой прямоугольник).
  window.createScroller = (track, nav, itemSelector) => {
    if (!track || !nav) return;

    const prev = nav.querySelector('[data-scroll="prev"]');
    const next = nav.querySelector('[data-scroll="next"]');
    if (!prev || !next) return;

    const step = () => {
      const item = itemSelector
        ? track.querySelector(itemSelector)
        : track.firstElementChild;
      if (!item) return track.clientWidth;
      const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      return item.getBoundingClientRect().width + gap;
    };

    // Кнопка у края ленты гасится. Запас в 1px — на дробные значения
    // scrollWidth при масштабировании страницы.
    const sync = () => {
      const max = track.scrollWidth - track.clientWidth;
      prev.disabled = track.scrollLeft <= 1;
      next.disabled = track.scrollLeft >= max - 1;
    };

    prev.addEventListener('click', () => {
      track.scrollBy({ left: -step(), behavior: 'smooth' });
    });

    next.addEventListener('click', () => {
      track.scrollBy({ left: step(), behavior: 'smooth' });
    });

    track.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync);
    sync();
  };
})();
