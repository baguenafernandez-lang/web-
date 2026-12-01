const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

// Menú móvil
(() => {
  const btn = document.querySelector(".nav-toggle");
  const nav = document.getElementById("nav");
  if (!btn || !nav) return;
  const set = (open) => {
    btn.setAttribute("aria-expanded", String(open));
    btn.setAttribute("aria-label", open ? btn.dataset.close : btn.dataset.open);
    nav.classList.toggle("open", open);
  };
  btn.dataset.open = btn.getAttribute("aria-label");
  btn.dataset.close = document.documentElement.lang === "ca" ? "Tancar menú" : "Cerrar menú";
  btn.addEventListener("click", () => set(btn.getAttribute("aria-expanded") !== "true"));
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) set(false); });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && nav.classList.contains("open")) { set(false); btn.focus(); } });
})();

// Cabecera más sólida al bajar
(() => {
  const header = document.querySelector(".site-header");
  if (!header) return;
  let ticking = false;
  const update = () => { ticking = false; header.classList.toggle("scrolled", scrollY > 12); };
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  update();
})();

// Preseleccionar servicio con ?servicio=boda|deporte|fallas|concierto|fiesta
(() => {
  const key = new URLSearchParams(location.search).get("servicio");
  if (!key) return;
  document.querySelectorAll('select[name="servicio"] option').forEach((o) => {
    if (o.dataset.key === key) o.selected = true;
  });
})();

