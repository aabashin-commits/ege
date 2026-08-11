// platform.js — блок 15 «Платформа».
// На телефоне (≤767) бенто 2+3 превращается в горизонтальную карусель
// со строкой стрелок под ней. Раскладку делает CSS, здесь — только прокрутка
// по кнопкам через общий хелпер createScroller() из main.js.
(() => {
  'use strict';

  const root = document.querySelector('.platform');
  if (!root) return;

  const track = root.querySelector('.platform__grid');
  const nav = root.querySelector('[data-scroll-nav]');

  // Карточки лежат внутри рядов бенто (на телефоне ряды идут display: contents
  // и своего бокса не имеют), поэтому шаг меряем по самой карточке
  window.createScroller(track, nav, '.platform__card');
})();
