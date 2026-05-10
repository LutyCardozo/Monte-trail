document.addEventListener("DOMContentLoaded", () => {
  const items = document.querySelectorAll(".reveal");
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) e.target.classList.add("is-visible");
    });
  }, { threshold: 0.18 });
  items.forEach((el) => io.observe(el));

  const header = document.querySelector("header");
  const toggle = header?.querySelector(".nav-toggle");
  const menu = header?.querySelector("#site-menu");
  if (toggle && menu) {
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
    toggle.addEventListener("click", () => isOpen() ? close() : open());
    links.forEach(a => a.addEventListener("click", close));
  }
});