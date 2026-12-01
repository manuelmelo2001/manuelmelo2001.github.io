/* Manuel Melo · Portfolio — idioma, tema y aparición suave.
   El inglés vive en index.html; aquí solo va el español (objeto ES).
   Cada clave corresponde a un atributo data-i18n (texto), data-i18n-aria o data-i18n-alt. */

const ES = {
  "a11y.skip": "Saltar al contenido",
  "a11y.lang": "Switch language to English",
  "nav.experience": "Experiencia",
  "nav.projects": "Proyectos",
  "nav.contact": "Contacto",

  "intro.role": "Ingeniero Biomédico",
  "intro.text": "Trabajo en asuntos regulatorios de dispositivos médicos, con experiencia previa en ingeniería clínica. Me gusta construir herramientas sencillas que aclaran el trabajo técnico, y estoy orientando mi carrera hacia content assurance en Life Sciences.",
  "intro.cv": "Descargar CV",

  "exp.title": "Experiencia",
  "exp.j1.when": "Sep 2026 — Hoy",
  "exp.j1.role": "Analista de Asuntos Regulatorios",
  "exp.j1.text": "Registros, renovaciones y modificaciones de dispositivos médicos ante el INVIMA bajo el Decreto 4725 de 2005. Reviso dossiers técnicos, apoyo la tecnovigilancia y trabajo en inglés con fabricantes extranjeros.",
  "exp.j2.when": "Nov 2024 — May 2025",
  "exp.j2.role": "Asistente de Ingeniería Biomédica",
  "exp.j2.text": "Documentación técnica y regulatoria para acreditación, y trazabilidad e inventario de equipos biomédicos en varias sedes de Bogotá.",
  "exp.j3.when": "Mar — Sep 2024",
  "exp.j3.role": "Practicante de Ingeniería Biomédica",
  "exp.j3.text": "Seguimiento de cronogramas de mantenimiento preventivo y calibración, reposición de equipos y registros de acreditación.",
  "exp.edu": "Ingeniería Biomédica, Universidad Manuela Beltrán.",

  "proj.title": "Proyectos",
  "proj.open": "Abrir app",
  "proj.code": "Código",
  "proj.tests": "Pruebas",
  "proj.p1.title": "Clasificador de dispositivos médicos",
  "proj.p1.text": "Una app web bilingüe que recorre las 18 reglas del Decreto 4725 de 2005 y entrega la clase de riesgo de un dispositivo médico, la regla determinante y una justificación en lenguaje claro. Verificada con 121 ejemplos de dispositivos reales.",
  "proj.p1.alt": "Clasificador de dispositivos médicos mostrando un resultado de Clase III, la regla determinante y su justificación",
  "proj.p2.title": "Alertas de mantenimiento y calibración",
  "proj.p2.text": "Durante mi práctica en Virrey Solís IPS construí un sistema en Google Sheets y Apps Script que sigue las fechas de mantenimiento y calibración de los equipos biomédicos y envía recordatorios automáticos antes de cada vencimiento.",
  "proj.p2.note": "Herramienta interna, no pública",

  "contact.title": "Contacto",
  "contact.email": "Correo",
};

const TITLES = { en: "Manuel Melo · Biomedical Engineer", es: "Manuel Melo · Ingeniero Biomédico" };
const THEME_LABEL = {
  en: { toDark: "Switch to dark mode", toLight: "Switch to light mode" },
  es: { toDark: "Cambiar a modo oscuro", toLight: "Cambiar a modo claro" },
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

/* ---------- Tema (claro por defecto) ---------- */
const themeBtn = document.getElementById("themeToggle");
function syncTheme() {
  const dark = root.dataset.theme === "dark";
  themeBtn.setAttribute("aria-label", THEME_LABEL[lang][dark ? "toLight" : "toDark"]);
  document.querySelector('meta[name="theme-color"]').content = dark ? "#141413" : "#F7F7F4";
}
themeBtn.addEventListener("click", () => {
  const dark = root.dataset.theme !== "dark";
  if (dark) root.dataset.theme = "dark"; else delete root.dataset.theme;
  store.set("themeChoice", dark ? "dark" : "light");
  syncTheme();
});

setLang(store.get("langChoice") || "en");
document.getElementById("year").textContent = new Date().getFullYear();

/* ---------- Cabecera: muestra el nombre cuando la presentación sale de vista ---------- */
const header = document.querySelector(".top");
if ("IntersectionObserver" in window) {
  new IntersectionObserver(([e]) => header.classList.toggle("scrolled", !e.isIntersecting), { rootMargin: "-72px 0px 0px 0px" })
    .observe(document.querySelector("h1"));
} else {
  header.classList.add("scrolled");
}

/* ---------- Aparición suave al hacer scroll ---------- */
const reveals = document.querySelectorAll(".reveal");
if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) {
  reveals.forEach((el) => el.classList.add("visible"));
} else {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
    });
  }, { rootMargin: "0px 0px -60px 0px" });
  reveals.forEach((el) => io.observe(el));
}
