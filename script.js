/* =========================================================
   Manuel Melo · Portfolio — script.js
   1. Traducciones (el inglés vive en el HTML; aquí va el español)
   2. Idioma   3. Tema   4. Menú móvil y navegación
   5. Animaciones de aparición   6. Hélice molecular del hero
   ========================================================= */

/* ---------- 1. Español ----------
   Cada clave corresponde a un atributo data-i18n del HTML.
   Para traducir atributos se usan data-i18n-aria y data-i18n-alt. */
const ES = {
  "a11y.skip": "Saltar al contenido",
  "a11y.lang": "Switch language to English",
  "a11y.themeLight": "Cambiar a modo claro",
  "a11y.themeDark": "Cambiar a modo oscuro",
  "a11y.menu": "Abrir menú",

  "nav.expertise": "Áreas",
  "nav.projects": "Proyectos",
  "nav.experience": "Experiencia",
  "nav.skills": "Habilidades",
  "nav.about": "Sobre mí",
  "nav.contact": "Contacto",

  "hero.eyebrow": "Ingeniería Biomédica · Ciencias de la Vida",
  "hero.tagline": "Donde se encuentran la ciencia, la calidad y la tecnología.",
  "hero.roles": "Ingeniero Biomédico | Asuntos Regulatorios | Content Assurance | Innovación Digital",
  "hero.intro": "Ingeniero Biomédico que conecta el conocimiento científico, el cumplimiento regulatorio, el aseguramiento de la calidad y la innovación digital para apoyar mejores soluciones en salud.",
  "hero.cta1": "Explorar mi trabajo",
  "hero.cta2": "Descargar CV",
  "hero.location": "Bogotá, Colombia · Inglés C1 · Español nativo",

  "exp.title": "Áreas de experiencia",
  "exp.sub": "Cuatro áreas que conectan ciencia, regulación, calidad y tecnología.",
  "badge.proven": "Experiencia demostrable",
  "badge.growing": "En desarrollo",
  "exp.a.title": "Asuntos Regulatorios y Cumplimiento",
  "exp.a.text": "Dispositivos médicos, IVD, INVIMA, documentación regulatoria, clasificación de riesgo y evaluación técnica.",
  "exp.a.t2": "Decreto 4725 / 2005",
  "exp.a.t3": "Tecnovigilancia",
  "exp.a.t4": "Dossiers técnicos",
  "exp.b.title": "Content Assurance y Calidad Científica",
  "exp.b.text": "Exactitud científica, contenido basado en evidencia, revisión documental, calidad del contenido y cumplimiento.",
  "exp.c.title": "Ingeniería Biomédica y Tecnología en Salud",
  "exp.c.text": "Ingeniería clínica, gestión de equipos médicos, mantenimiento, calibración y tecnología en salud.",
  "exp.d.title": "Innovación Digital y Automatización",
  "exp.d.text": "Automatización de procesos, análisis de datos, aplicaciones web, desarrollo asistido por IA y optimización de flujos de trabajo.",
  "exp.d.t4": "IA en salud · aprendiendo",

  "proj.title": "Proyectos destacados",
  "proj.sub": "Casos de estudio: el problema, lo que construí y lo que aporta.",
  "proj.live": "Publicado · código abierto",
  "proj.internal": "Entregado · herramienta interna",
  "proj.concept": "Conceptual · en diseño",
  "proj.problem": "Problema",
  "proj.solution": "Solución",
  "proj.impact": "Resultados verificables",
  "proj.try": "Probarlo",
  "proj.code": "Ver código",
  "proj.tests": "Resultados de pruebas",
  "proj.p1.type": "Tecnología regulatoria · Aplicación web",
  "proj.p1.title": "Clasificador de riesgo de dispositivos médicos",
  "proj.p1.desc": "Una app web que apoya la clasificación de riesgo de dispositivos médicos según el Decreto 4725 de 2005 de Colombia.",
  "proj.p1.problem": "Clasificar un dispositivo exige recorrer 18 reglas y sus excepciones; una clase errada puede retrasar un trámite ante el INVIMA.",
  "proj.p1.solution": "Un asistente guiado y bilingüe que solo hace las preguntas pertinentes y entrega la clase, la regla determinante y una justificación en lenguaje claro.",
  "proj.p1.r1": "Las 18 reglas del Artículo 7, en un archivo de reglas separado y fácil de revisar.",
  "proj.p1.r2": "121 dispositivos reales probados en el asistente publicado, con una página de pruebas pública.",
  "proj.p1.r3": "Funciona por completo en el navegador: sin servidor y sin recopilar datos.",
  "proj.p1.t5": "Decreto 4725 / 2005",
  "proj.p1.alt": "Captura del Clasificador de dispositivos médicos con un resultado de Clase III, la regla determinante y su justificación",
  "proj.p2.type": "Ingeniería clínica · Optimización de procesos",
  "proj.p2.title": "Sistema automatizado de mantenimiento y calibración biomédica",
  "proj.p2.problem": "Las fechas de mantenimiento y calibración de los equipos biomédicos se seguían a mano, con riesgo de tareas vencidas.",
  "proj.p2.solution": "Una base de datos en Google Sheets con Apps Script que sigue los cronogramas y envía notificaciones automáticas antes de cada vencimiento.",
  "proj.p2.impact": "Seguimiento administrativo más ágil y mejor control de cumplimiento durante mi práctica en Virrey Solís IPS.",
  "proj.p2.t3": "Automatización",
  "proj.p2.note": "Herramienta interna: el código y los datos no son públicos.",
  "proj.p2.n1": "Alertas",
  "proj.p2.n2": "Cronograma",
  "proj.p3.type": "Content assurance · Calidad científica",
  "proj.p3.title": "Revisión de calidad de contenido científico",
  "proj.p3.problem": "Los claims científicos en contenido de salud deben poder rastrearse hasta sus referencias y ser consistentes entre documentos.",
  "proj.p3.solution": "Un flujo demostrativo para vincular cada claim con su fuente, señalar inconsistencias y registrar el cumplimiento documental.",
  "proj.p3.note": "Proyecto conceptual: aún no hay una implementación publicada.",
  "proj.p3.n1": "Referencia ✓",
  "proj.p3.n2": "Control de consistencia",

  "job.title": "Experiencia profesional",
  "job.current": "Actual",
  "job.j1.dates": "Sep 2026 — Hoy",
  "job.j1.role": "Analista de Asuntos Regulatorios",
  "job.j1.a1": "Preparo y hago seguimiento a trámites de dispositivos médicos ante el INVIMA: registros nuevos, renovaciones y modificaciones.",
  "job.j1.a2": "Reviso dossiers técnicos: clasificación de riesgo, certificados de libre venta, certificados de calidad, etiquetado e instrucciones de uso.",
  "job.j1.a3": "Apoyo el programa de tecnovigilancia y soy enlace con fabricantes extranjeros.",
  "job.j1.k1": "Decreto 4725 / 2005",
  "job.j1.k2": "Res. 4816 / 2008",
  "job.j1.k3": "Inteligencia regulatoria",
  "job.j2.dates": "Nov 2024 — May 2025",
  "job.j2.role": "Asistente de Ingeniería Biomédica",
  "job.j2.a1": "Preparé documentación técnica y regulatoria para acreditación y cumplimiento de calidad.",
  "job.j2.a2": "Gestioné la trazabilidad y el inventario de equipos biomédicos en varias sedes.",
  "job.j2.a3": "Coordiné proveedores y servicios técnicos para mantener la disponibilidad de los equipos.",
  "job.j2.k1": "Acreditación",
  "job.j2.k2": "Ciclo de vida de equipos",
  "job.j2.k3": "Gestión de proveedores",
  "job.j3.dates": "Mar 2024 — Sep 2024",
  "job.j3.role": "Practicante de Ingeniería Biomédica",
  "job.j3.a1": "Hice seguimiento a cronogramas de mantenimiento preventivo, correctivo y calibración.",
  "job.j3.a2": "Desarrollé un sistema automático de alertas de mantenimiento y calibración con Google Sheets y Apps Script.",
  "job.j3.a3": "Apoyé la baja y reposición de equipos y los registros para acreditación.",
  "job.j3.k1": "Mantenimiento y calibración",
  "job.j3.k2": "Automatización de procesos",
  "job.edu": "Formación",
  "job.edu.degree": "Ingeniería Biomédica",
  "job.edu.diploma": "Diplomado en Compras y Mercadeo de Dispositivos Médicos · 2024",

  "skills.title": "Habilidades",
  "skills.reg": "Regulatorio y cumplimiento",
  "skills.r1": "Registros sanitarios INVIMA",
  "skills.r2": "Decreto 4725 / 2005",
  "skills.r3": "Tecnovigilancia (Res. 4816 / 2008)",
  "skills.r4": "Clasificación de riesgo",
  "skills.r5": "Revisión de dossiers técnicos",
  "skills.sci": "Calidad científica y de contenido",
  "skills.s1": "Revisión de documentación técnica",
  "skills.s2": "Inglés técnico internacional",
  "skills.s3": "Revisión de evidencia clínica",
  "skills.s4": "Atención al detalle",
  "skills.bio": "Ingeniería Biomédica",
  "skills.b1": "Gestión de tecnología en salud",
  "skills.b2": "Ciclo de vida de equipos",
  "skills.b3": "Mantenimiento y calibración",
  "skills.b4": "Acreditación y estándares de calidad",
  "skills.data": "Datos y automatización",
  "skills.d1": "Excel avanzado",
  "skills.d4": "Tableros de KPI",
  "skills.tools": "Herramientas digitales",
  "skills.t3": "Desarrollo asistido por IA",
  "skills.lang": "Idiomas",
  "skills.l1": "Español — nativo",
  "skills.l2": "Inglés — C1",

  "about.title": "Sobre mí",
  "about.p1": "Soy Ingeniero Biomédico de la Universidad Manuela Beltrán y vivo en Bogotá. Empecé en el entorno hospitalario, gestionando equipos biomédicos, y hoy trabajo en asuntos regulatorios de dispositivos médicos.",
  "about.p2": "Lo que más disfruto es leer con cuidado documentación científica y técnica, encontrar dónde un proceso puede funcionar mejor y construir herramientas digitales sencillas que hagan real esa mejora.",
  "about.p3": "Estoy creciendo hacia roles donde se encuentran la ciencia, la calidad y la tecnología, dentro de la industria farmacéutica, MedTech y de Ciencias de la Vida.",
  "about.f1": "Ubicación",
  "about.f2": "Formación",
  "about.f2v": "Ingeniería Biomédica",
  "about.f3": "Idiomas",
  "about.f3v": "Español · Inglés C1",
  "about.f4": "Enfoque",
  "about.f4v": "MedTech · Ciencias de la Vida",

  "contact.title": "Conectemos y construyamos mejores soluciones en salud.",
  "contact.email": "Correo",
  "contact.cv": "Hoja de vida",
  "contact.cvsub": "PDF · en inglés",
  "footer.built": "Diseñado y construido con HTML, CSS y JavaScript.",
};

