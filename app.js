(() => {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".navigation");
  if (toggle && nav) {
    const close = () => {
      toggle.setAttribute("aria-expanded", "false");
      nav.classList.remove("open");
    };
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") !== "true";
      toggle.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("open", open);
    });
    nav.addEventListener("click", e => { if (e.target.closest("a")) close(); });
    document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
    window.matchMedia("(min-width: 601px)").addEventListener("change", e => { if (e.matches) close(); });
  }
  const meter = document.querySelector("#hero-meter");
  if (meter) {
    for (let i = 0; i < 24; i++) {
      const bar = document.createElement("i");
      bar.style.animationDelay = `${-(i % 7) * .17}s`;
      bar.style.animationDuration = `${.55 + (i % 5) * .12}s`;
      bar.style.height = `${5 + Math.abs(Math.sin(i * 1.7)) * 13}px`;
      meter.appendChild(bar);
    }
  }
  const visual = document.querySelector(".hero-visual");
  if (visual && !reduced.matches && window.matchMedia("(pointer: fine)").matches) {
    visual.addEventListener("pointermove", e => {
      const r = visual.getBoundingClientRect();
      visual.style.setProperty("--px", `${((e.clientX-r.left)/r.width-.5)*8}px`);
      visual.style.setProperty("--py", `${((e.clientY-r.top)/r.height-.5)*8}px`);
    });
    visual.addEventListener("pointerleave", () => {
      visual.style.setProperty("--px", "0px");
      visual.style.setProperty("--py", "0px");
    });
  }
  const reveals = [...document.querySelectorAll(".reveal")];
  if ("IntersectionObserver" in window && !reduced.matches) {
    document.documentElement.classList.add("js-ready");
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    }, { threshold: .08 });
    reveals.forEach(el => observer.observe(el));
  }
})();
