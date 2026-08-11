// reviews.js — блок 16 «Отзывы».
// ⚠️ От одноимённого блока основного сайта здесь только имя: там были
// видео-плитки с лайтбоксом, тут — текстовые цитаты. На телефоне (≤767)
// сетка 3×2 превращается в горизонтальную ленту со стрелками; раскладку
// делает CSS, здесь только прокрутка через общий хелпер createScroller().
(() => {
  'use strict';

  const root = document.querySelector('.reviews');
  if (!root) return;

  const track = root.querySelector('.reviews__grid');
  const nav = root.querySelector('[data-scroll-nav]');

  window.createScroller(track, nav, '.reviews__item');
})();