const TITLES = {
  en: "Manuel Melo · Biomedical Engineer · Regulatory Affairs & Digital Innovation",
  es: "Manuel Melo · Ingeniero Biomédico · Asuntos Regulatorios e Innovación Digital",
};

const root = document.documentElement;
root.classList.add("js");

const store = {
  get(k) { try { return localStorage.getItem(k); } catch (_) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (_) {} },
};

/* ---------- 2. Idioma ---------- */
// Guarda el inglés original de cada elemento para poder volver a él.
const i18nNodes = [...document.querySelectorAll("[data-i18n]")];
const EN = {};
i18nNodes.forEach((el) => { EN[el.dataset.i18n] ??= el.textContent; });
document.querySelectorAll("[data-i18n-aria]").forEach((el) => { EN[el.dataset.i18nAria] ??= el.getAttribute("aria-label"); });
document.querySelectorAll("[data-i18n-alt]").forEach((el) => { EN[el.dataset.i18nAlt] ??= el.getAttribute("alt"); });
EN["a11y.lang"] = "Cambiar idioma a español";
EN["a11y.themeLight"] = "Switch to light mode";
EN["a11y.themeDark"] = "Switch to dark mode";

let lang = "en";
const tr = (key) => (lang === "es" ? ES[key] : EN[key]) ?? EN[key] ?? "";

