/* DEEPFRAME — Мансур, Алматы */
(function () {
  'use strict';

  /* =========================================================
     РЕДАКТИРУЕМЫЕ ДАННЫЕ
     Реальные проекты и отзывы добавляйте сюда.
     Пока массивы пусты — на сайте показываются аккуратные
     заготовки, без выдуманных работ и отзывов.

     Пример проекта (скопируйте блок внутрь PROJECTS = [ ... ]):
     {
       title: { ru: 'Название', en: 'Title' },
       category: { ru: 'Лендинг', en: 'Landing page' },
       description: { ru: 'Краткое описание', en: 'Short description' },
       features: {
         ru: ['Адаптив', 'Форма заявки', 'WhatsApp'],
         en: ['Responsive', 'Lead form', 'WhatsApp']
       },
       image: 'img/project-1.jpg',          // скриншот сайта (необязательно)
       url: 'https://example.netlify.app'   // ссылка на готовый сайт
     }

     Пример отзыва (внутрь REVIEWS = [ ... ]):
     {
       text: { ru: 'Текст отзыва', en: 'Review text' },
       author: { ru: 'Имя, компания', en: 'Name, company' }
     }
     ========================================================= */
  var PROJECTS = [];
  var REVIEWS = [];

  var CONTACTS = {
    wa: 'https://wa.me/77078962407',
    tg: 'https://t.me/DeepFrameWeb'
  };

  /* ---------- Переводы ---------- */
  var I18N = {
    ru: {
      city: 'Алматы', close: 'Закрыть',
      menu_open: 'Открыть меню', menu_close: 'Закрыть меню', menu_label: 'Меню',
      fab_wa: 'Написать в WhatsApp', fab_tg: 'Открыть Telegram',
      nav_home: 'Главная', nav_projects: 'Проекты', nav_services: 'Услуги', nav_advantages: 'Преимущества',
      nav_process: 'Этапы работы', nav_reviews: 'Отзывы', nav_faq: 'Частые вопросы', nav_order: 'Заказать сайт', nav_contacts: 'Контакты',
      hero_eyebrow: 'Веб-разработка · Алматы',
      hero_title: 'Создаю сайты, которые представляют ваш бизнес достойно',
      hero_text: 'Разрабатываю современные сайты для бизнеса и личных брендов. Продуманный дизайн, удобная структура и внимание к каждой детали.',
      hero_cta_wa: 'Связаться в WhatsApp', hero_cta_tg: 'Написать в Telegram',
      hero_btn1: 'Посмотреть проекты', hero_btn2: 'Обсудить проект',
      tag1: 'Индивидуальный дизайн', tag2: 'Адаптация под все устройства', tag3: 'Передача готового сайта вам',
      projects_title: 'Проекты', projects_sub: 'Избранные работы. Каждый проект — отдельная история и индивидуальное решение.',
      proj_empty_cat: 'Скоро', proj_empty_title: 'Здесь появится проект', proj_empty_desc: 'Раздел наполняется. Здесь будут опубликованы реальные работы: с крупным скриншотом, описанием, особенностями и ссылкой на готовый сайт.',
      proj_open: 'Открыть сайт',
      proj_cta_big: 'Здесь может быть <em>ваш сайт</em>', proj_cta_text: 'Расскажите о вашем деле — обсудим задачу и предложим подходящее решение.', proj_cta_btn: 'Обсудить проект',
      services_title: 'Услуги', services_sub: 'Направления разработки. Стоимость — по запросу, после обсуждения задачи.',
      s1_t: 'Лендинги', s1_d: 'Одностраничные сайты, которые ясно доносят предложение и ведут к обращению.',
      s1_f: 'Продуманная структура страницы|Форма обращения|Адаптация под телефоны',
      s2_t: 'Сайты для бизнеса', s2_d: 'Многораздельные сайты компаний со структурой, продуманной под ваших клиентов.',
      s2_f: 'Несколько разделов и страниц|Удобная навигация|Единый фирменный стиль',
      s3_t: 'Сайты-визитки', s3_d: 'Лаконичное представление специалиста или компании: кто вы, чем занимаетесь, как связаться.',
      s3_f: 'Коротко о вас и ваших услугах|Контакты и кнопки связи|Аккуратный дизайн',
      s4_t: 'Интернет-магазины', s4_d: 'Каталог, удобная витрина и понятный путь покупателя к заказу.',
      s4_f: 'Каталог товаров|Карточки товаров|Понятный путь к заказу',
      s5_t: 'Индивидуальные веб-проекты', s5_d: 'Нестандартные задачи и интерфейсы, для которых готовые шаблоны не подходят.',
      s5_f: 'Разработка под вашу задачу|Уникальный интерфейс|Обсуждение до старта',
      price_label: 'Стоимость', price_value: 'по запросу', price_btn: 'Узнать стоимость',
      adv_title: 'Преимущества', adv_sub: 'Что вы получаете, работая со мной напрямую.',
      a1_t: 'Индивидуальный подход', a1_d: 'Разбираюсь в вашем деле и строю сайт под ваши задачи, а не по готовому шаблону.',
      a2_t: 'Современный дизайн', a2_d: 'Чистая типографика, продуманные пропорции и сдержанные акценты.',
      a3_t: 'Адаптация под все устройства', a3_d: 'Сайт одинаково аккуратно выглядит на телефоне, планшете и компьютере.',
      a4_t: 'Удобная навигация', a4_d: 'Посетитель быстро находит нужное и без лишних усилий доходит до обращения.',
      a5_t: 'Обсуждение деталей перед началом', a5_d: 'Заранее согласуем структуру, задачи и ожидания, чтобы результат был предсказуемым.',
      a6_t: 'Передача готового сайта', a6_d: 'После финальной проверки сайт передаётся вам вместе со всем необходимым.',
      process_title: 'Этапы работы', process_sub: 'Четыре понятных шага от идеи до готового сайта.',
      p1_t: 'Обсуждение проекта', p1_d: 'Узнаю о вашем деле, целях и пожеланиях. Согласуем задачи и формат работы.',
      p2_t: 'Разработка дизайна и структуры', p2_d: 'Продумываю структуру страниц и визуальный стиль под ваш бизнес.',
      p3_t: 'Создание и согласование сайта', p3_d: 'Собираю сайт, показываю результат и вношу правки вместе с вами.',
      p4_t: 'Финальная проверка и передача сайта', p4_d: 'Проверяю работу на всех устройствах и передаю готовый сайт вам.',
      reviews_title: 'Отзывы', reviews_sub: 'Публикую только настоящие отзывы клиентов — с их согласия.',
      rev_empty: 'Здесь будет отзыв клиента после завершения проекта.', rev_empty_by: 'Имя · Проект',
      rev_cta: 'Станьте первым клиентом, чей отзыв появится здесь.', rev_cta_link: 'Обсудить проект',
      faq_title: 'Частые вопросы', faq_help_t: 'Остались вопросы?', faq_help_d: 'Напишите мне напрямую — отвечу и подскажу, с чего лучше начать.',
      q1: 'Сколько стоит разработка сайта?', a_q1: 'Стоимость зависит от типа сайта, объёма и сложности. Точную цену называю после обсуждения проекта, до начала работы.',
      q2: 'Сколько времени занимает создание?', a_q2: 'Срок зависит от задачи: лендинг делается быстрее, многостраничный сайт или магазин — дольше. Конкретные сроки согласуем заранее.',
      q3: 'Можно ли заказать индивидуальный дизайн?', a_q3: 'Да. Дизайн разрабатывается под ваш бизнес, а не берётся из готового шаблона.',
      q4: 'Кто оплачивает домен?', a_q4: 'Домен оплачивает заказчик напрямую регистратору. Так он оформляется на вас и остаётся вашим.',
      q5: 'Можно ли самостоятельно обновлять информацию на сайте?', a_q5: 'Это можно предусмотреть при разработке. Обсудим, какие данные вам нужно менять самим, и подберём удобное решение.',
      q6: 'Как происходит передача готового сайта?', a_q6: 'После финальной проверки и вашего согласования я передаю сайт и всё необходимое для работы с ним, и объясняю, как им пользоваться.',
      order_title: 'Заказать сайт', order_sub: 'Заполните форму — подготовленная заявка откроется в WhatsApp или Telegram, останется нажать «Отправить».',
      os1: 'Заполняете короткую форму', os2: 'Заявка открывается в мессенджере', os3: 'Обсуждаем проект и согласуем детали',
      f_name: 'Имя', f_contact: 'Контакт', f_contact_ph: 'Телефон, WhatsApp или @username',
      f_type: 'Тип сайта', f_budget: 'Предполагаемый бюджет', f_budget_ph: 'Например, 150 000 ₸ или «пока не знаю»',
      f_desc: 'Описание проекта', f_desc_ph: 'Чем занимаетесь и какой сайт нужен',
      f_wish: 'Дополнительные пожелания', f_wish_ph: 'Примеры сайтов, сроки, цвета — всё, что важно',
      send_wa: 'Отправить в WhatsApp', send_tg: 'Отправить в Telegram',
      form_note: 'Для Telegram текст заявки также копируется в буфер обмена — при необходимости вставьте его в чат.',
      err_required: 'Пожалуйста, заполните имя, контакт и описание проекта.',
      toast_copied: 'Текст заявки скопирован',
      msg_title: 'Здравствуйте! Хочу заказать сайт.', msg_name: 'Имя', msg_contact: 'Контакт', msg_type: 'Тип сайта', msg_desc: 'Описание проекта', msg_budget: 'Бюджет', msg_wish: 'Пожелания', msg_none: 'не указан',
      contacts_title: 'Контакты', contacts_sub: 'Напишите — обсудим ваш проект и подберём подходящее решение.',
      c_wa: 'WhatsApp', to_top: 'Наверх ↑'
    },
    en: {
      city: 'Almaty', close: 'Close',
      menu_open: 'Open menu', menu_close: 'Close menu', menu_label: 'Menu',
      fab_wa: 'Chat on WhatsApp', fab_tg: 'Open Telegram',
      nav_home: 'Home', nav_projects: 'Projects', nav_services: 'Services', nav_advantages: 'Advantages',
      nav_process: 'Process', nav_reviews: 'Reviews', nav_faq: 'FAQ', nav_order: 'Order a website', nav_contacts: 'Contacts',
      hero_eyebrow: 'Web development · Almaty',
      hero_title: 'I build websites that represent your business with dignity',
      hero_text: 'I develop modern websites for businesses and personal brands. Thoughtful design, clear structure and attention to every detail.',
      hero_cta_wa: 'Contact on WhatsApp', hero_cta_tg: 'Message on Telegram',
      hero_btn1: 'View projects', hero_btn2: 'Discuss a project',
      tag1: 'Custom design', tag2: 'Works on every device', tag3: 'Finished site handed over to you',
      projects_title: 'Projects', projects_sub: 'Selected work. Every project is its own story and an individual solution.',
      proj_empty_cat: 'Coming soon', proj_empty_title: 'A project will appear here', proj_empty_desc: 'This section is being filled in. Real work will be published here: with a large screenshot, description, key features and a link to the live site.',
      proj_open: 'Open site',
      proj_cta_big: 'Your site could be <em>right here</em>', proj_cta_text: 'Tell me about your business — we will discuss the task and find a suitable solution.', proj_cta_btn: 'Discuss a project',
      services_title: 'Services', services_sub: 'Development directions. Pricing on request, after we discuss your task.',
      s1_t: 'Landing pages', s1_d: 'One-page sites that present your offer clearly and lead visitors to get in touch.',
      s1_f: 'Well-planned page structure|Contact form|Mobile-friendly layout',
      s2_t: 'Business websites', s2_d: 'Multi-section company sites with a structure designed around your customers.',
      s2_f: 'Several sections and pages|Easy navigation|Consistent brand style',
      s3_t: 'Business card sites', s3_d: 'A concise introduction of a specialist or company: who you are, what you do, how to reach you.',
      s3_f: 'Brief intro to you and your services|Contacts and contact buttons|Clean design',
      s4_t: 'Online stores', s4_d: 'A catalog, a convenient storefront and a clear path from browsing to ordering.',
      s4_f: 'Product catalog|Product cards|Clear path to an order',
      s5_t: 'Custom web projects', s5_d: 'Non-standard tasks and interfaces where ready-made templates fall short.',
      s5_f: 'Built around your task|Unique interface|Discussed before work starts',
      price_label: 'Pricing', price_value: 'on request', price_btn: 'Get a quote',
      adv_title: 'Advantages', adv_sub: 'What you get by working with me directly.',
      a1_t: 'Individual approach', a1_d: 'I study your business and build the site around your goals, not from a ready-made template.',
      a2_t: 'Modern design', a2_d: 'Clean typography, considered proportions and restrained accents.',
      a3_t: 'Works on every device', a3_d: 'The site looks equally neat on a phone, tablet and computer.',
      a4_t: 'Easy navigation', a4_d: 'Visitors find what they need quickly and reach the contact step with ease.',
      a5_t: 'Details discussed up front', a5_d: 'We agree on structure, tasks and expectations in advance, so the result is predictable.',
      a6_t: 'Handover of the finished site', a6_d: 'After the final check, the site is handed over to you with everything you need.',
      process_title: 'Process', process_sub: 'Four clear steps from idea to finished website.',
      p1_t: 'Project discussion', p1_d: 'I learn about your business, goals and wishes. We agree on tasks and the way we work.',
      p2_t: 'Design and structure', p2_d: 'I plan the page structure and a visual style that fits your business.',
      p3_t: 'Building and approval', p3_d: 'I build the site, show you the result and make revisions together with you.',
      p4_t: 'Final check and handover', p4_d: 'I test everything on all devices and hand the finished site over to you.',
      reviews_title: 'Reviews', reviews_sub: 'I publish only genuine client reviews, with their consent.',
      rev_empty: 'A client review will appear here once a project is completed.', rev_empty_by: 'Name · Project',
      rev_cta: 'Become the first client whose review appears here.', rev_cta_link: 'Discuss a project',
      faq_title: 'Frequently asked questions', faq_help_t: 'Still have questions?', faq_help_d: 'Message me directly — I will answer and suggest where to start.',
      q1: 'How much does a website cost?', a_q1: 'The cost depends on the type of site, its scope and complexity. I name the exact price after we discuss the project, before work begins.',
      q2: 'How long does it take?', a_q2: 'It depends on the task: a landing page is quicker, a multi-page site or store takes longer. We agree on specific timing in advance.',
      q3: 'Can I order a custom design?', a_q3: 'Yes. The design is created for your business rather than taken from a ready-made template.',
      q4: 'Who pays for the domain?', a_q4: 'The client pays the registrar directly. That way the domain is registered to you and stays yours.',
      q5: 'Can I update the content myself?', a_q5: 'This can be built in during development. We will discuss what you need to change on your own and choose a convenient solution.',
      q6: 'How is the finished site handed over?', a_q6: 'After the final check and your approval, I hand over the site and everything needed to work with it, and explain how to use it.',
      order_title: 'Order a website', order_sub: 'Fill in the form — a prepared request will open in WhatsApp or Telegram, you only need to press Send.',
      os1: 'You fill in a short form', os2: 'The request opens in a messenger', os3: 'We discuss the project and agree on details',
      f_name: 'Name', f_contact: 'Contact', f_contact_ph: 'Phone, WhatsApp or @username',
      f_type: 'Website type', f_budget: 'Estimated budget', f_budget_ph: 'For example, 150,000 ₸ or "not sure yet"',
      f_desc: 'Project description', f_desc_ph: 'What you do and what kind of site you need',
      f_wish: 'Additional wishes', f_wish_ph: 'Example sites, deadlines, colors — anything important',
      send_wa: 'Send via WhatsApp', send_tg: 'Send via Telegram',
      form_note: 'For Telegram the request text is also copied to your clipboard — paste it into the chat if needed.',
      err_required: 'Please fill in your name, contact and project description.',
      toast_copied: 'Request text copied',
      msg_title: 'Hello! I would like to order a website.', msg_name: 'Name', msg_contact: 'Contact', msg_type: 'Website type', msg_desc: 'Project description', msg_budget: 'Budget', msg_wish: 'Wishes', msg_none: 'not specified',
      contacts_title: 'Contacts', contacts_sub: 'Write to me — we will discuss your project and find a suitable solution.',
      c_wa: 'WhatsApp', to_top: 'Back to top ↑'
    }
  };

  var lang = 'ru';
  try { var saved = localStorage.getItem('df_lang'); if (saved === 'ru' || saved === 'en') lang = saved; } catch (e) {}

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var t = function (k) { return (I18N[lang] && I18N[lang][k]) || I18N.ru[k] || k; };
  var loc = function (v) { return v && typeof v === 'object' && !Array.isArray(v) ? (v[lang] || v.ru || '') : (v || ''); };
  var locList = function (v) { var r = Array.isArray(v) ? v : (v && (v[lang] || v.ru)) || []; return Array.isArray(r) ? r : []; };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-arrow"/></svg>';

  /* ---------- Применение языка ---------- */
  function applyLang() {
    document.documentElement.lang = lang;
    $$('[data-i18n]').forEach(function (el) { el.textContent = t(el.getAttribute('data-i18n')); });
    $$('[data-i18n-ph]').forEach(function (el) { el.setAttribute('placeholder', t(el.getAttribute('data-i18n-ph'))); });
    $$('[data-i18n-aria]').forEach(function (el) { el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria'))); });
    $$('[data-i18n-list]').forEach(function (ul) {
      ul.innerHTML = t(ul.getAttribute('data-i18n-list')).split('|').map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('');
    });
    $$('.lang-btn').forEach(function (b) { b.classList.toggle('active', b.getAttribute('data-lang') === lang); });
    document.title = lang === 'ru' ? 'Мансур • DeepFrame — создание сайтов в Алматы' : 'Mansur • DeepFrame — website development in Almaty';
    renderProjects();
    renderReviews();
  }

  /* ---------- Проекты и отзывы ---------- */
  var MOCK = '<div class="mock"><div class="mock-bar"><i></i><i></i><i></i></div><div class="mock-body"><div class="mock-lines"><b></b><b></b><b></b><i></i></div><div class="mock-pic"></div></div></div>';

  function renderProjects() {
    var grid = $('#projectsGrid');
    var html = '';
    if (PROJECTS.length) {
      PROJECTS.forEach(function (p) {
        var media = p.image ? '<img src="' + esc(p.image) + '" alt="' + esc(loc(p.title)) + '" loading="lazy">' : MOCK;
        var feats = locList(p.features).map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('');
        html += '<article class="project reveal in"><div class="project-media">' + media +
          '<span class="project-badge">' + esc(loc(p.category)) + '</span>' +
          (p.url ? '<span class="project-corner">' + ARROW + '</span>' : '') + '</div>' +
          '<div class="project-info"><h3>' + esc(loc(p.title)) + '</h3><p>' + esc(loc(p.description)) + '</p>' +
          (feats ? '<ul class="features">' + feats + '</ul>' : '') +
          (p.url ? '<a class="btn btn-primary sm" href="' + esc(p.url) + '" target="_blank" rel="noopener">' + esc(t('proj_open')) + ' ↗</a>' : '') +
          '</div></article>';
      });
      // Одиночный проект не растягиваем искусственно — рядом приглашающая карточка
      if (PROJECTS.length % 2 === 1) html += ctaCard();
    } else {
      html += '<article class="project empty reveal in"><div class="project-media">' + MOCK + '<span class="project-badge">' + esc(t('proj_empty_cat')) + '</span></div>' +
        '<div class="project-info"><h3>' + esc(t('proj_empty_title')) + '</h3><p>' + esc(t('proj_empty_desc')) + '</p></div></article>';
      html += ctaCard();
    }
    grid.innerHTML = html;
    bindLinks(grid);
    observeReveal();
  }

  function ctaCard() {
    return '<article class="project project-cta reveal in"><span class="num">+</span><div class="big">' + t('proj_cta_big') + '</div><p>' + esc(t('proj_cta_text')) + '</p>' +
      '<div class="actions"><a class="btn btn-primary" href="#order" data-link>' + esc(t('proj_cta_btn')) + '</a></div></article>';
  }

  function renderReviews() {
    var grid = $('#reviewsGrid');
    var html = '';
    if (REVIEWS.length) {
      REVIEWS.forEach(function (r) {
        html += '<figure class="review reveal in" style="margin:0"><span class="review-q">“</span><blockquote class="review-text" style="margin:0">' + esc(loc(r.text)) + '</blockquote><figcaption class="review-by">' + esc(loc(r.author)) + '</figcaption></figure>';
      });
    } else {
      for (var i = 0; i < 3; i++) {
        html += '<div class="review empty reveal in"><span class="review-q">“</span><p class="review-text">' + esc(t('rev_empty')) + '</p><span class="review-by">' + esc(t('rev_empty_by')) + '</span></div>';
      }
      html += '<p class="reviews-cta">' + esc(t('rev_cta')) + ' <a href="#order" data-link>' + esc(t('rev_cta_link')) + '</a></p>';
    }
    grid.innerHTML = html;
    bindLinks(grid);
  }

  /* ---------- Плавающие кнопки ---------- */
  var floatEl = $('#float');
  var isSmall = function () { return window.matchMedia && window.matchMedia('(max-width: 640px)').matches; };
  var AVOID = 'input,textarea,select,summary,.btn,.help-links a';
  function overlapsControl() {
    if (!isSmall()) return false;
    var r = floatEl.getBoundingClientRect();
    var list = document.querySelectorAll(AVOID);
    for (var i = 0; i < list.length; i++) {
      var b = list[i].getBoundingClientRect();
      if (b.width && b.bottom > r.top - 6 && b.top < r.bottom + 6 && b.right > r.left - 6 && b.left < r.right + 6) return true;
    }
    return false;
  }
  function syncFloat() {
    var menuOpen = menu && menu.classList.contains('open');
    var f = document.activeElement;
    var typing = isSmall() && f && /^(INPUT|TEXTAREA|SELECT)$/.test(f.tagName);
    floatEl.classList.toggle('hide', !!(menuOpen || typing || overlapsControl()));
  }
  var ticking = false;
  function onScrollFloat() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () { ticking = false; syncFloat(); });
  }
  window.addEventListener('scroll', onScrollFloat, { passive: true });
  window.addEventListener('resize', onScrollFloat);
  document.addEventListener('focusin', syncFloat);
  document.addEventListener('focusout', function () { setTimeout(syncFloat, 60); });

  /* ---------- Меню ---------- */
  var menu = $('#menu'), burger = $('#burger'), closeBtn = $('#menuClose'), main = $('main'), lastFocus = null;

  function openMenu() {
    lastFocus = document.activeElement;
    menu.classList.add('open');
    menu.setAttribute('aria-hidden', 'false');
    burger.setAttribute('aria-expanded', 'true');
    document.body.classList.add('locked');
    if (main) main.setAttribute('inert', '');
    syncFloat();
    setTimeout(function () { closeBtn.focus(); }, 50);
  }
  function closeMenu(restore) {
    if (!menu.classList.contains('open')) return;
    menu.classList.remove('open');
    menu.setAttribute('aria-hidden', 'true');
    burger.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('locked');
    if (main) main.removeAttribute('inert');
    if (restore !== false && lastFocus) lastFocus.focus();
    syncFloat();
  }
  burger.addEventListener('click', openMenu);
  closeBtn.addEventListener('click', function () { closeMenu(); });
  document.addEventListener('keydown', function (e) {
    if (!menu.classList.contains('open')) return;
    if (e.key === 'Escape') { closeMenu(); return; }
    if (e.key === 'Tab') {
      var f = $$('a,button', menu).filter(function (n) { return n.offsetParent !== null; });
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* ---------- Плавная прокрутка ---------- */
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function goTo(id) {
    var target = document.getElementById(id);
    if (!target) return;
    closeMenu(false);
    requestAnimationFrame(function () {
      target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
      if (history.replaceState) history.replaceState(null, '', '#' + id);
    });
  }
  function bindLinks(root) {
    $$('a[data-link]', root).forEach(function (a) {
      if (a.__bound) return;
      a.__bound = true;
      a.addEventListener('click', function (e) {
        var href = a.getAttribute('href');
        if (href && href.charAt(0) === '#') { e.preventDefault(); goTo(href.slice(1)); }
      });
    });
  }
  bindLinks(document);

  /* ---------- Язык ---------- */
  $$('.lang-btn').forEach(function (b) {
    b.addEventListener('click', function () {
      lang = b.getAttribute('data-lang');
      try { localStorage.setItem('df_lang', lang); } catch (e) {}
      applyLang();
    });
  });

  /* ---------- Появление при прокрутке ---------- */
  var io = null;
  function observeReveal() {
    if (!('IntersectionObserver' in window) || reduce) { $$('.reveal').forEach(function (el) { el.classList.add('in'); }); return; }
    if (!io) {
      io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
      }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    }
    $$('.reveal:not(.in)').forEach(function (el) { io.observe(el); });
  }

  /* ---------- Форма ---------- */
  var form = $('#orderForm'), errBox = $('#formError'), toastEl = $('#toast'), toastTimer;

  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 2600);
  }

  function buildMessage() {
    var v = function (id) { return form.elements[id].value.trim(); };
    var typeSel = form.elements.type;
    var typeText = typeSel.options[typeSel.selectedIndex].text;
    var none = t('msg_none');
    return [
      t('msg_title'), '',
      t('msg_name') + ': ' + v('name'),
      t('msg_contact') + ': ' + v('contact'),
      t('msg_type') + ': ' + typeText,
      t('msg_budget') + ': ' + (v('budget') || none),
      t('msg_desc') + ': ' + v('desc'),
      t('msg_wish') + ': ' + (v('wish') || none)
    ].join('\n');
  }

  function validate() {
    var ok = true;
    ['name', 'contact', 'desc'].forEach(function (n) {
      var el = form.elements[n];
      var bad = !el.value.trim();
      el.classList.toggle('invalid', bad);
      if (bad) ok = false;
    });
    errBox.hidden = ok;
    errBox.textContent = ok ? '' : t('err_required');
    return ok;
  }

  ['name', 'contact', 'desc'].forEach(function (n) {
    form.elements[n].addEventListener('input', function () { this.classList.remove('invalid'); });
  });

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(function () { return true; }, function () { return false; });
    }
    try {
      var ta = document.createElement('textarea');
      ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      var done = document.execCommand('copy');
      document.body.removeChild(ta);
      return Promise.resolve(done);
    } catch (e) { return Promise.resolve(false); }
  }

  $('#sendWA').addEventListener('click', function () {
    if (!validate()) return;
    window.open(CONTACTS.wa + '?text=' + encodeURIComponent(buildMessage()), '_blank', 'noopener');
  });

  $('#sendTG').addEventListener('click', function () {
    if (!validate()) return;
    var msg = buildMessage();
    copyText(msg).then(function (copied) { if (copied) toast(t('toast_copied')); });
    window.open(CONTACTS.tg + '?text=' + encodeURIComponent(msg), '_blank', 'noopener');
  });

  form.addEventListener('submit', function (e) { e.preventDefault(); });

  /* ---------- Старт ---------- */
  $('#year').textContent = new Date().getFullYear();
  applyLang();
  observeReveal();
  setTimeout(syncFloat, 300);
  if (location.hash && document.getElementById(location.hash.slice(1))) {
    setTimeout(function () { document.getElementById(location.hash.slice(1)).scrollIntoView(); }, 60);
  }
})();