// Envío del formulario sin salir de la página (si falla, se muestra el email)
document.querySelectorAll("form[data-ajax]").forEach((form) => {
  form.addEventListener("submit", async (e) => {
    if (!window.fetch) return;
    e.preventDefault();
    if (form.querySelector('[name="_honey"]').value) return;
    form.classList.add("sending");
    const err = form.querySelector(".form-error");
    err.hidden = true;
    try {
      const res = await fetch(form.action.replace("formsubmit.co/", "formsubmit.co/ajax/"), {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || String(data.success) === "false") throw new Error(data.message || res.status);
      location.href = form.querySelector('[name="_next"]').value;
    } catch (_) {
      form.classList.remove("sending");
      err.hidden = false;
    }
  });
});

// Visor de fotos: se abre desde la miniatura y vuelve a ella al cerrar; en táctil la foto sigue al dedo
(() => {
  const dlg = document.querySelector("dialog.lightbox");
  if (!dlg || !dlg.showModal) return;
  // La etiqueta de la foto se crea al cargar (sin src vacío en el HTML)
  const img = dlg.querySelector("img") || dlg.insertBefore(Object.assign(document.createElement("img"), { alt: "" }), dlg.querySelector(".lb-next"));
  const cap = dlg.querySelector(".lb-caption");
  let items = [], i = 0, opener = null;

  const thumbOf = (a) => a.querySelector("img");

  const fit = (thumb) => {
    const r = thumb.naturalWidth / thumb.naturalHeight || 1.5;
    const maxW = innerWidth * 0.92, maxH = innerHeight * 0.84;
    const w = Math.min(maxW, maxH * r);
    img.style.width = `${w}px`;
    img.style.height = `${w / r}px`;
  };

  const load = (a) => {
    const t = thumbOf(a);
    img.src = t.currentSrc || t.src; // primero la miniatura (instantánea), luego la grande
    img.alt = t.alt;
    cap.textContent = t.alt;
    fit(t);
    const big = new Image();
    big.onload = () => { if (items[i] === a) img.src = a.href; };
    big.src = a.href;
  };

  // Transformación que lleva la foto grande al sitio de la miniatura
  const toThumb = (thumb) => {
    const a = thumb.getBoundingClientRect();
    const b = img.getBoundingClientRect();
    if (!a.width || !b.width) return null;
    const dx = a.left + a.width / 2 - (b.left + b.width / 2);
    const dy = a.top + a.height / 2 - (b.top + b.height / 2);
    const s = Math.max(a.width / b.width, a.height / b.height);
    return `translate(${dx}px, ${dy}px) scale(${s})`;
  };
  const visible = (el) => { const r = el.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; };

  const show = (n, dir = 0) => {
    i = (n + items.length) % items.length;
    load(items[i]);
    if (dir && !reduceMotion) {
      img.animate([{ opacity: 0, transform: `translateX(${dir * 48}px)` }, { opacity: 1, transform: "none" }],
        { duration: 420, easing: EASE });
    }
  };

  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[data-lightbox]");
    if (!a) return;
    e.preventDefault();
    opener = a;
    items = [...a.closest("[data-gallery]").querySelectorAll("a[data-lightbox]")];
    show(items.indexOf(a));
    dlg.showModal();
    if (reduceMotion) return;
    const from = toThumb(thumbOf(a));
    if (from) img.animate([{ transform: from, borderRadius: "10px" }, { transform: "none", borderRadius: "6px" }], { duration: 560, easing: EASE });
  });

  // Cierre por el mismo camino: vuelve a la miniatura de la foto que se está viendo
  const close = () => {
    if (dlg.classList.contains("closing")) return;
    const thumb = items[i] && thumbOf(items[i]);
    let finished = false;
    const done = () => {
      if (finished) return;
      finished = true;
      dlg.classList.remove("closing");
      dlg.close();
      (items[i] || opener)?.focus({ preventScroll: true });
    };
    if (reduceMotion) { done(); return; }
    dlg.classList.add("closing");
    const to = thumb && visible(thumb) ? toThumb(thumb) : null;
    const frames = to
      ? [{ transform: img.style.transform || "none" }, { transform: to, borderRadius: "10px" }]
      : [{ transform: img.style.transform || "none", opacity: 1 }, { transform: "scale(0.94)", opacity: 0 }];
    const ms = to ? 420 : 260;
    img.animate(frames, { duration: ms, easing: to ? EASE : "ease-in", fill: "forwards" }).onfinish = done;
    setTimeout(done, ms + 200); // por si el navegador pausa las animaciones (pestaña en segundo plano)
  };

  dlg.querySelector(".lb-close").addEventListener("click", close);
  dlg.querySelector(".lb-prev").addEventListener("click", () => show(i - 1, -1));
  dlg.querySelector(".lb-next").addEventListener("click", () => show(i + 1, 1));
  dlg.addEventListener("click", (e) => { if (e.target === dlg) close(); });
  dlg.addEventListener("cancel", (e) => { e.preventDefault(); close(); });
  dlg.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") show(i + 1, 1);
    if (e.key === "ArrowLeft") show(i - 1, -1);
  });

  // Arrastre: la foto sigue al dedo 1:1; al soltar se proyecta la inercia para decidir si cambia de foto
  let drag = null;
  const project = (v) => (v / 1000) * 0.99 / (1 - 0.99);
  img.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    img.setPointerCapture(e.pointerId);
    drag = { x0: e.clientX, y0: e.clientY, dx: 0, dy: 0, hist: [[e.clientX, e.clientY, e.timeStamp]] };
  });
  img.addEventListener("pointermove", (e) => {
    if (!drag) return;
    drag.dx = e.clientX - drag.x0;
    drag.dy = e.clientY - drag.y0;
    drag.hist.push([e.clientX, e.clientY, e.timeStamp]);
    if (drag.hist.length > 5) drag.hist.shift();
    const down = Math.max(0, drag.dy);
    if (Math.abs(drag.dx) > Math.abs(drag.dy)) img.style.transform = `translateX(${drag.dx}px)`;
    else img.style.transform = `translateY(${down}px) scale(${1 - Math.min(down / 1600, 0.15)})`;
  });
  const release = (e) => {
    if (!drag) return;
    const [x1, y1, t1] = drag.hist[0];
    const dt = Math.max(16, e.timeStamp - t1);
    const vx = ((e.clientX - x1) / dt) * 1000, vy = ((e.clientY - y1) / dt) * 1000;
    const horizontal = Math.abs(drag.dx) > Math.abs(drag.dy);
    const px = drag.dx + project(vx), py = drag.dy + project(vy);
    const current = img.style.transform;
    const moved = Math.hypot(drag.dx, drag.dy) > 8;
    drag = null;
    if (!moved) { img.style.transform = ""; return; }
    if (!horizontal && py > innerHeight * 0.2) { close(); return; } // cierra desde donde está la foto
    img.style.transform = "";
    if (horizontal && Math.abs(px) > innerWidth * 0.25) { show(px < 0 ? i + 1 : i - 1, px < 0 ? 1 : -1); return; }
    if (!reduceMotion) img.animate([{ transform: current }, { transform: "none" }], { duration: 380, easing: EASE });
  };
  img.addEventListener("pointerup", release);
  img.addEventListener("pointercancel", release);

  addEventListener("resize", () => { if (dlg.open && items[i]) fit(thumbOf(items[i])); });
  dlg.addEventListener("close", () => {
    img.getAnimations().forEach((a) => a.cancel());
    img.removeAttribute("src");
    img.style.transform = "";
  });
})();
