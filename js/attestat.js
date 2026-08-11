// attestat.js — блок 5 «Почему выбирают наш летний курс»: пять пилл-табов,
// каждая переключает весь контент вкладки (заголовок, текст, фото, бабблы).
// Разметка и геометрия — донор одноимённого блока основного сайта.
(() => {
  'use strict';

  const root = document.querySelector('.attestat');
  if (!root) return;

  const tabsEl = root.querySelector('.attestat__tabs');
  if (!tabsEl) return;

  // Разметка текста: **кусок** — тёмный акцент, ==кусок== — подсветка-маркер.
  // ⚠️ Неразрывные пробелы здесь — литеральный символ U+00A0, а не сущность &nbsp;:
  // заголовок вставляется через textContent (см. show()), где сущность вывелась бы
  // как текст «&nbsp;». В редакторе такой пробел визуально неотличим от обычного.
  //
  // ❗Фото временные — кадры из блока «Аттестат» основного сайта. Нужны свои,
  // под темы курса, шириной от 1100px (см. PLAN.md).
  const tabs = [
    {
      pill: 'Полный курс подготовки',
      title: 'Полный курс подготовки к ЕГЭ',
      lead: '**Проходим весь кодификатор экзамена с нуля — от базовых тем до второй части.** ==Курс рассчитан на учебный год: летом закрываем пробелы, осенью идём по программе, весной отрабатываем формат экзамена.==',
      note: 'Ученик не остаётся один на один с программой: у каждого есть наставник, куратор и понятный план на каждую неделю.',
      image: 'assets/img/attestat/tutor.webp',
      figura: 'assets/img/attestat/diplom_figura.webp',
      alt: 'Педагог занимается с учеником за столом',
      bubbles: [
        { text: 'весь кодификатор', style: 'light' },
        { text: 'план на год', style: 'solid' },
      ],
    },
    {
      pill: 'Пробники и разбор',
      title: 'Пробники и разбор заданий',
      subtitle: 'Экзамен перестаёт быть неизвестностью',
      lead: '**Пробники проходят в реальном формате и по реальному времени, а потом разбираются по каждому заданию.** Ученик заранее понимает, как его работу будет оценивать эксперт и где именно теряются баллы.',
      image: 'assets/img/attestat/dz.webp',
      figura: 'assets/img/attestat/diplom_figura.webp',
      alt: 'Ученица решает пробный вариант за партой',
      bubbles: [
        { text: 'реальный формат', style: 'light' },
        { text: 'разбор каждой ошибки', style: 'solid' },
      ],
    },
    {
      pill: 'Преподаватели-эксперты',
      title: 'Преподаватели-эксперты',
      subtitle: 'Те, кто сам ежегодно сдаёт экзамен',
      lead: 'Занятия ведут педагоги, которые **ежегодно сдают ЕГЭ на 90+ баллов и знают актуальные критерии оценивания не по слухам.** Каждый прошёл три ступени отбора: предметный тест, пробный урок и стажировку.',
      image: 'assets/img/attestat/mini-classes.webp',
      figura: 'assets/img/attestat/diplom_figura.webp',
      alt: 'Преподаватель разбирает задание с учениками',
      bubbles: [
        { text: '90+ баллов', style: 'light' },
        { text: '1 педагог из 10', style: 'solid' },
      ],
    },
    {
      pill: 'Гос. лицензия',
      title: 'Государственная лицензия',
      subtitle: 'Налоговый вычет и материнский капитал',
      lead: 'Школа работает по лицензии № Л035-01298-77/00179753. **Поэтому вы можете вернуть 13% от стоимости обучения, оплатить курс материнским капиталом** или оформить рассрочку без переплат.',
      image: 'assets/img/attestat/diplom.webp',
      figura: 'assets/img/attestat/diplom_figura.webp',
      alt: 'Аттестат о среднем общем образовании и диплом с отличием',
      bubbles: [
        { text: 'вычет 13%', style: 'light' },
        { text: 'рассрочка без переплат', style: 'solid' },
      ],
    },
    {
      pill: 'Льготы при поступлении',
      title: 'Льготы при поступлении',
      subtitle: 'Специальные условия в вузах и колледжах',
      lead: '**Выпускники наших курсов поступают в вузы и колледжи на особых условиях.** А профориентация помогает выбрать направление до того, как подавать документы, — чтобы не пришлось менять факультет после первого курса.',
      image: 'assets/img/attestat/stress.webp',
      figura: 'assets/img/attestat/diplom_figura.webp',
      alt: 'Группа улыбающихся выпускников',
      bubbles: [
        { text: 'профориентация', style: 'light' },
        { text: 'особые условия', style: 'solid' },
      ],
    },
  ];

  const pills = Array.from(tabsEl.querySelectorAll('.pill'));
  const titleEl = root.querySelector('.attestat__title');
  const leadEl = root.querySelector('.attestat__lead');
  const noteEl = root.querySelector('.attestat__note');
  const imgEl = root.querySelector('.attestat__img');
  const sourceEl = root.querySelector('.attestat__source');
  const figuraEl = root.querySelector('.attestat__figura');
  const bubblesEl = root.querySelector('.attestat__bubbles');
  const contentEl = root.querySelector('.attestat__content');
  const mediaEl = root.querySelector('.attestat__media');

  if (!pills.length || !titleEl || !leadEl || !imgEl || !bubblesEl) return;

  // Подзаголовок есть только у табов 2–5 — создаём один раз и прячем на первом
  const subtitleEl = document.createElement('p');
  subtitleEl.className = 'attestat__subtitle';
  titleEl.insertAdjacentElement('afterend', subtitleEl);

  const render = (raw) => raw
    .replace(/\*\*(.+?)\*\*/g, '<span class="accent">$1</span>')
    .replace(/==(.+?)==/g, '<span class="attestat__hl">$1</span>');

  function show(index) {
    const tab = tabs[index];
    if (!tab) return;

    titleEl.textContent = tab.title;

    subtitleEl.innerHTML = tab.subtitle || '';
    subtitleEl.hidden = !tab.subtitle;

    leadEl.innerHTML = render(tab.lead);
    // Базовый цвет текста: у первого таба тёмный, у остальных серый с акцентами
    leadEl.classList.toggle('attestat__lead--muted', Boolean(tab.subtitle));

    if (noteEl) {
      noteEl.innerHTML = tab.note || '';
      noteEl.hidden = !tab.note;
    }

    // Мобильный <source> идёт первым: своей мобильной версии у этих кадров нет,
    // поэтому подставляем ту же картинку — иначе на телефоне остался бы
    // снимок предыдущей вкладки
    if (sourceEl) sourceEl.srcset = tab.imageMobile || tab.image;
    imgEl.src = tab.image;
    imgEl.alt = tab.alt;
    // Ни один таб этого лендинга не использует широкий коллаж — все кадры
    // ложатся в общий бокс 3:2, поэтому классы --wide/--photo проставляем явно
    imgEl.classList.toggle('attestat__img--wide', Boolean(tab.wide));
    if (mediaEl) mediaEl.classList.toggle('attestat__media--photo', !tab.wide);

    if (figuraEl) figuraEl.src = tab.figura;

    bubblesEl.innerHTML = '';
    tab.bubbles.forEach((bubble) => {
      const span = document.createElement('span');
      span.className = 'attestat__bubble attestat__bubble--' + bubble.style;
      span.innerHTML = bubble.text;
      bubblesEl.appendChild(span);
    });

    pills.forEach((pill, i) => {
      const active = i === index;
      pill.classList.toggle('pill--active', active);
      if (active) pill.setAttribute('aria-current', 'true');
      else pill.removeAttribute('aria-current');
    });

    if (contentEl) contentEl.scrollTop = 0;
  }

  pills.forEach((pill, i) => {
    pill.addEventListener('click', () => show(i));
  });

  show(0);
})();
