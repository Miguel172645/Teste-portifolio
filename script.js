// Traduções para os textos
const translations = {
  en: {
    "nav-home": "Home",
    "nav-about": "About",
    "nav-skills": "Skills",
    "nav-projects": "Projects",
    "nav-contact": "Contact",

    "hero-name": "Miguel de Oliveira Maciel.",
    "hero-subtitle": "Technology is the bridge between the present and the future.",

    "about-title": "About Me",
    "about-text": `Hello! I was born in Vitória – ES, but I consider myself a "mineiro" at heart, since I've lived in Minas Gerais since I was 2 years old.

Currently, I am a student of the Technical Course in Informatics at Cotemig. I am a curious and motivated person, always interested in the various possibilities that the IT area offers. I constantly seek to learn and develop my skills, aiming to apply the knowledge acquired at school to practical and real projects.

I am very responsible, communicative, and committed to my tasks. Additionally, I am passionate about sports; in 2024, I had the experience of working as a footvolley instructor, which helped me develop leadership and discipline. Currently, I do volunteer work as a catechist at São Judas Church, contributing to my community and improving skills such as empathy and teamwork. I am also passionate about Mountain Biking (MTB), practicing regularly and participating in competitions to challenge my limits and improve my skills.

I believe these experiences, combined with my willingness to learn, will help me choose the ideal field within technology and positively contribute to any project or team. I am excited to transform my learning into practical experiences and grow professionally in the IT field.`,

    "education-title": "Education",
    "education-desc": `Colégio Cotemig - Unidade Barroca
High School and Technical Course in
Informatics and Computer Programming;`,
    "education-status": "In Progress",

    "skills-title": "Skills",
    "skills-hard": "Hard Skills",
    "skills-soft": "Soft Skills",
    "skill-html": "HTML5 and CSS3 - Basic",
    "skill-mysql": "MySQL - Basic",
    "skill-logic": "Programming Logic - Basic",
    "skill-office": "Office Package - Intermediate",
    "skill-english": "English - Basic",
    "skill-communication": "Communication",
    "skill-responsibility": "Responsibility",
    "skill-empathy": "Empathy",
    "skill-organization": "Organization",
    "skill-curiosity": "Curiosity",

    "courses-title": "Courses Taken",
    "course-robotics": "Robotics Course",
    "course-hardware": "Computer Hardware Fundamentals",
    "course-hardware-info": "Cisco Networking Academy. Completed on - Jun 16, 2025",
    "course-fair": "Innovation Fair",

    "projects-title": "Projects",
    "project1-title": "Bravus // E-commerce",
    "project1-desc": "Page developed in HTML and CSS to showcase an e-commerce.",
    "project1-link": "View Project",
    "project2-title": "Real Estate // E-commerce",
    "project2-desc": "Site built to present real estate solutions in a modern and practical way.",
    "project2-link": "View Project",

    "contact-title": "Contact",
    "contact-email": "Email",
    "contact-phone": "Phone"
  },
  pt: {
    // Português — os textos originais estão no HTML, então não precisa reescrever aqui
  }
};

const btnLang = document.getElementById("btn-lang");

btnLang.addEventListener("click", () => {
  const currentLang = document.documentElement.lang || "pt";
  const newLang = currentLang === "pt" ? "en" : "pt";

  // Atualiza a tag lang do HTML
  document.documentElement.lang = newLang;

  // Atualiza o texto do botão
  btnLang.textContent = newLang === "en" ? "Português" : "English";

  // Atualiza todos os textos com data-i18n
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (newLang === "en") {
      el.innerHTML = translations.en[key] || el.innerHTML;
    } else {
      // Para PT, recarrega a página para voltar ao texto original no HTML
      // Ou você pode armazenar em translations.pt para fazer tradução reversa.
      location.reload();
    }
  });
});
