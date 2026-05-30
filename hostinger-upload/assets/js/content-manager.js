(function () {
  const storageKey = "lylePortfolioContent";

  const fields = [
    ["hero.title", "Hero title", "Hello I'm Lyle Zhyla Patalod!"],
    ["about.subtitle", "About subtitle", "I'm a Web Developer & Information Technology Lecturer"],
    [
      "about.body",
      "About description",
      "Highly organized and detail-oriented IT professional with experience in web development, programming, database management, administrative support, scheduling, customer communication, data management, documentation, and academic coordination.",
    ],
    ["services.subtitle", "Services subtitle", "These are the services I offer"],
    ["services.0.title", "Service 1 title", "WEB DEVELOPMENT"],
    [
      "services.0.description",
      "Service 1 description",
      "Building responsive websites and practical systems using HTML, CSS, JavaScript, Flask, Bootstrap, Tailwind CSS, and REST APIs.",
    ],
    ["services.1.title", "Service 2 title", "Technical Writing"],
    [
      "services.1.description",
      "Service 2 description",
      "Preparing technical documentation, reports, instructional materials, academic research outputs, and clear project notes.",
    ],
    ["services.2.title", "Service 3 title", "IT Instruction"],
    [
      "services.2.description",
      "Service 3 description",
      "Teaching programming, web development, database management, laboratory activities, and project-based IT lessons.",
    ],
    ["services.3.title", "Service 4 title", "Communication Support"],
    [
      "services.3.description",
      "Service 4 description",
      "Managing email correspondence, scheduling, customer communication, client intake, and organized follow-up workflows.",
    ],
    ["services.4.title", "Service 5 title", "Administrative Support"],
    [
      "services.4.description",
      "Service 5 description",
      "Handling records management, data entry, confidential documentation, reports, and academic coordination tasks.",
    ],
    ["services.5.title", "Service 6 title", "Web Design"],
    [
      "services.5.description",
      "Service 6 description",
      "Designing clean interfaces and web pages that support school, business, and organization workflows.",
    ],
    ["education.title", "Education section title", "Educational background"],
    ["education.0.title", "Education 1 title", "Master of Science in Information Technology"],
    [
      "education.0.description",
      "Education 1 description",
      "Major in System Development, Nueva Ecija University of Science and Technology, January 2025 - Present",
    ],
    ["education.1.title", "Education 2 title", "Bachelor of Science in Information Technology"],
    [
      "education.1.description",
      "Education 2 description",
      "Tarlac Agricultural University, August 2020 - May 2024, Cum Laude",
    ],
    ["education.2.title", "Education 3 title", "International Exchange Student Program"],
    ["education.2.description", "Education 3 description", "Indonesia, 5 months"],
    ["education.3.title", "Education 4 title", "Certifications & Trainings"],
    [
      "education.3.description",
      "Education 4 description",
      "Web development, database management, Python programming, software development, data analytics, and academic writing seminars",
    ],
    ["education.4.title", "Education 5 title", "Additional education"],
    ["education.4.description", "Education 5 description", "Available upon request"],
    ["work.0.dates", "Work 1 dates", "October 2024 - May 2026"],
    ["work.0.role", "Work 1 role", "Instructor I"],
    [
      "work.0.description",
      "Work 1 description",
      "Taught web development, programming, database management, and information technology courses. Developed instructional materials and guided student software projects.",
    ],
    ["work.1.dates", "Work 2 dates", "May 2024 - October 2024"],
    ["work.1.role", "Work 2 role", "Intake Coordinator"],
    [
      "work.1.description",
      "Work 2 description",
      "Coordinated client intake and appointment scheduling. Maintained confidential records and databases, managed communications, documentation, reporting, and verified service records.",
    ],
    ["work.2.dates", "Work 3 dates", "January 2025 - Present"],
    ["work.2.role", "Work 3 role", "MSIT - System Development"],
    [
      "work.2.description",
      "Work 3 description",
      "Graduate studies at Nueva Ecija University of Science and Technology, focused on system development and applied information technology.",
    ],
    ["training.0.title", "Training 1 title", "Web Development and Responsive Design Workshop"],
    [
      "training.0.description",
      "Training 1 description",
      "Training in responsive layouts, front-end foundations, and practical web development workflows.",
    ],
    ["training.1.title", "Training 2 title", "Database Management and SQL Training"],
    [
      "training.1.description",
      "Training 2 description",
      "Training in database design, SQL fundamentals, data handling, and information management.",
    ],
    ["training.2.title", "Training 3 title", "Python Programming Workshop"],
    [
      "training.2.description",
      "Training 3 description",
      "Workshop covering Python programming fundamentals and software development problem solving.",
    ],
    ["contact.subtitle", "Contact subtitle", "Available for web development, IT, and admin support opportunities"],
    [
      "contact.body",
      "Contact description",
      "You can reach me through email, phone, or my social profiles. The form keeps the original template layout and opens your email app when sent.",
    ],
    ["contact.phone", "Phone", "0966-650-5101"],
    ["contact.email", "Email", "zhyla.patalod@gmail.com"],
    ["contact.address", "Address", "Camiling, Tarlac, Philippines 2306"],
  ];

  const defaults = fields.reduce((content, field) => {
    content[field[0]] = field[2];
    return content;
  }, {});

  function readContent() {
    try {
      return { ...defaults, ...JSON.parse(localStorage.getItem(storageKey) || "{}") };
    } catch {
      return { ...defaults };
    }
  }

  function saveContent(content) {
    localStorage.setItem(storageKey, JSON.stringify(content, null, 2));
  }

  function applyContent(content = readContent()) {
    Object.entries(content).forEach(([key, value]) => {
      document.querySelectorAll(`[data-edit="${key}"]`).forEach((element) => {
        element.textContent = value;
      });
    });

    if (content["contact.email"]) {
      document.querySelectorAll('form[action^="mailto:"]').forEach((form) => {
        form.setAttribute("action", `mailto:${content["contact.email"]}`);
      });
      document.querySelectorAll('a[href^="mailto:"]').forEach((link) => {
        link.setAttribute("href", `mailto:${content["contact.email"]}`);
      });
    }
  }

  window.PortfolioContent = {
    storageKey,
    fields,
    defaults,
    readContent,
    saveContent,
    applyContent,
  };

  document.addEventListener("DOMContentLoaded", () => applyContent());
})();
