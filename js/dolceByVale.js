// ===============================
// Dolce by Vale — Animaciones
// ===============================

document.addEventListener("DOMContentLoaded", () => {
  // 1) Reveal on scroll (IntersectionObserver)
  const items = document.querySelectorAll(".reveal");
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("is-visible"); });
  }, { threshold: 0.18 });
  items.forEach((el) => io.observe(el));

  // 2) Parallax sutil en imágenes grandes

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!prefersReduced && parallax.length) {
    const onScroll = () => {
      const y = window.scrollY || window.pageYOffset;
      parallax.forEach((img) => {
        // efecto muy sutil
        img.style.transform = `translateY(${(y * -0.06)}px) scale(1.02)`;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  // 3) (Opcional) Animación inicial del título si existe GSAP
  if (window.gsap) {
    gsap.from(".title-xl", { y: 80, opacity: 0, duration: 1.1, ease: "power3.out", delay: 0.2 });
    gsap.from(".lead", { y: 40, opacity: 0, duration: 0.9, ease: "power2.out", delay: 0.6 });
  }

  // 4) Micro-hover en botón (onda radial)
  const btn = document.querySelector(".btn");
  if (btn) {
    btn.style.position = "relative";
    btn.style.overflow = "hidden";
    btn.addEventListener("mousemove", (e) => {
      const r = btn.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      btn.style.setProperty("--x", `${x}px`);
      btn.style.setProperty("--y", `${y}px`);
    });
    // estilo inline para no depender de otro CSS
    const after = document.createElement("style");
    after.textContent = `
        .btn::after{
          content:""; position:absolute; top:var(--y); left:var(--x);
          transform:translate(-50%,-50%); width:0; height:0;
          background: rgba(255,255,255,.22); border-radius:50%;
          pointer-events:none; transition:width .35s ease,height .35s ease;
        }
        .btn:hover::after{ width:220%; height:220%; }
      `;
    document.head.appendChild(after);
  }
});