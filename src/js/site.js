// Web de Álvaro Bàguena. Mejoras progresivas: sin este archivo todo funciona
// (las fotos se ven, los enlaces abren la foto grande y el formulario se envía).
(() => {
  "use strict";
  const reducido = matchMedia("(prefers-reduced-motion: reduce)");
  const EASE = "cubic-bezier(.2, 0, 0, 1)";

  // ---------------------------------------------------------------- Revelado
  const revelar = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reducido.matches) {
    const io = new IntersectionObserver((entradas) => {
      for (const e of entradas) if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
    }, { rootMargin: "0px 0px -6% 0px" });
    revelar.forEach((el) => io.observe(el));
  } else revelar.forEach((el) => el.classList.add("is-in"));

  // ---------------------------------------------------------------- Ratón: cursor «Ver» y vista previa
  // Solo con ratón y sin «reducir movimiento». Decorativos: no cambian qué se puede hacer.
  const raton = matchMedia("(hover: hover) and (pointer: fine)");
  if (raton.matches && !reducido.matches) iniciarRaton();

  function iniciarRaton() {
    const objetivos = "a[data-visor], .photo-link";
    const cursor = document.createElement("div");
    cursor.className = "cursor";
    cursor.setAttribute("aria-hidden", "true");
    cursor.innerHTML = `<span>${document.body.dataset.ver || ""}</span>`;
    document.body.append(cursor);

    const previa = document.querySelector(".previa");
    const fotosPrevia = previa ? [...previa.querySelectorAll(".previa-foto")] : [];
    const anchoPrevia = matchMedia("(min-width: 60em)");

    // Posición objetivo (ratón) y posición pintada, que lo sigue con suavidad
    let mx = -200, my = -200, cx = mx, cy = my, px = mx, py = my;
    let escala = 0, escalaObj = 0, previaActiva = -1, corriendo = false;

    function paso() {
      cx += (mx - cx) * 0.22; cy += (my - cy) * 0.22;
      px += (mx - px) * 0.12; py += (my - py) * 0.12;
      escala += (escalaObj - escala) * 0.2;
      cursor.style.setProperty("--x", cx.toFixed(1) + "px");
      cursor.style.setProperty("--y", cy.toFixed(1) + "px");
      cursor.style.setProperty("--s", escala.toFixed(3));
      if (previa) previa.style.transform = `translate3d(${(px + 56).toFixed(1)}px, ${(py - 140).toFixed(1)}px, 0)`;
      const quieto = Math.abs(mx - cx) < 0.3 && Math.abs(my - cy) < 0.3 && Math.abs(mx - px) < 0.3 && Math.abs(escalaObj - escala) < 0.005;
      if (quieto) corriendo = false; else requestAnimationFrame(paso);
    }
    const arrancar = () => { if (!corriendo) { corriendo = true; requestAnimationFrame(paso); } };

    addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      if (escala < 0.01) { cx = e.clientX; cy = e.clientY; } // aparece donde está el ratón, sin viajar
      if (previaActiva < 0) { px = e.clientX; py = e.clientY; }
      mx = e.clientX; my = e.clientY;
      const sobreFoto = e.target.closest?.(objetivos);
      escalaObj = sobreFoto ? 1 : 0;
      cursor.classList.toggle("is-on", !!sobreFoto);
      if (previa && anchoPrevia.matches) {
        const fila = e.target.closest?.(".prow");
        const i = fila ? +fila.dataset.i : -1;
        if (i !== previaActiva) {
          fotosPrevia.forEach((f, j) => f.classList.toggle("is-on", j === i));
          previaActiva = i;
        }
      }
      arrancar();
    }, { passive: true });
    document.documentElement.addEventListener("pointerleave", () => {
      escalaObj = 0; cursor.classList.remove("is-on");
      fotosPrevia.forEach((f) => f.classList.remove("is-on")); previaActiva = -1;
      arrancar();
    });
    // Al hacer clic en una foto el visor toma el control: esconder el cursor
    addEventListener("click", () => { escalaObj = 0; cursor.classList.remove("is-on"); arrancar(); });
  }

  // ---------------------------------------------------------------- Galería infinita de portada
  // Las fotos fluyen por una curva en 3D (proyectada a mano: solo transform y opacity).
  // Se puede arrastrar (con inercia), se frena al pasar el ratón, se para con el botón,
  // y al enfocar una foto con el teclado viene al centro. Con «reducir movimiento» no se mueve sola.
  const cinta = document.querySelector("[data-reel]");
  if (cinta) iniciarCinta(cinta);

  function iniciarCinta(cinta) {
    const seccion = cinta.closest(".hero-reel");
    const items = [...cinta.querySelectorAll(".reel-item")];
    const N = items.length;
    if (N < 6) return;
    seccion.classList.add("is-reel");
    const boton = seccion.querySelector(".reel-pausa");
    const VEL_AUTO = 0.42; // fotos por segundo
    const quieto = reducido.matches;

    let W = 0, H = 0, cx = 0, cy = 0, amplitud = 0, movil = false, tam = [];
    let fase = 0, vel = quieto ? 0 : VEL_AUTO, objetivo = null;
    let pausado = quieto, encima = false, arrastre = null, suprimirClic = false;
    let intro = quieto ? 1 : 0, visible = true, corriendo = false, antes = 0;

    function medir() {
      const r = cinta.getBoundingClientRect();
      W = r.width; H = r.height;
      movil = W < 768;
      cx = movil ? W * 0.5 : W * 0.63;
      cy = movil ? H * 0.25 : H * 0.5;
      amplitud = W * (movil ? 0.66 : 0.6);
      tam = items.map((li) => [li.offsetWidth, li.offsetHeight]);
    }
    const pxPorFoto = () => (amplitud * Math.PI) / N;
    const suave = (x) => 1 - Math.pow(1 - x, 3);

    function colocar() {
      const e = suave(intro);
      for (let i = 0; i < N; i++) {
        const t = ((((i - fase) / N) % 1) + 1.5) % 1 - 0.5; // -0.5 … 0.5; 0 = delante
        const p = Math.cos(Math.PI * t);                    // 1 delante, 0 en los extremos
        const escala = (0.14 + 0.86 * Math.pow(p, 4)) * (0.6 + 0.4 * e);
        const x = cx + Math.sin(Math.PI * t) * amplitud;
        const y = cy - (1 - p) * H * (t < 0 ? 0.44 : 0.16) * (movil ? 0.45 : 1) + Math.sin(t * Math.PI * 3) * H * 0.02 + (1 - e) * 60;
        const giro = t * 22;
        const op = Math.min(1, Math.max(0, (0.5 - Math.abs(t)) / 0.06)) * e;
        const [w, h] = tam[i];
        const el = items[i];
        el.style.transform = `translate3d(${(x - w / 2).toFixed(1)}px, ${(y - h / 2).toFixed(1)}px, 0) rotate(${giro.toFixed(2)}deg) scale(${escala.toFixed(4)})`;
        el.style.opacity = op.toFixed(3);
        const z = String(Math.round(p * 100));
        if (el.style.zIndex !== z) el.style.zIndex = z;
      }
    }

    function paso(ahora) {
      const dt = Math.min(0.05, (ahora - (antes || ahora)) / 1000);
      antes = ahora;
      if (intro < 1) intro = Math.min(1, intro + dt / 1.6);
      if (!arrastre?.activo) {
        if (objetivo !== null) {
          // Lleva la foto enfocada al centro por el camino más corto
          const d = (((objetivo - fase) % N) + N * 1.5) % N - N / 2;
          fase += d * Math.min(1, dt * 6);
          vel = 0;
        } else {
          const meta = pausado ? 0 : VEL_AUTO * (encima ? 0.2 : 1);
          vel = meta + (vel - meta) * Math.exp(-dt * 2.2); // la inercia del arrastre se funde con la velocidad normal
          if (pausado && Math.abs(vel) < 0.02) vel = 0; // al pausar, se detiene del todo en un segundo
          fase += vel * dt;
        }
      }
      fase = ((fase % N) + N) % N;
      colocar();
      const enReposo = pausado && Math.abs(vel) < 0.001 && intro >= 1 && !arrastre?.activo && objetivo === null; // en reposo solo si debe estar parada
      if (visible && !document.hidden && !enReposo) requestAnimationFrame(paso);
      else corriendo = false;
    }
    function arrancar() {
      if (!corriendo && visible && !document.hidden) { corriendo = true; antes = 0; requestAnimationFrame(paso); }
    }

    medir(); colocar(); arrancar();
    new ResizeObserver(() => { medir(); colocar(); }).observe(cinta);
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) arrancar(); }).observe(cinta);
    document.addEventListener("visibilitychange", arrancar);

    // Arrastre 1:1 con inercia. Un umbral de 6 px separa el clic (abrir foto) del arrastre.
    cinta.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      arrastre = { x: e.clientX, y: e.clientY, fase0: fase, activo: false, muestras: [[e.timeStamp, e.clientX]], id: e.pointerId };
    });
    cinta.addEventListener("pointermove", (e) => {
      if (!arrastre || e.pointerId !== arrastre.id) return;
      const dx = e.clientX - arrastre.x, dy = e.clientY - arrastre.y;
      if (!arrastre.activo) {
        if (Math.abs(dx) < 6 || Math.abs(dx) < Math.abs(dy)) {
          if (Math.abs(dy) > 10) arrastre = null; // es un scroll vertical: no tocamos nada
          return;
        }
        arrastre.activo = true;
        arrastre.fase0 = fase; arrastre.x = e.clientX;
        objetivo = null;
        cinta.setPointerCapture(e.pointerId);
        cinta.classList.add("is-arrastrando");
      }
      fase = arrastre.fase0 - (e.clientX - arrastre.x) / pxPorFoto();
      arrastre.muestras.push([e.timeStamp, e.clientX]);
      if (arrastre.muestras.length > 6) arrastre.muestras.shift();
      arrancar();
    });
    function soltar(e) {
      if (!arrastre) return;
      if (arrastre.activo) {
        const m = arrastre.muestras, a = m[0], b = m[m.length - 1];
        const vx = b[0] > a[0] ? ((b[1] - a[1]) / (b[0] - a[0])) * 1000 : 0; // px/s al soltar
        vel = Math.max(-12, Math.min(12, -vx / pxPorFoto()));
        suprimirClic = true;
        cinta.classList.remove("is-arrastrando");
        if (cinta.hasPointerCapture?.(e.pointerId)) cinta.releasePointerCapture(e.pointerId);
      }
      arrastre = null;
      arrancar();
    }
    cinta.addEventListener("pointerup", soltar);
    cinta.addEventListener("pointercancel", soltar);
    // Si ha habido arrastre, el clic que llega al soltar no abre el visor
    cinta.addEventListener("click", (e) => {
      if (suprimirClic) { e.preventDefault(); e.stopPropagation(); suprimirClic = false; }
    }, true);

    cinta.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") { encima = true; arrancar(); } });
    cinta.addEventListener("pointerleave", () => { encima = false; arrancar(); });

    // Teclado: la foto enfocada viene al centro y la cinta espera mientras haya foco dentro
    cinta.addEventListener("focusin", (e) => {
      const i = items.indexOf(e.target.closest(".reel-item"));
      if (i < 0) return;
      if (quieto) { fase = i; colocar(); } else { objetivo = i; arrancar(); }
    });
    cinta.addEventListener("focusout", (e) => {
      if (!cinta.contains(e.relatedTarget)) { objetivo = null; arrancar(); }
    });

    if (boton && !quieto) {
      boton.hidden = false;
      const texto = boton.querySelector(".reel-texto");
      boton.addEventListener("click", () => {
        pausado = !pausado;
        boton.setAttribute("aria-pressed", String(pausado));
        texto.textContent = pausado ? boton.dataset.reanudar : boton.dataset.pausar;
        arrancar();
      });
    }
  }

  // ---------------------------------------------------------------- Portfolio: galería sin paredes
  // Un muro de fotos que se arrastra en cualquier dirección y no se acaba: cada columna da la vuelta
  // en vertical y el conjunto da la vuelta en horizontal. Cada foto está una sola vez en la página
  // (las copias que rellenan pantallas grandes son decorativas: sin foco ni lector de pantalla).
  // Se mueve solo, despacio; se para con el ratón encima, con foco dentro o con el botón (WCAG 2.2.2).
  // Con «reducir movimiento» no deriva ni tiene inercia: solo se mueve si lo arrastras.
  const muro = document.querySelector("[data-muro]");
  if (muro) iniciarMuro(muro);

  function iniciarMuro(vista) {
    const seccion = vista.closest(".muro");
    const lista = vista.querySelector(".muro-lista");
    const originales = [...lista.children];
    if (originales.length < 8) return;
    seccion.classList.add("is-muro");
    const boton = seccion.querySelector(".muro-pausa");
    const quieto = reducido.matches;
    const DERIVA = { x: -16, y: -9 }; // px/s

    let W = 0, H = 0, colW = 0, gap = 0, C = 0, anchoMundo = 0, reserva = 0;
    let celdas = []; // { el, col, y, h }
    let columnas = []; // { alto, factor, desfase }
    let offX = 0, offY = 0, vx = quieto ? 0 : DERIVA.x, vy = quieto ? 0 : DERIVA.y;
    let pausado = quieto, encima = false, foco = false, arrastre = null, suprimirClic = false, objetivo = null;
    let intro = quieto ? 1 : 0, visible = true, corriendo = false, antes = 0;
    const mod = (a, n) => ((a % n) + n) % n;

    function montar() {
      lista.querySelectorAll("[data-copia]").forEach((el) => el.remove());
      const r = vista.getBoundingClientRect();
      W = r.width; H = r.height;
      const movil = W < 768;
      colW = movil ? Math.min(190, Math.max(132, W * 0.42)) : Math.min(320, Math.max(180, W * 0.165));
      gap = movil ? 12 : 22;
      C = Math.ceil((W + 2 * (colW + gap)) / (colW + gap)) + 1;
      anchoMundo = C * (colW + gap);
      const altos = (el) => colW / parseFloat(el.style.getPropertyValue("--ar") || 1);
      reserva = colW / 0.66 + gap; // la foto más alta posible
      columnas = Array.from({ length: C }, (_, c) => ({ alto: 0, factor: 1 + 0.14 * Math.sin(c * 1.9), desfase: (c % 2) * colW * 0.45 }));
      celdas = [];
      const poner = (el) => {
        let c = 0;
        for (let k = 1; k < C; k++) if (columnas[k].alto < columnas[c].alto) c = k;
        const h = altos(el);
        celdas.push({ el, col: c, y: columnas[c].alto, h });
        columnas[c].alto += h + gap;
        el.style.width = colW.toFixed(1) + "px";
        el.style.height = h.toFixed(1) + "px";
      };
      originales.forEach(poner);
      // En pantallas grandes, copias decorativas hasta que cada columna sea más alta que la vista
      const minimo = H + 2 * reserva;
      for (let vuelta = 0; columnas.some((col) => col.alto < minimo) && vuelta < 6; vuelta++) {
        for (const o of originales) {
          if (!columnas.some((col) => col.alto < minimo)) break;
          const copia = o.cloneNode(true);
          copia.dataset.copia = "";
          copia.setAttribute("aria-hidden", "true");
          copia.inert = true;
          const a = copia.querySelector("a");
          a.removeAttribute("data-visor");
          a.tabIndex = -1;
          copia.querySelectorAll("img").forEach((im) => im.setAttribute("loading", "lazy"));
          lista.append(copia);
          poner(copia);
        }
      }
    }

    function colocar() {
      const e = 1 - Math.pow(1 - intro, 3);
      for (const k of celdas) {
        const col = columnas[k.col];
        const x = mod(k.col * (colW + gap) + offX, anchoMundo) - (colW + gap);
        const y = mod(k.y + col.desfase + offY * col.factor, col.alto) - reserva;
        // Entrada: las fotos llegan desde el centro, algo más pequeñas
        const s = 0.85 + 0.15 * e;
        const ix = (x + colW / 2 - W / 2) * (1 - s), iy = (y + k.h / 2 - H / 2) * (1 - s);
        k.el.style.transform = `translate3d(${(x - ix).toFixed(1)}px, ${(y - iy + (1 - e) * 40).toFixed(1)}px, 0) scale(${s.toFixed(4)})`;
        k.el.style.opacity = e < 1 ? e.toFixed(3) : "";
      }
    }

    function paso(ahora) {
      const dt = Math.min(0.05, (ahora - (antes || ahora)) / 1000);
      antes = ahora;
      if (intro < 1) intro = Math.min(1, intro + dt / 1.2);
      if (!arrastre?.activo) {
        if (objetivo) {
          // Lleva la foto enfocada al centro
          const f = Math.min(1, dt * 7);
          offX += objetivo.x * f; offY += objetivo.y * f;
          objetivo.x *= 1 - f; objetivo.y *= 1 - f;
          if (Math.abs(objetivo.x) + Math.abs(objetivo.y) < 0.5) objetivo = null;
          vx = vy = 0;
        } else {
          const lento = pausado || foco ? 0 : encima ? 0.15 : 1;
          const mx = DERIVA.x * lento, my = DERIVA.y * lento;
          const fr = Math.exp(-dt * (quieto ? 12 : 2.4)); // la inercia del arrastre se funde con la deriva
          vx = mx + (vx - mx) * fr; vy = my + (vy - my) * fr;
          if ((pausado || foco) && Math.abs(vx) + Math.abs(vy) < 2) vx = vy = 0; // al pausar, se detiene del todo
          offX += vx * dt; offY += vy * dt;
        }
      }
      colocar();
      const reposo = (pausado || foco) && Math.abs(vx) + Math.abs(vy) < 0.05 && intro >= 1 && !arrastre?.activo && !objetivo;
      if (visible && !document.hidden && !reposo) requestAnimationFrame(paso);
      else corriendo = false;
    }
    function arrancar() {
      if (!corriendo && visible && !document.hidden) { corriendo = true; antes = 0; requestAnimationFrame(paso); }
    }

    montar(); colocar(); arrancar();
    let ancho = W;
    new ResizeObserver(() => {
      const r = vista.getBoundingClientRect();
      if (Math.abs(r.width - ancho) > 1 || Math.abs(r.height - H) > 40) { ancho = r.width; montar(); colocar(); }
    }).observe(vista);
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) arrancar(); }).observe(vista);
    document.addEventListener("visibilitychange", arrancar);

    // Arrastre 1:1 con inercia, en cualquier dirección, con ratón o con el dedo. Dentro del muro el dedo
    // mueve las fotos; la página se desplaza tocando fuera de él (por eso en móvil no ocupa toda la pantalla).
    vista.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      arrastre = { x: e.clientX, y: e.clientY, activo: false, raton: e.pointerType === "mouse", id: e.pointerId, muestras: [[e.timeStamp, e.clientX, e.clientY]] };
      if (arrastre.raton) e.preventDefault(); // sin arrastrar la imagen ni seleccionar texto
    });
    vista.addEventListener("pointermove", (e) => {
      if (!arrastre || e.pointerId !== arrastre.id) return;
      const dx = e.clientX - arrastre.x, dy = e.clientY - arrastre.y;
      if (!arrastre.activo) {
        if (Math.hypot(dx, dy) < 6) return;
        arrastre.activo = true;
        objetivo = null;
        try { vista.setPointerCapture(e.pointerId); } catch {} // si el puntero ya no existe, se sigue sin captura
        vista.classList.add("is-arrastrando");
      }
      offX += dx;
      offY += dy;
      arrastre.x = e.clientX; arrastre.y = e.clientY;
      arrastre.muestras.push([e.timeStamp, e.clientX, e.clientY]);
      if (arrastre.muestras.length > 6) arrastre.muestras.shift();
      colocar();
      arrancar();
    });
    function soltar(e) {
      if (!arrastre) return;
      if (arrastre.activo) {
        const m = arrastre.muestras, a = m[0], b = m[m.length - 1];
        const t = (b[0] - a[0]) / 1000;
        if (t > 0 && !quieto) {
          vx = Math.max(-2600, Math.min(2600, (b[1] - a[1]) / t));
          vy = Math.max(-2600, Math.min(2600, (b[2] - a[2]) / t));
        }
        suprimirClic = true;
        setTimeout(() => (suprimirClic = false), 0);
        vista.classList.remove("is-arrastrando");
        if (vista.hasPointerCapture?.(e.pointerId)) vista.releasePointerCapture(e.pointerId);
      }
      arrastre = null;
      arrancar();
    }
    vista.addEventListener("pointerup", soltar);
    vista.addEventListener("pointercancel", soltar);
    vista.addEventListener("click", (e) => { if (suprimirClic) { e.preventDefault(); e.stopPropagation(); suprimirClic = false; } }, true);
    vista.addEventListener("dragstart", (e) => e.preventDefault());

    // Rueda o trackpad: con el puntero encima, mueven el muro en las dos direcciones.
    // Para bajar por la página, el puntero tiene que estar fuera del muro (por eso no ocupa toda la pantalla).
    vista.addEventListener("wheel", (e) => {
      if (e.ctrlKey) return; // pellizco para hacer zoom en el trackpad
      e.preventDefault();
      const k = e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? H : 1; // líneas o páginas → px
      const dx = e.shiftKey && !e.deltaX ? e.deltaY : e.deltaX; // Mayús + rueda = horizontal
      const dy = e.shiftKey && !e.deltaX ? 0 : e.deltaY;
      offX -= dx * k; offY -= dy * k; objetivo = null;
      colocar(); arrancar();
    }, { passive: false });

    vista.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") { encima = true; arrancar(); } });
    vista.addEventListener("pointerleave", () => { encima = false; arrancar(); });

    // Teclado: la foto enfocada viene al centro y el muro espera mientras haya foco dentro
    vista.addEventListener("focusin", (e) => {
      foco = true;
      const li = e.target.closest(".muro-item");
      const k = celdas.find((c) => c.el === li);
      if (!k) return;
      const col = columnas[k.col];
      const x = mod(k.col * (colW + gap) + offX, anchoMundo) - (colW + gap);
      const y = mod(k.y + col.desfase + offY * col.factor, col.alto) - reserva;
      const d = { x: W / 2 - (x + colW / 2), y: (H / 2 - (y + k.h / 2)) / col.factor };
      if (quieto) { offX += d.x; offY += d.y; colocar(); } else { objetivo = d; arrancar(); }
      vista.scrollTop = 0; vista.scrollLeft = 0; // el navegador intenta desplazar la vista hasta el foco
    });
    vista.addEventListener("focusout", (e) => { if (!vista.contains(e.relatedTarget)) { foco = false; arrancar(); } });
    vista.addEventListener("scroll", () => { vista.scrollTop = 0; vista.scrollLeft = 0; });

    if (boton && !quieto) {
      boton.hidden = false;
      const texto = boton.querySelector(".reel-texto");
      boton.addEventListener("click", () => {
        pausado = !pausado;
        boton.setAttribute("aria-pressed", String(pausado));
        texto.textContent = pausado ? boton.dataset.reanudar : boton.dataset.pausar;
        arrancar();
      });
    }
  }

  // ---------------------------------------------------------------- Estrellas detrás del retrato
  // Siguen al ratón con un muelle (cada una a distinta profundidad) y giran con inercia al tocarlas
  // o hacer clic. Decorativas. Con «reducir movimiento» se quedan quietas.
  if (!reducido.matches) document.querySelectorAll(".retrato").forEach(iniciarEstrellas);

  function iniciarEstrellas(fig) {
    const capas = [...fig.querySelectorAll("[data-estrella]")].map((el, i) => ({
      el, prof: i === 0 ? 26 : 54, x: 0, y: 0, vx: 0, vy: 0, giro: 0, vgiro: 0, tx: 0, ty: 0,
    }));
    let corriendo = false, antes = 0;
    function paso(ahora) {
      const dt = Math.min(0.04, (ahora - (antes || ahora)) / 1000);
      antes = ahora;
      let activo = false;
      for (const c of capas) {
        // Muelle críticamente amortiguado hacia la posición del ratón
        const k = 90, amort = 2 * Math.sqrt(k);
        c.vx += ((c.tx - c.x) * k - c.vx * amort) * dt;
        c.vy += ((c.ty - c.y) * k - c.vy * amort) * dt;
        c.x += c.vx * dt; c.y += c.vy * dt;
        c.giro += c.vgiro * dt;
        c.vgiro *= Math.exp(-dt * 2.4); // el giro se frena solo
        const inclinacion = c.x * 0.35;
        c.el.style.transform = `translate3d(${c.x.toFixed(2)}px, ${c.y.toFixed(2)}px, 0) rotate(${(c.giro + inclinacion).toFixed(2)}deg)`;
        if (Math.abs(c.tx - c.x) > 0.1 || Math.abs(c.vx) > 0.1 || Math.abs(c.vy) > 0.1 || Math.abs(c.vgiro) > 2) activo = true;
      }
      if (activo) requestAnimationFrame(paso); else corriendo = false;
    }
    const arrancar = () => { if (!corriendo) { corriendo = true; antes = 0; requestAnimationFrame(paso); } };
    fig.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      const r = fig.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5, ny = (e.clientY - r.top) / r.height - 0.5;
      for (const c of capas) { c.tx = nx * c.prof; c.ty = ny * c.prof; }
      arrancar();
    });
    fig.addEventListener("pointerleave", () => { for (const c of capas) { c.tx = 0; c.ty = 0; } arrancar(); });
    capas.forEach((c, i) => c.el.addEventListener("pointerdown", (e) => {
      // Gira hacia el lado en que se ha tocado, con más fuerza la pequeña
      const r = c.el.getBoundingClientRect();
      const lado = e.clientX < r.left + r.width / 2 ? -1 : 1;
      c.vgiro += lado * (i === 0 ? 540 : 900);
      c.vy -= 140;
      arrancar();
    }));
  }

  // ---------------------------------------------------------------- Visor
  const visor =document.querySelector("dialog.visor");
  const enlaces = [...document.querySelectorAll("a[data-visor]")];
  if (visor && enlaces.length && typeof visor.showModal === "function") iniciarVisor();

  function iniciarVisor() {
    const escena = visor.querySelector(".visor-stage");
    const fondo = visor.querySelector(".visor-fondo");
    const pie = visor.querySelector(".visor-cap");
    const contador = visor.querySelector(".visor-count");
    const cromo = visor.querySelectorAll(".visor-bar, .visor-cap, .visor-prev, .visor-next");
    const de = visor.dataset.de || "de";
    let actual = 0, origen = null, img = null, ocupado = false, cerrarLuego = false;
    // Si piden cerrar (Esc, botón) mientras una animación está en marcha, se cierra al terminarla
    const libre = () => { ocupado = false; if (cerrarLuego) { cerrarLuego = false; cerrar(); } };

    const datos = (a) => ({
      jpg: a.getAttribute("href"),
      avif: a.dataset.avif,
      w: +a.dataset.w, h: +a.dataset.h,
      alt: a.querySelector("img")?.alt || "",
      miniatura: a.querySelector("img"),
    });

    // Rectángulo que ocupará la foto dentro de la escena (sin recortar)
    function destino(d) {
      const r = escena.getBoundingClientRect();
      const cs = getComputedStyle(escena);
      const pl = parseFloat(cs.paddingLeft), pr = parseFloat(cs.paddingRight);
      const aw = Math.min(r.width - pl - pr, d.w), ah = Math.min(r.height, d.h);
      const k = Math.min(aw / d.w, ah / d.h);
      const w = d.w * k, h = d.h * k;
      return { left: r.left + pl + (r.width - pl - pr - w) / 2, top: r.top + (r.height - h) / 2, width: w, height: h };
    }

    function crearImagen(d) {
      const pic = document.createElement("picture");
      if (d.avif) {
        const s = document.createElement("source");
        s.type = "image/avif"; s.srcset = d.avif; s.sizes = "100vw";
        pic.append(s);
      }
      const im = document.createElement("img");
      im.src = d.jpg; im.alt = d.alt; im.width = d.w; im.height = d.h; im.decoding = "async";
      im.draggable = false;
      pic.append(im);
      return { pic, im };
    }

    function mostrar(i) {
      actual = (i + enlaces.length) % enlaces.length;
      const d = datos(enlaces[actual]);
      const { pic, im } = crearImagen(d);
      escena.querySelector("picture")?.remove();
      escena.append(pic);
      img = im;
      pie.textContent = d.alt;
      contador.textContent = `${actual + 1} ${de} ${enlaces.length}`;
      // Precarga de las vecinas para que pasar de foto sea inmediato
      for (const j of [actual + 1, actual - 1]) {
        const v = datos(enlaces[(j + enlaces.length) % enlaces.length]);
        const p = new Image(); p.sizes = "100vw"; if (v.avif) p.srcset = v.avif; else p.src = v.jpg;
      }
      return d;
    }

    // Copia de la miniatura que viaja de la galería al visor (y de vuelta)
    function volar(desde, hasta, src, alReves) {
      const capa = document.createElement("img");
      capa.className = "visor-flip"; capa.src = src; capa.alt = "";
      Object.assign(capa.style, { left: hasta.left + "px", top: hasta.top + "px", width: hasta.width + "px", height: hasta.height + "px" });
      visor.append(capa);
      const t = `translate(${desde.left - hasta.left}px, ${desde.top - hasta.top}px) scale(${desde.width / hasta.width}, ${desde.height / hasta.height})`;
      const frames = alReves ? [{ transform: "none" }, { transform: t }] : [{ transform: t }, { transform: "none" }];
      const a = capa.animate(frames, { duration: 420, easing: EASE, fill: "both" });
      return { capa, a };
    }

    const enPantalla = (el) => {
      const r = el.getBoundingClientRect();
      return r.bottom > 0 && r.top < innerHeight && r.width > 0;
    };

    async function abrir(i) {
      if (ocupado) return;
      origen = enlaces[i];
      visor.showModal();
      document.documentElement.classList.add("visor-abierto");
      const d = mostrar(i);
      if (reducido.matches || !d.miniatura || !enPantalla(d.miniatura)) {
        fondo.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 160 });
        return;
      }
      ocupado = true;
      img.style.opacity = "0";
      fondo.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 420, easing: EASE });
      cromo.forEach((el) => el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 240, delay: 180, easing: EASE, fill: "backwards" }));
      const { capa, a } = volar(d.miniatura.getBoundingClientRect(), destino(d), d.miniatura.currentSrc || d.miniatura.src);
      const listo = img.decode ? img.decode().catch(() => {}) : Promise.resolve();
      await a.finished.catch(() => {});
      await Promise.race([listo, new Promise((r) => setTimeout(r, 1200))]);
      img.style.opacity = "";
      capa.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160 }).finished.then(() => capa.remove(), () => capa.remove());
      libre();
    }

    async function cerrar() {
      if (!visor.open) return;
      if (ocupado) { cerrarLuego = true; return; }
      const a = enlaces[actual];
      const mini = a.querySelector("img");
      ocupado = true;
      const fin = () => {
        visor.close();
        document.documentElement.classList.remove("visor-abierto");
        escena.querySelector("picture")?.remove();
        visor.querySelectorAll(".visor-flip").forEach((c) => c.remove());
        ocupado = false;
        (a || origen)?.focus({ preventScroll: !enPantalla(a) ? false : true });
      };
      if (reducido.matches || !mini || !enPantalla(mini) || !img) {
        await visor.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160 }).finished.catch(() => {});
        return fin();
      }
      const r = img.getBoundingClientRect();
      img.style.opacity = "0";
      cromo.forEach((el) => el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160, fill: "forwards" }));
      fondo.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 420, easing: EASE, fill: "forwards" });
      const { a: anim } = volar(mini.getBoundingClientRect(), r, img.currentSrc || img.src, true);
      await anim.finished.catch(() => {});
      cromo.forEach((el) => el.getAnimations().forEach((x) => x.cancel()));
      fondo.getAnimations().forEach((x) => x.cancel());
      fin();
    }

    // Pasar de foto: la actual sale hacia un lado y la nueva entra por el otro
    async function pasar(dir, velocidad = 0, desdeX = 0) {
      if (ocupado) return;
      if (reducido.matches) { mostrar(actual + dir); return; }
      ocupado = true;
      const ancho = escena.clientWidth;
      const viejo = img;
      const dur = Math.max(160, Math.min(320, Math.abs((ancho - Math.abs(desdeX)) / (Math.abs(velocidad) || 1.6))));
      await viejo.animate([{ transform: `translateX(${desdeX}px)` }, { transform: `translateX(${-dir * ancho * 0.6}px)`, opacity: 0 }],
        { duration: dur, easing: EASE, fill: "forwards" }).finished.catch(() => {});
      mostrar(actual + dir);
      img.animate([{ transform: `translateX(${dir * ancho * 0.25}px)`, opacity: 0 }, { transform: "none", opacity: 1 }],
        { duration: 240, easing: EASE });
      libre();
    }

    // ---- Gestos: la foto sigue al dedo (1:1) y conserva la inercia al soltar
    // Proyección de Apple: distancia que recorrería con la deceleración del scroll
    const proyectar = (v, d = 0.998) => (v / 1000) * d / (1 - d);
    let gesto = null;
    escena.addEventListener("pointerdown", (e) => {
      if (!e.isPrimary || e.button !== 0 || ocupado || !img) return;
      gesto = { id: e.pointerId, x0: e.clientX, y0: e.clientY, eje: null, hist: [{ x: e.clientX, y: e.clientY, t: e.timeStamp }] };
    });
    escena.addEventListener("pointermove", (e) => {
      if (!gesto || e.pointerId !== gesto.id) return;
      const dx = e.clientX - gesto.x0, dy = e.clientY - gesto.y0;
      if (!gesto.eje) {
        if (Math.hypot(dx, dy) < 10) return; // umbral antes de decidir la dirección
        gesto.eje = Math.abs(dx) > Math.abs(dy) ? "x" : dy > 0 ? "y" : "nada";
        if (gesto.eje !== "nada") escena.setPointerCapture(e.pointerId);
      }
      gesto.hist.push({ x: e.clientX, y: e.clientY, t: e.timeStamp });
      if (gesto.hist.length > 6) gesto.hist.shift();
      if (gesto.eje === "x") img.style.transform = `translateX(${dx}px)`;
      else if (gesto.eje === "y") {
        img.style.transform = `translateY(${dy}px) scale(${1 - Math.min(dy / 2000, 0.15)})`;
        fondo.style.opacity = String(1 - Math.min(dy / 500, 0.6));
      }
    });
    const soltar = (e) => {
      if (!gesto || e.pointerId !== gesto.id) return;
      const g = gesto; gesto = null;
      if (!g.eje || g.eje === "nada") return;
      const a = g.hist[0], b = g.hist.at(-1);
      const dt = Math.max(1, b.t - a.t);
      const vx = ((b.x - a.x) / dt) * 1000, vy = ((b.y - a.y) / dt) * 1000; // px/s
      const dx = b.x - g.x0, dy = b.y - g.y0;
      const ancho = escena.clientWidth;
      img.style.transform = ""; fondo.style.opacity = "";
      if (g.eje === "x") {
        const final = dx + proyectar(vx);
        if (Math.abs(final) > ancho * 0.3 && e.type !== "pointercancel") pasar(final < 0 ? 1 : -1, vx / 1000, dx);
        else img.animate([{ transform: `translateX(${dx}px)` }, { transform: "none" }], { duration: 240, easing: EASE });
      } else {
        const final = dy + proyectar(vy);
        if (final > 160 && e.type !== "pointercancel") cerrar();
        else {
          img.animate([{ transform: `translateY(${dy}px)` }, { transform: "none" }], { duration: 240, easing: EASE });
          fondo.animate([{ opacity: 0.6 }, { opacity: 1 }], { duration: 240 });
        }
      }
    };
    escena.addEventListener("pointerup", soltar);
    escena.addEventListener("pointercancel", soltar);

    // ---- Controles
    enlaces.forEach((a, i) => a.addEventListener("click", (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; // abrir en pestaña nueva sigue funcionando
      e.preventDefault();
      abrir(i);
    }));
    visor.querySelector(".visor-close").addEventListener("click", cerrar);
    visor.querySelector(".visor-prev").addEventListener("click", () => pasar(-1));
    visor.querySelector(".visor-next").addEventListener("click", () => pasar(1));
    visor.addEventListener("cancel", (e) => { e.preventDefault(); cerrar(); }); // tecla Esc
    visor.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") { e.preventDefault(); pasar(1); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); pasar(-1); }
    });
  }

  // ---------------------------------------------------------------- Formulario
  const form = document.querySelector("form[data-formulario]");
  if (form) iniciarFormulario(form);

  function iniciarFormulario(form) {
    form.noValidate = true; // los errores los muestra la web, con texto junto a cada campo
    const boton = form.querySelector("button[type=submit]");
    const textoBoton = boton.querySelector(".texto");
    const resumen = form.querySelector(".form-summary");
    const estado = form.querySelector(".form-status");
    const anuncio = form.querySelector(".form-live");
    let intentado = false, enviando = false;

    // ?servicio=deporte deja elegida la opción correspondiente
    // (los enlaces de la web anterior usaban ?servicio=fiesta para «otro evento»)
    const pedida = new URLSearchParams(location.search).get("servicio");
    const clave = pedida === "fiesta" ? "evento" : pedida;
    if (clave) {
      const op = form.querySelector(`option[data-clave="${CSS.escape(clave)}"]`);
      if (op) op.selected = true;
    }

    const campos = [...form.querySelectorAll("[data-validar]")];
    const mensajeDe = (el) => {
      if (el.type === "checkbox") return el.checked ? "" : el.dataset.errVacio;
      const v = el.value.trim();
      if (el.required && !v) return el.dataset.errVacio;
      if (el.type === "email" && v && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return el.dataset.errFormato;
      return "";
    };
    const pintar = (el) => {
      const msg = mensajeDe(el);
      const caja = el.closest(".field, .check");
      const err = caja.querySelector(".error");
      caja.classList.toggle("is-invalid", !!msg);
      err.hidden = !msg; err.textContent = msg;
      el.setAttribute("aria-invalid", msg ? "true" : "false");
      const ids = (el.getAttribute("aria-describedby") || "").split(" ").filter((x) => x && x !== err.id);
      if (msg) ids.push(err.id);
      if (ids.length) el.setAttribute("aria-describedby", ids.join(" ")); else el.removeAttribute("aria-describedby");
      return msg;
    };
    for (const el of campos) {
      const ev = el.tagName === "SELECT" || el.type === "checkbox" ? "change" : "input";
      el.addEventListener(ev, () => { if (intentado || el.getAttribute("aria-invalid") === "true") pintar(el); });
      el.addEventListener("blur", () => { if (el.getAttribute("aria-invalid") === "true") pintar(el); });
    }

    const mostrarEstado = (html) => {
      estado.innerHTML = html;
      const caja = estado.firstElementChild;
      if (caja) { caja.tabIndex = -1; caja.focus(); }
    };

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (enviando) return; // evita el doble envío
      intentado = true;
      estado.innerHTML = "";
      const errores = campos.map((el) => [el, pintar(el)]).filter(([, m]) => m);
      if (errores.length) {
        const lista = resumen.querySelector("ul");
        lista.innerHTML = "";
        for (const [el, m] of errores) {
          const li = document.createElement("li");
          const a = document.createElement("a");
          a.href = "#" + el.id; a.textContent = m;
          a.addEventListener("click", (ev) => { ev.preventDefault(); el.focus(); });
          li.append(a); lista.append(li);
        }
        resumen.hidden = false;
        resumen.focus();
        return;
      }
      resumen.hidden = true;
      if (!navigator.onLine) { mostrarEstado(form.querySelector("#tpl-sin-conexion").innerHTML); return; }

      enviando = true;
      boton.setAttribute("aria-disabled", "true");
      textoBoton.textContent = boton.dataset.enviando;
      anuncio.textContent = boton.dataset.enviando;
      const ctrl = new AbortController();
      const limite = setTimeout(() => ctrl.abort(), 20000);
      try {
        const datos = Object.fromEntries(new FormData(form));
        const r = await fetch(form.dataset.ajax, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(datos),
          signal: ctrl.signal,
        });
        const json = await r.json().catch(() => ({}));
        if (!r.ok || String(json.success) !== "true") throw new Error(json.message || "Error " + r.status);
        location.assign(form.dataset.gracias); // solo se llega aquí si FormSubmit confirma el envío
      } catch {
        enviando = false;
        boton.removeAttribute("aria-disabled");
        textoBoton.textContent = boton.dataset.texto;
        anuncio.textContent = "";
        mostrarEstado(form.querySelector(navigator.onLine ? "#tpl-error" : "#tpl-sin-conexion").innerHTML);
      } finally {
        clearTimeout(limite);
      }
    });
  }
})();