function setLang(next) {
  lang = next === "es" ? "es" : "en";
  root.lang = lang;
  document.title = TITLES[lang];
  i18nNodes.forEach((el) => { const v = tr(el.dataset.i18n); if (v) el.textContent = v; });
  document.querySelectorAll("[data-i18n-aria]").forEach((el) => el.setAttribute("aria-label", tr(el.dataset.i18nAria)));
  document.querySelectorAll("[data-i18n-alt]").forEach((el) => el.setAttribute("alt", tr(el.dataset.i18nAlt)));
  document.querySelectorAll("[data-lang]").forEach((s) => s.classList.toggle("active", s.dataset.lang === lang));
  updateThemeLabel();
}

document.getElementById("langToggle").addEventListener("click", () => {
  const next = lang === "es" ? "en" : "es";
  store.set("langChoice", next); // misma clave que el clasificador (mismo dominio)
  setLang(next);
});

/* ---------- 3. Tema (oscuro por defecto) ---------- */
const themeBtn = document.getElementById("themeToggle");
function updateThemeLabel() {
  const dark = root.dataset.theme !== "light";
  themeBtn.setAttribute("aria-label", tr(dark ? "a11y.themeLight" : "a11y.themeDark"));
  document.querySelector('meta[name="theme-color"]').content = dark ? "#0B1220" : "#F6F8FB";
}
themeBtn.addEventListener("click", () => {
  const next = root.dataset.theme === "light" ? "dark" : "light";
  root.dataset.theme = next;
  store.set("themeChoice", next);
  updateThemeLabel();
});

