// Traducciones: el español está en el HTML; aquí va el inglés.
const EN = {
  "nav.about": "About",
  "nav.projects": "Projects",
  "nav.experience": "Experience",
  "nav.skills": "Skills",
  "nav.contact": "Contact",
  "hero.eyebrow": "Biomedical Engineer",
  "hero.headline": "Regulatory Affairs · Medical Devices & IVD before INVIMA · Digital tools for regulatory work",
  "hero.cta1": "View projects",
  "hero.cta2": "Download CV",
  "about.title": "About me",
  "about.p1": "I'm a Biomedical Engineer from Universidad Manuela Beltrán working in Regulatory Affairs for medical devices and IVDs. I support marketing authorization submissions to INVIMA, Colombia's health authority, and review technical and legal documentation from international manufacturers.",
  "about.p2": "I come from healthcare technology management at a healthcare provider, and I build tools that automate repetitive work. That combination of regulatory judgment and technical skill is what sets me apart.",
  "projects.title": "Projects",
  "projects.sub": "Tools I build to solve real problems in regulatory work.",
  "projects.problem": "Problem",
  "projects.solution": "Solution",
  "projects.learned": "What I learned",
  "projects.p1.tag": "Featured",
  "projects.p1.try": "Try it →",
  "projects.p1.code": "View code",
  "projects.p1.title": "Medical Device Classifier",
  "projects.p1.problem": "Classifying a medical device by risk (Decree 4725 of 2005) means working through extensive rules, and a mistake delays the whole INVIMA submission.",
  "projects.p1.solution": "A web app that walks you through questions about the device and suggests its risk class, with the applied rule and its rationale.",
  "projects.p1.learned": "Turning regulation into clear decision logic and designing for non-technical users.",
  "exp.title": "Experience",
  "exp.j1.dates": "Sep 2026 — Present",
  "exp.j1.role": "Regulatory Affairs Analyst",
  "exp.j1.a1": "Support medical device registration submissions to INVIMA in line with Colombian regulations.",
  "exp.j1.a2": "Assess Certificates of Free Sale, Declarations of Conformity, technical specifications, clinical evidence and risk management files, identifying compliance gaps.",
  "exp.j1.a3": "Coordinate documentation requirements with international manufacturers and prepare responses to authority requests.",
  "exp.j2.dates": "Nov 2024 — May 2025",
  "exp.j2.role": "Biomedical Engineering Assistant",
  "exp.j2.a1": "Managed medical equipment databases, inventory records and maintenance documentation.",
  "exp.j2.a2": "Coordinated suppliers and service providers to keep equipment available.",
  "exp.j2.a3": "Prepared operational reports to support process monitoring and data-driven decisions.",
  "exp.j3.dates": "Mar 2024 — Sep 2024",
  "exp.j3.role": "Biomedical Engineering Intern",
  "exp.j3.a1": "Built an automated maintenance and calibration alert system with Google Sheets and Apps Script, streamlining administrative tracking.",
  "exp.j3.a2": "Supported equipment traceability, technology replacement and medical equipment decommissioning.",
  "exp.j3.a3": "Prepared technical reports supporting quality and accreditation processes.",
  "exp.edu.label": "Education",
  "exp.edu.degree": "B.Sc. Biomedical Engineering",
  "skills.title": "Skills",
  "skills.reg": "Regulatory & quality",
  "skills.r2": "Decree 4725 of 2005",
  "skills.r3": "Medical devices & IVD",
  "skills.r4": "Risk classification",
  "skills.r5": "Technical documentation review",
  "skills.r6": "Healthcare technology management",
  "skills.tools": "Tools",
  "skills.t1": "Advanced Excel",
  "skills.t2": "AI-assisted development",
  "skills.lang": "Languages",
  "skills.l1": "Spanish — native",
  "skills.l2": "English — C1",
  "contact.title": "Let's talk",
  "contact.sub": "Looking for someone who understands medical device regulation and can also build the tools to manage it? Get in touch.",
  "contact.email": "Email",
  "contact.cv": "CV (PDF)",
  "footer": "Built with HTML, CSS and JavaScript",
};

const nodes = document.querySelectorAll("[data-i18n]");
const ES = {};
nodes.forEach((el) => { ES[el.dataset.i18n] = el.textContent; });

function setLang(lang) {
  const dict = lang === "en" ? EN : ES;
  nodes.forEach((el) => {
    const text = dict[el.dataset.i18n];
    if (text) el.textContent = text;
  });
  document.documentElement.lang = lang;
  document.title = lang === "en"
    ? "Manuel Melo · Biomedical Engineer · Regulatory Affairs"
    : "Manuel Melo · Ingeniero Biomédico · Asuntos Regulatorios";
  document.querySelectorAll("[data-lang]").forEach((s) =>
    s.classList.toggle("active", s.dataset.lang === lang)
  );
}

const saved = localStorage.getItem("langChoice") || "en";
setLang(saved);

document.getElementById("langToggle").addEventListener("click", () => {
  const next = document.documentElement.lang === "es" ? "en" : "es";
  setLang(next);
  localStorage.setItem("langChoice", next);
});

document.getElementById("year").textContent = new Date().getFullYear();

// Animación suave al hacer scroll
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".section .container, .card, .skill-group").forEach((el) => {
  el.classList.add("reveal");
  io.observe(el);
});
