/* ==========================================================
   BLACK BARBER — script.js
   ----------------------------------------------------------
   ВАЖНО: замените номер WhatsApp на реальный (ниже, в CONFIG).
   Формат: только цифры, с кодом страны, без "+" и пробелов.
   Пример для Казахстана: 77001234567
   ========================================================== */

const CONFIG = {
  // ДЕМО-НОМЕР. Замените на реальный номер барбершопа.
  whatsappNumber: "77000000000",
  // Сообщение для кнопок «Написать в WhatsApp» (без формы)
  generalMessage: "Здравствуйте! Хочу записаться в BLACK BARBER.",
};

document.addEventListener("DOMContentLoaded", () => {
  document.documentElement.classList.remove("no-js");

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  const header = $("#header");
  const burger = $("#burger");
  const nav = $("#nav");

  /* ---------- Ссылки WhatsApp ---------- */
  const waLink = (text) =>
    `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;

  $$(".js-whatsapp").forEach((a) => {
    a.href = waLink(CONFIG.generalMessage);
  });

  /* ---------- Реальные фото вместо заглушек ----------
     Если файл из data-photo существует — он подставляется как фон,
     а подпись «демо» скрывается. Если файла нет — остаётся заглушка. */
  $$("[data-photo]").forEach((el) => {
    const src = el.dataset.photo;
    const img = new Image();
    img.onload = () => {
      el.style.setProperty("--photo", `url("${src}")`);
      el.classList.remove("is-demo");
    };
    img.src = src;
  });

  /* ---------- Мобильное меню ---------- */
  const setMenu = (open) => {
    burger.classList.toggle("is-open", open);
    nav.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Закрыть меню" : "Открыть меню");
    document.body.classList.toggle("menu-open", open);
  };

  burger.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
  $$(".nav a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  window.addEventListener("resize", () => {
    if (window.innerWidth > 900) setMenu(false);
  });

  /* ---------- Шапка при прокрутке + параллакс героя ---------- */
  const heroBg = $(".hero__bg");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let ticking = false;

  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle("is-scrolled", y > 40);
    if (heroBg && !reduceMotion && y < window.innerHeight) {
      heroBg.style.transform = `translate3d(0, ${y * 0.25}px, 0)`;
    }
    ticking = false;
  };
  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        requestAnimationFrame(onScroll);
        ticking = true;
      }
    },
    { passive: true }
  );
  onScroll();

  /* ---------- Плавное появление блоков ---------- */
  const reveals = $$(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  /* ---------- Подсветка активного пункта меню ---------- */
  const navLinks = $$(".nav__link");
  const sections = navLinks
    .map((link) => $(link.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            navLinks.forEach((l) =>
              l.classList.toggle("is-active", l.getAttribute("href") === `#${entry.target.id}`)
            );
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => spy.observe(s));
  }

  /* ---------- Выбор услуги из карточки ---------- */
  const serviceSelect = $("#service");
  $$("[data-service]").forEach((btn) => {
    btn.addEventListener("click", () => {
      serviceSelect.value = btn.dataset.service;
      clearError(serviceSelect);
      $("#booking").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
      setTimeout(() => $("#name").focus({ preventScroll: true }), 700);
    });
  });

  /* ---------- Форма записи ---------- */
  const form = $("#bookingForm");
  const nameInput = $("#name");
  const phoneInput = $("#phone");

  const errorEl = (input) => $(`[data-error-for="${input.id}"]`);
  const showError = (input, msg) => {
    input.closest(".field").classList.add("has-error");
    errorEl(input).textContent = msg;
  };
  function clearError(input) {
    input.closest(".field").classList.remove("has-error");
    errorEl(input).textContent = "";
  }

  [serviceSelect, nameInput, phoneInput].forEach((input) => {
    input.addEventListener("input", () => clearError(input));
    input.addEventListener("change", () => clearError(input));
  });

  // Мягкое форматирование телефона: оставляем цифры и ведущий «+»
  phoneInput.addEventListener("input", () => {
    phoneInput.value = phoneInput.value.replace(/[^\d+\s()-]/g, "");
  });

  const validate = () => {
    let ok = true;

    if (!serviceSelect.value) {
      showError(serviceSelect, "Выберите услугу");
      ok = false;
    }

    const name = nameInput.value.trim();
    if (name.length < 2) {
      showError(nameInput, "Введите имя (минимум 2 символа)");
      ok = false;
    }

    const digits = phoneInput.value.replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 15) {
      showError(phoneInput, "Введите корректный номер телефона");
      ok = false;
    }

    return ok;
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validate()) {
      const firstBad = $(".has-error input, .has-error select", form);
      if (firstBad) firstBad.focus();
      return;
    }

    const wish = $("#wish").value.trim();
    const lines = [
      "Здравствуйте! Хочу записаться в BLACK BARBER.",
      "",
      `Услуга: ${serviceSelect.value}`,
      `Имя: ${nameInput.value.trim()}`,
      `Телефон: ${phoneInput.value.trim()}`,
    ];
    if (wish) lines.push(`Желаемое время: ${wish}`);

    window.open(waLink(lines.join("\n")), "_blank", "noopener");
  });

  /* ---------- Галерея: лайтбокс ---------- */
  const lightbox = $("#lightbox");
  const lbPhoto = $("#lightboxPhoto");
  const lbCap = $("#lightboxCap");
  let lastFocus = null;

  const openLightbox = (item) => {
    const photo = $(".photo", item);
    lastFocus = item;

    lbPhoto.style.setProperty("--photo", photo.style.getPropertyValue("--photo") || "none");
    lbPhoto.classList.toggle("is-demo", photo.classList.contains("is-demo"));
    lbPhoto.dataset.label = photo.dataset.label || "";
    lbCap.textContent = item.dataset.caption || "";

    lightbox.hidden = false;
    document.body.classList.add("lightbox-open");
    $("#lightboxClose").focus();
  };

  const closeLightbox = () => {
    lightbox.hidden = true;
    document.body.classList.remove("lightbox-open");
    if (lastFocus) lastFocus.focus();
  };

  $$(".gallery__item").forEach((item) =>
    item.addEventListener("click", () => openLightbox(item))
  );
  $("#lightboxClose").addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (!lightbox.hidden) closeLightbox();
    else if (nav.classList.contains("is-open")) setMenu(false);
  });

  /* ---------- Год в подвале ---------- */
  const year = $("#year");
  if (year) year.textContent = new Date().getFullYear();
});
