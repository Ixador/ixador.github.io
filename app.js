(() => {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const copy = document.querySelector("[data-copy-page]");
  if (copy) {
    copy.hidden = false;
    copy.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(window.location.href);
        document.querySelector("[data-copy-status]").textContent = "Ссылка на страницу скопирована.";
      } catch {
        window.prompt("Скопируй ссылку на страницу", window.location.href);
      }
    });
  }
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
    window.matchMedia("(min-width: 761px)").addEventListener("change", e => { if (e.matches) close(); });
  }
  const search = document.querySelector("#catalog-search");
  const filters = [...document.querySelectorAll("[data-filter]")];
  const projects = [...document.querySelectorAll("[data-project]")];
  if (search && projects.length) {
    let active = "all";
    const update = () => {
      const query = search.value.trim().toLocaleLowerCase("ru");
      let count = 0;
      projects.forEach(project => {
        const matches = (active === "all" || project.dataset.project === active)
          && (!query || project.dataset.keywords.toLocaleLowerCase("ru").includes(query));
        project.hidden = !matches;
        if (matches) count++;
      });
      document.querySelector("#catalog-status").textContent = count
        ? `Показано проектов · ${count}` : "Ничего не найдено. Попробуй изменить запрос.";
    };
    filters.forEach(button => button.addEventListener("click", () => {
      active = button.dataset.filter;
      filters.forEach(b => b.setAttribute("aria-pressed", String(b === button)));
      update();
    }));
    search.addEventListener("input", update);
    update();
  }
  const preview = document.querySelector("#app-preview");
  const previewButtons = [...document.querySelectorAll("[data-preview]")];
  if (preview) {
    const products = {
      dj: ["studio-preview.png", "Интерфейс DJ PROSTITUTKI", "DJ PROSTITUTKI · Студия для сведения"],
      downloader: ["downloader-preview.png", "Интерфейс Music Downloader", "Music Downloader · Поиск и загрузка музыки"]
    };
    let revision = 0;
    previewButtons.forEach(button => button.addEventListener("click", () => {
      const key = button.dataset.preview;
      const product = products[key];
      if (!product || button.getAttribute("aria-pressed") === "true") return;
      const current = ++revision;
      previewButtons.forEach(b => b.setAttribute("aria-pressed", String(b === button)));
      const image = new Image();
      image.onload = () => {
        if (current !== revision) return;
        preview.src = product[0];
        preview.alt = product[1];
        document.querySelector("#preview-caption").textContent = product[2];
        preview.classList.remove("changing");
      };
      image.onerror = () => preview.classList.remove("changing");
      if (!reduced.matches) preview.classList.add("changing");
      image.src = product[0];
    }));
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
