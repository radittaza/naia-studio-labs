/* =========================================================
   KARTU PROYEK + GALERI FOTO OTOMATIS (slide ke bawah)
   Data proyek ada di js/projects-data.js
   ========================================================= */
(function () {
  const INTERVAL = 1200; // jeda antar foto (ms)
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const extIcon =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7M9 7h8v8"/></svg>';

  // Inisial untuk logo cadangan, mis. "PT. Mahkota Pamaton Jaya" → "MPJ"
  function initials(name) {
    return name
      .replace(/^(PT|CV|UD|PD)\.?\s+/i, "")
      .split(/\s+/)
      .map((w) => w[0])
      .join("")
      .slice(0, 3)
      .toUpperCase();
  }

  function clientRow(c) {
    if (!c || !c.name) return "";
    const mono = `<span class="c-mono">${initials(c.name)}</span>`;
    const logo = c.logo
      ? `<img src="${c.logo}" alt="Logo ${c.name}" loading="lazy" onerror="this.replaceWith(Object.assign(document.createElement('span'),{className:'c-mono',textContent:'${initials(c.name)}'}))" />`
      : mono;
    return `
      <div class="client">
        <span class="c-label">Klien</span>
        <span class="c-logo">${logo}</span>
        <span class="c-name">${c.name}</span>
      </div>`;
  }

  function card(p) {
    const imgs = p.images || [];
    const gallery = imgs
      .map((src, i) => `<img src="${src}" alt="${p.title} — foto ${i + 1}" loading="${i === 0 ? "eager" : "lazy"}" class="${i === 0 ? "is-active" : ""}" />`)
      .join("");
    const dots = imgs.length > 1
      ? `<div class="g-dots">${imgs.map((_, i) => `<button type="button" aria-label="Foto ${i + 1}" class="${i === 0 ? "on" : ""}"></button>`).join("")}</div>`
      : "";
    // Ada demoUrl → "Lihat Demo". Kosong → "Minta demo" lewat WhatsApp.
    const waText = encodeURIComponent(`Halo Naia Studio Labs, saya ingin melihat demo proyek "${p.title}".`);
    const demo = p.demoUrl
      ? `<a class="btn btn-primary btn-demo" href="${p.demoUrl}" target="_blank" rel="noopener">Lihat Demo ${extIcon}</a>`
      : `<a class="btn btn-demo is-request" href="https://wa.me/${CONFIG.whatsapp}?text=${waText}" target="_blank" rel="noopener">Minta demo via WhatsApp</a>`;

    return `
      <article class="proj">
        <div class="proj-visual gallery">
          ${p.badge ? `<span class="badge">${p.badge}</span>` : ""}
          ${gallery}
          ${dots}
        </div>
        <div class="proj-body">
          ${clientRow(p.client)}
          <small>${p.category}</small>
          <h3>${p.title}</h3>
          <p>${p.desc}</p>
          <div class="tags">${p.tags.map((t) => `<span>${t}</span>`).join("")}</div>
          <div class="proj-actions">${demo}</div>
        </div>
      </article>`;
  }

  const cta = `
    <article class="proj cta-card">
      <span class="eyebrow">Slot berikutnya</span>
      <h3>Proyekmu bisa ada di sini.</h3>
      <p>Ceritakan ide atau masalah bisnismu — kita cari solusi web yang paling pas.</p>
      <a href="#kontak" class="btn btn-primary">Mulai diskusi <span class="arr">→</span></a>
    </article>`;

  const list = document.getElementById("projectList");
  list.innerHTML = PROJECTS.map(card).join("") + cta;
  if (window.Carousel) Carousel.refresh(list);

  /* ---------- Galeri: foto baru masuk dari atas, foto lama turun ---------- */
  function setupGallery(g, delay) {
    const imgs = [...g.querySelectorAll("img")];
    const dots = [...g.querySelectorAll(".g-dots button")];
    if (imgs.length < 2) return;
    let idx = 0, timer = null, visible = false, hover = false;

    function go(next) {
      if (next === idx) return;
      const cur = imgs[idx], nxt = imgs[next];
      // posisikan foto baru di atas tanpa animasi
      nxt.classList.add("no-anim");
      nxt.classList.remove("is-leave", "is-active");
      void nxt.offsetHeight;
      nxt.classList.remove("no-anim");
      // animasi: lama turun, baru masuk dari atas
      cur.classList.remove("is-active");
      cur.classList.add("is-leave");
      nxt.classList.add("is-active");
      dots.forEach((d, i) => d.classList.toggle("on", i === next));
      idx = next;
    }

    function tick() { go((idx + 1) % imgs.length); }
    function start() {
      if (reduceMotion || timer || !visible || hover || document.hidden) return;
      timer = setInterval(tick, INTERVAL);
    }
    function stop() { clearInterval(timer); timer = null; }

    dots.forEach((d, i) => d.addEventListener("click", () => { stop(); go(i); start(); }));
    const cardEl = g.closest(".proj");
    cardEl.addEventListener("mouseenter", () => { hover = true; stop(); });
    cardEl.addEventListener("mouseleave", () => { hover = false; start(); });
    document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));

    // hanya berjalan saat kartu terlihat di layar
    new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) setTimeout(start, delay); else stop();
    }, { threshold: 0.4 }).observe(g);
  }

  list.querySelectorAll(".gallery").forEach((g, i) => setupGallery(g, (i % 3) * 700));
})();
