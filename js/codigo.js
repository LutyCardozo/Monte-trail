// =============================
// ROTADOR DE PALABRAS HERO
// =============================
(function () {
  const palabras = ["TRAIL RUNNING", "NATURALEZA", "COMUNIDAD", "DESAFÍO"];
  const el = document.getElementById("rotating-text");
  if (!el) return;

  let i = 0;
  setInterval(() => {
    el.classList.add("out");
    setTimeout(() => {
      i = (i + 1) % palabras.length;
      el.textContent = palabras[i];
      el.classList.remove("out");
    }, 450);
  }, 2800);
})();

// =============================
// REVEAL ON SCROLL
// =============================
document.addEventListener("DOMContentLoaded", () => {
  const revealEls = document.querySelectorAll(".reveal, [data-reveal]");
  if (!revealEls.length) return;

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        entry.target.classList.add("is-in");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });

  revealEls.forEach((el) => io.observe(el));
});

// =============================
// FOOTER helpers + Netlify form
// =============================
document.addEventListener("DOMContentLoaded", () => {
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  const jump = document.querySelector(".footer__jump");
  const form = document.getElementById("contact-form");
  if (jump && form) {
    jump.addEventListener("click", () => form.scrollIntoView({ behavior: "smooth", block: "start" }));
  }

  if (form) {
    const status = document.getElementById("form-status");
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (status) status.textContent = "Enviando…";

      const formData = new FormData(form);
      if (!formData.get("form-name")) formData.set("form-name", form.getAttribute("name") || "inscripcion");

      try {
        await fetch("/", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams([...formData]).toString(),
        });
        form.reset();
        if (status) status.textContent = "¡Gracias! Te contactaremos con más información.";
      } catch (err) {
        if (status) status.textContent = "Ups, algo salió mal. Probá nuevamente.";
      }
    });
  }
});

// =============================
// Ripple en botones
// =============================
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".btn, .projects-btn").forEach((btn) => {
    const setVars = (e) => {
      const r = btn.getBoundingClientRect();
      const x = (e.clientX ?? (r.left + r.width / 2)) - r.left;
      const y = (e.clientY ?? (r.top + r.height / 2)) - r.top;
      btn.style.setProperty("--x", `${x}px`);
      btn.style.setProperty("--y", `${y}px`);
    };
    btn.addEventListener("pointermove", setVars);
    btn.addEventListener("pointerenter", setVars);
    btn.addEventListener("focus", () => {
      btn.style.setProperty("--x", "50%");
      btn.style.setProperty("--y", "50%");
    });
  });
});

// =============================
// Menú hamburguesa
// =============================
document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector("header");
  const toggle = header?.querySelector(".nav-toggle");
  const menu = header?.querySelector("#site-menu");
  if (!toggle || !menu) return;

  const links = menu.querySelectorAll("a");
  const open = () => {
    document.documentElement.classList.add("nav-open");
    document.body.classList.add("no-scroll");
    toggle.setAttribute("aria-expanded", "true");
  };
  const close = () => {
    document.documentElement.classList.remove("nav-open");
    document.body.classList.remove("no-scroll");
    toggle.setAttribute("aria-expanded", "false");
  };
  const isOpen = () => document.documentElement.classList.contains("nav-open");

  toggle.addEventListener("click", () => (isOpen() ? close() : open()));
  links.forEach((a) => a.addEventListener("click", close));
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && isOpen()) close();
  });
});

// =============================
// Rotación de imágenes del hero
// =============================
document.addEventListener("DOMContentLoaded", () => {
  const box = document.querySelector(".hero-right");
  if (!box) return;

  const imgs = Array.from(box.querySelectorAll("img"));
  if (imgs.length <= 1) return;

  let i = imgs.findIndex((img) => img.classList.contains("active"));
  if (i < 0) {
    i = 0;
    imgs[0].classList.add("active");
  }

  setInterval(() => {
    imgs[i].classList.remove("active");
    i = (i + 1) % imgs.length;
    imgs[i].classList.add("active");
  }, 3000);
});

// =============================
// Carrusel de distancias
// =============================
document.addEventListener("DOMContentLoaded", () => {
  const carousel = document.querySelector("#distancias .projects-carousel");
  const track = document.querySelector("#distancias .projects-track");
  const prev = document.querySelector("#distancias .carousel-arrow.left");
  const next = document.querySelector("#distancias .carousel-arrow.right");
  if (!carousel || !track || !prev || !next) return;

  const cards = track.querySelectorAll(".project-card");
  if (!cards.length) return;

  const getVisible = () => {
    const v = parseInt(getComputedStyle(carousel).getPropertyValue("--visible"), 10);
    return Number.isFinite(v) ? v : 3;
  };
  const getStep = () => {
    const gap = parseFloat(getComputedStyle(track).gap) || 0;
    return cards[0].getBoundingClientRect().width + gap;
  };
  const maxScroll = () => getStep() * Math.max(0, cards.length - getVisible());

  next.addEventListener("click", () => {
    const step = getStep();
    const max = maxScroll();
    const current = track.scrollLeft;
    if (current >= max - 5) track.scrollTo({ left: 0, behavior: "smooth" });
    else track.scrollBy({ left: step, behavior: "smooth" });
  });

  prev.addEventListener("click", () => {
    const step = getStep();
    const max = maxScroll();
    const current = track.scrollLeft;
    if (current <= 5) track.scrollTo({ left: max, behavior: "smooth" });
    else track.scrollBy({ left: -step, behavior: "smooth" });
  });
});

window.addEventListener("load", () => {
  const wa = document.querySelector(".whatsapp-fab");
  if (!wa) return;
  wa.classList.add("is-pulsing");
  setTimeout(() => wa.classList.remove("is-pulsing"), 1600);
});
