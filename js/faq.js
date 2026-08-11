// faq.js — блок 18 «FAQ»: аккордеон, при загрузке все пункты закрыты,
// одновременно открыт не более одного.
(() => {
  'use strict';

  const root = document.querySelector('.faq');
  if (!root) return;

  const list = root.querySelector('.faq__list');
  if (!list) return;

  // Контент адаптирован с референса (см. Tz/reference-letnij.md).
  // ⚠️ Пробелы после коротких предлогов и перед тире — литеральный U+00A0,
  // а не сущность &nbsp;: ответ вставляется через textContent (см. ниже),
  // где сущность вывелась бы как текст.
  const items = [
    {
      q: 'Чем онлайн-курс лучше репетитора и самоподготовки?',
      a: 'Каждый год ФИПИ меняет формат и содержание экзамена. Отследить все обновления и перестроить под них программу репетитор в одиночку чаще всего не успевает — и ученик теряет баллы, которых не хватает для поступления на бюджет. Наши курсы пересобираются под каждую новую демоверсию: методисты разбирают изменения в заданиях и правят программу до старта учебного года.',
    },
    {
      q: 'Как выбрать подходящий формат подготовки?',
      a: 'Запишитесь на бесплатную консультацию. Мы проведём диагностику знаний, посмотрим на текущий уровень и цель по баллам и предложим формат, который под них подходит, — без попытки продать самый дорогой тариф.',
    },
    {
      q: 'Как проходит обучение?',
      a: 'Все занятия идут онлайн, в живом формате с преподавателем. Материалы, тренажёры, конспекты и домашние задания собраны на одной платформе, поэтому ничего не нужно искать по чатам и папкам.',
    },
    {
      q: 'Что делать, если пропустил занятие?',
      a: 'Все уроки записываются и остаются на платформе. Запись можно посмотреть в любое удобное время, а если после неё останутся вопросы — задать их преподавателю или куратору.',
    },
    {
      q: 'Кто ведёт занятия?',
      a: 'Преподаватели, которые сами ежегодно сдают ЕГЭ на 90+ баллов и учились в ведущих вузах страны. Каждый год они проходят пробный экзамен, чтобы знать актуальные критерии оценивания, а не работать по методичкам прошлых лет.',
    },
    {
      q: 'Можно ли оплатить обучение частями или вернуть часть стоимости?',
      a: 'Да. Школа работает по государственной лицензии, поэтому вы можете вернуть налоговый вычет 13% от стоимости обучения, оплатить курс материнским капиталом или оформить беспроцентную рассрочку от 2 до 12 месяцев.',
    },
  ];

  // Иконка-шеврон смотрит вверх; закрытому айтему её разворачивает CSS
  const chevron =
    '<span class="faq__toggle">' +
    '<svg width="13.29" height="7.66" viewBox="0 0 14 8" fill="none" aria-hidden="true">' +
    '<path d="M0.305974 7.69397C0.50193 7.88988 0.767679 7.99994 1.04477 7.99994C1.32187 7.99994 1.58762 7.88988 1.78357 7.69397L6.95598 2.52156L12.1284 7.69397C12.3264 7.87832 12.5883 7.97868 12.8588 7.97391C13.1293 7.96915 13.3874 7.85965 13.5789 7.66843C13.7703 7.47722 13.8801 7.21921 13.8851 6.94869C13.8902 6.67817 13.7901 6.41624 13.606 6.218L7.6956 0.305974C7.49964 0.11006 7.23389 0 6.9568 0C6.6797 0 6.41396 0.11006 6.218 0.305974L0.305974 6.21637C0.11006 6.41232 0 6.67807 0 6.95517C0 7.23226 0.11006 7.49801 0.305974 7.69397Z" fill="currentColor"/>' +
    '</svg></span>';

  items.forEach((item, i) => {
    const wrap = document.createElement('div');
    wrap.className = 'faq__item';

    const id = 'faq-answer-' + i;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'faq__question';
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-controls', id);
    const width = item.w ? ' style="max-width:' + item.w + 'px"' : '';
    btn.innerHTML = '<span class="faq__q-text"' + width + '>' + item.q + '</span>' + chevron;

    const answerWrap = document.createElement('div');
    answerWrap.className = 'faq__answer-wrap';
    answerWrap.id = id;

    const answer = document.createElement('div');
    answer.className = 'faq__answer';
    const p = document.createElement('p');
    p.textContent = item.a;
    answer.appendChild(p);
    answerWrap.appendChild(answer);

    btn.addEventListener('click', () => {
      const willOpen = !wrap.classList.contains('faq__item--open');

      // Одновременно открыт только один пункт
      list.querySelectorAll('.faq__item--open').forEach((el) => {
        el.classList.remove('faq__item--open');
        el.querySelector('.faq__question').setAttribute('aria-expanded', 'false');
      });

      if (willOpen) {
        wrap.classList.add('faq__item--open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });

    wrap.appendChild(btn);
    wrap.appendChild(answerWrap);
    list.appendChild(wrap);
  });
})();
