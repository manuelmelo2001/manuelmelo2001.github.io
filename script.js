/* Manuel Melo · Portfolio — idioma, tema, animaciones y hélice del retrato.
   El inglés vive en index.html; aquí solo va el español (objeto ES).
   Cada clave corresponde a un atributo data-i18n (texto), data-i18n-aria o data-i18n-alt. */

const ES = {
  "a11y.skip": "Saltar al contenido",
  "a11y.lang": "Switch language to English",
  "nav.experience": "Experiencia",
  "nav.projects": "Proyectos",
  "nav.contact": "Contacto",

  "hero.eyebrow": "Ingeniería Biomédica · Ciencias de la Vida",
  "hero.role": "Ingeniero Biomédico",
  "hero.text": "Trabajo en asuntos regulatorios de dispositivos médicos, con experiencia previa en ingeniería clínica. Me gusta construir herramientas sencillas que aclaran el trabajo técnico, y estoy orientando mi carrera hacia content assurance en Life Sciences.",
  "hero.cv": "Descargar CV",
  "hero.photoAlt": "Retrato de Manuel Melo",

  "exp.title": "Experiencia",
  "exp.now": "Actual",
  "exp.j1.when": "Sep 2026 — Hoy",
  "exp.j1.role": "Analista de Asuntos Regulatorios",
  "exp.j1.text": "Registros, renovaciones y modificaciones de dispositivos médicos ante el INVIMA bajo el Decreto 4725 de 2005. Reviso dossiers técnicos, apoyo la tecnovigilancia y trabajo en inglés con fabricantes extranjeros.",
  "exp.j2.when": "Nov 2024 — May 2025",
  "exp.j2.role": "Asistente de Ingeniería Biomédica",
  "exp.j2.text": "Documentación técnica y regulatoria para acreditación, y trazabilidad e inventario de equipos biomédicos en varias sedes de Bogotá.",
  "exp.j3.when": "Mar — Sep 2024",
  "exp.j3.role": "Practicante de Ingeniería Biomédica",
  "exp.j3.text": "Seguimiento de cronogramas de mantenimiento y calibración. Con otro practicante, desarrollé e implementé recordatorios automáticos para la recalificación de autoclaves y el control de calidad de equipos de rayos X en todas las sedes.",
  "exp.edu": "Ingeniería Biomédica · Universidad Manuela Beltrán",

  "proj.title": "Proyectos",
  "proj.open": "Abrir app",
  "proj.code": "Código",
  "proj.tests": "Pruebas",
  "proj.p1.kicker": "Tecnología regulatoria · Publicado",
  "proj.p1.title": "Clasificador de dispositivos médicos",
  "proj.p1.text": "Una app web bilingüe que recorre las 18 reglas del Decreto 4725 de 2005 y entrega la clase de riesgo de un dispositivo médico, la regla determinante y una justificación en lenguaje claro. Verificada con 121 ejemplos de dispositivos reales.",
  "proj.p1.alt": "Clasificador de dispositivos médicos mostrando un resultado de Clase III, la regla determinante y su justificación",
  "proj.p2.kicker": "Ingeniería clínica · Implementado en 2024",
  "proj.p2.title": "Alertas de mantenimiento y calibración",
  "proj.p2.text": "Recordatorios en Google Sheets y Apps Script para vencimientos regulatorios de equipos. Una primera versión funcionó en 2024 en una red de salud con sedes en todo el país, para la recalificación de autoclaves y el control de calidad de rayos X, con 15 de 15 y 7 de 7 avisos enviados a tiempo. Después la convertí en esta herramienta abierta para mantenimiento y calibración, validada con 160 equipos simulados.",
  "proj.p2.alt": "Correo automático de recordatorio con los equipos biomédicos pendientes de mantenimiento (datos simulados)",
  "proj.p3.kicker": "Asuntos regulatorios · Publicado",
  "proj.p3.title": "Asistente de trámites INVIMA",
  "proj.p3.text": "Una herramienta web para preparar registros sanitarios y modificaciones de dispositivos médicos ante el INVIMA. Eliges el trámite y obtienes los requisitos oficiales con su numeral, una lista de chequeo del dossier con alertas basadas en requerimientos reales del INVIMA y los datos del formulario revisados y listos para pegar.",
  "proj.p3.alt": "Asistente de trámites INVIMA mostrando la lista de chequeo de una importación riesgo IIb/III, con el numeral oficial y una objeción real del INVIMA",

  "contact.title": "Conectemos.",
  "contact.email": "Correo",
};

const TITLES = { en: "Manuel Melo · Biomedical Engineer", es: "Manuel Melo · Ingeniero Biomédico" };
const THEME_LABEL = {
  en: { toLight: "Switch to light mode", toDark: "Switch to dark mode" },
  es: { toLight: "Cambiar a modo claro", toDark: "Cambiar a modo oscuro" },
};

const root = document.documentElement;
const store = {
  get(k) { try { return localStorage.getItem(k); } catch (_) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (_) {} },
};

/* ---------- Idioma ---------- */
const texts = [...document.querySelectorAll("[data-i18n]")];
const arias = [...document.querySelectorAll("[data-i18n-aria]")];
const alts = [...document.querySelectorAll("[data-i18n-alt]")];
const EN = { "a11y.lang": "Cambiar idioma a español" };
texts.forEach((el) => { EN[el.dataset.i18n] ??= el.textContent; });
alts.forEach((el) => { EN[el.dataset.i18nAlt] ??= el.alt; });