setLang(store.get("langChoice") || "en");

/* ---------- 4. Menú móvil y navegación ---------- */
const nav = document.getElementById("nav");
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

function closeMenu() {
  navLinks.classList.remove("open");
  menuBtn.setAttribute("aria-expanded", "false");
}
menuBtn.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(open));
});
navLinks.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeMenu));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeMenu(); });

const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 8);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Resalta en el menú la sección visible
const sections = [...navLinks.querySelectorAll("a")].map((a) => document.querySelector(a.getAttribute("href")));
const spy = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    navLinks.querySelectorAll("a").forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
  });
}, { rootMargin: "-45% 0px -50% 0px" });
sections.forEach((s) => s && spy.observe(s));

document.getElementById("year").textContent = new Date().getFullYear();

/* ---------- 5. Aparición suave ---------- */
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const revealEls = document.querySelectorAll(".reveal");
if (reduceMotion || !("IntersectionObserver" in window)) {
  revealEls.forEach((el) => el.classList.add("visible"));
} else {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  revealEls.forEach((el, i) => {
    el.style.transitionDelay = el.closest(".hero") ? `${i * 70}ms` : "0ms";
    io.observe(el);
  });
}

/* ---------- 6. Hélice molecular (SVG generado) ----------
   Dos hebras sinusoidales con puentes; gira lentamente cuando es visible
   y queda estática si el usuario prefiere reducir el movimiento. */
(function helix() {
  const svg = document.getElementById("helix");
  if (!svg) return;
  const NS = "http://www.w3.org/2000/svg";
  const W = 320, H = 420, cx = W / 2, amp = 92, turns = 1.6, rungs = 18, top = 20, bottom = H - 20;
  const mk = (tag, cls) => { const n = document.createElementNS(NS, tag); n.setAttribute("class", cls); return n; };

  const rungG = mk("g", "rungs");
  const pathA = mk("path", "strand strand-a");
  const pathB = mk("path", "strand strand-b");
  const nodeG = mk("g", "nodes");
  svg.append(rungG, pathB, pathA, nodeG);

  const rungEls = [], nodeEls = [];
  for (let i = 0; i < rungs; i++) {
    const l = mk("line", "rung"); rungG.append(l); rungEls.push(l);
    const a = mk("circle", "node-a"); const b = mk("circle", "node-b");
    nodeG.append(a, b); nodeEls.push([a, b]);
  }

  function draw(phase) {
    const pts = (offset) => {
      let d = "";
      for (let s = 0; s <= 80; s++) {
        const t = s / 80, y = top + t * (bottom - top);
        const x = cx + amp * Math.sin(t * turns * 2 * Math.PI + phase + offset);
        d += (s ? "L" : "M") + x.toFixed(1) + " " + y.toFixed(1);
      }
      return d;
    };
    pathA.setAttribute("d", pts(0));
    pathB.setAttribute("d", pts(Math.PI));
    for (let i = 0; i < rungs; i++) {
      const t = (i + 0.5) / rungs, y = top + t * (bottom - top);
      const ang = t * turns * 2 * Math.PI + phase;
      const xa = cx + amp * Math.sin(ang), xb = cx + amp * Math.sin(ang + Math.PI);
      const depth = Math.cos(ang); // >0: hebra A al frente
      const [a, b] = nodeEls[i];
      rungEls[i].setAttribute("x1", xa); rungEls[i].setAttribute("x2", xb);
      rungEls[i].setAttribute("y1", y); rungEls[i].setAttribute("y2", y);
      a.setAttribute("cx", xa); a.setAttribute("cy", y); a.setAttribute("r", (4.2 + 1.6 * depth).toFixed(2));
      b.setAttribute("cx", xb); b.setAttribute("cy", y); b.setAttribute("r", (4.2 - 1.6 * depth).toFixed(2));
      a.style.opacity = (0.65 + 0.35 * depth).toFixed(2);
      b.style.opacity = (0.65 - 0.35 * depth).toFixed(2);
    }
  }

  draw(0.6);
  if (reduceMotion) return;

  let visible = true, phase = 0.6, last = performance.now();
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) { last = performance.now(); requestAnimationFrame(tick); } }).observe(svg);
  function tick(now) {
    if (!visible || document.hidden) return;
    phase += (now - last) * 0.00035;
    last = now;
    draw(phase);
    requestAnimationFrame(tick);
  }
  document.addEventListener("visibilitychange", () => { if (!document.hidden && visible) { last = performance.now(); requestAnimationFrame(tick); } });
})();