let lang = "en";
const tr = (key) => (lang === "es" && ES[key]) || EN[key] || "";

function setLang(next) {
  lang = next === "es" ? "es" : "en";
  root.lang = lang;
  document.title = TITLES[lang];
  texts.forEach((el) => { el.textContent = tr(el.dataset.i18n); });
  arias.forEach((el) => el.setAttribute("aria-label", tr(el.dataset.i18nAria)));
  alts.forEach((el) => { el.alt = tr(el.dataset.i18nAlt); });
  document.querySelectorAll("[data-lang]").forEach((s) => s.classList.toggle("active", s.dataset.lang === lang));
  syncTheme();
}
document.getElementById("langToggle").addEventListener("click", () => {
  const next = lang === "es" ? "en" : "es";
  store.set("langChoice", next); // misma clave que el clasificador (mismo dominio)
  setLang(next);
});

/* ---------- Tema (oscuro por defecto) ---------- */
const themeBtn = document.getElementById("themeToggle");
function syncTheme() {
  const light = root.dataset.theme === "light";
  themeBtn.setAttribute("aria-label", THEME_LABEL[lang][light ? "toDark" : "toLight"]);
  document.querySelector('meta[name="theme-color"]').content = light ? "#F6F8FB" : "#0B1220";
}
themeBtn.addEventListener("click", () => {
  const light = root.dataset.theme !== "light";
  if (light) root.dataset.theme = "light"; else delete root.dataset.theme;
  store.set("themeChoice", light ? "light" : "dark");
  syncTheme();
});

setLang(store.get("langChoice") || "en");
document.getElementById("year").textContent = new Date().getFullYear();

/* ---------- Borde de la barra al hacer scroll ---------- */
const nav = document.getElementById("nav");
const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 8);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* ---------- Aparición suave ---------- */
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const reveals = document.querySelectorAll(".reveal");
if (reduceMotion || !("IntersectionObserver" in window)) {
  reveals.forEach((el) => el.classList.add("visible"));
} else {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); } });
  }, { rootMargin: "0px 0px -60px 0px" });
  reveals.forEach((el, i) => {
    if (el.closest(".hero")) el.style.transitionDelay = `${i * 70}ms`;
    io.observe(el);
  });
}

/* ---------- Hélice detrás del retrato ----------
   Dos hebras con puentes que giran despacio; estática si se prefiere menos movimiento. */
(function helix() {
  const svg = document.getElementById("helix");
  if (!svg || getComputedStyle(svg).display === "none") return;
  const NS = "http://www.w3.org/2000/svg";
  const W = 320, H = 420, cx = W / 2, amp = 120, turns = 1.4, rungs = 16, y0 = 10, y1 = H - 10;
  const mk = (tag, cls) => { const n = document.createElementNS(NS, tag); n.setAttribute("class", cls); return n; };
  const rungG = mk("g", "rungs"), pathB = mk("path", "strand strand-b"), pathA = mk("path", "strand strand-a"), nodeG = mk("g", "nodes");
  svg.append(rungG, pathB, pathA, nodeG);
  const rungEls = [], nodeEls = [];
  for (let i = 0; i < rungs; i++) {
    const l = mk("line", "rung"); rungG.append(l); rungEls.push(l);
    const a = mk("circle", "node-a"), b = mk("circle", "node-b"); nodeG.append(a, b); nodeEls.push([a, b]);
  }
  function draw(phase) {
    const strand = (off) => {
      let d = "";
      for (let s = 0; s <= 80; s++) {
        const t = s / 80;
        d += (s ? "L" : "M") + (cx + amp * Math.sin(t * turns * 2 * Math.PI + phase + off)).toFixed(1) + " " + (y0 + t * (y1 - y0)).toFixed(1);
      }
      return d;
    };
    pathA.setAttribute("d", strand(0));
    pathB.setAttribute("d", strand(Math.PI));
    for (let i = 0; i < rungs; i++) {
      const t = (i + 0.5) / rungs, y = y0 + t * (y1 - y0), ang = t * turns * 2 * Math.PI + phase;
      const xa = cx + amp * Math.sin(ang), xb = cx + amp * Math.sin(ang + Math.PI), depth = Math.cos(ang);
      const [a, b] = nodeEls[i];
      rungEls[i].setAttribute("x1", xa); rungEls[i].setAttribute("x2", xb);
      rungEls[i].setAttribute("y1", y); rungEls[i].setAttribute("y2", y);
      a.setAttribute("cx", xa); a.setAttribute("cy", y); a.setAttribute("r", (4 + 1.6 * depth).toFixed(2));
      b.setAttribute("cx", xb); b.setAttribute("cy", y); b.setAttribute("r", (4 - 1.6 * depth).toFixed(2));
      a.style.opacity = (0.6 + 0.4 * depth).toFixed(2);
      b.style.opacity = (0.6 - 0.4 * depth).toFixed(2);
    }
  }
  let phase = 0.6;
  draw(phase);
  if (reduceMotion) return;
  let visible = true, last = performance.now();
  const tick = (now) => {
    if (!visible || document.hidden) return;
    phase += (now - last) * 0.0003; last = now;
    draw(phase);
    requestAnimationFrame(tick);
  };
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) { last = performance.now(); requestAnimationFrame(tick); } }).observe(svg);
  document.addEventListener("visibilitychange", () => { if (!document.hidden && visible) { last = performance.now(); requestAnimationFrame(tick); } });
})();
