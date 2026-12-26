/**
 * =========================================================================
 *  PORTFOLIO DATA — DEMO PROFILE FOR DINESH KUMAR S
 * =========================================================================
 *  Complete demo-ready content. You can swap any detail with your real
 *  links, email, or projects anytime right here.
 */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Dinesh Kumar S",
    role: "Software Developer",
    degree: "BCA (Bachelor of Computer Applications)",
    college: "Hindusthan Arts and Science College",
    location: "Coimbatore, Tamil Nadu, India",
    status: "Open to Software Developer Opportunities",
    email: "dinesh.tech..in@gmail.com",
    summary:
      "Passionate about building clean, responsive web applications, reliable backend APIs, and practical software solutions that turn ideas into working products.",
    socials: [
      {
        label: "GitHub",
        url: "https://github.com/dineshtechin-sketch",
        icon: "github",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/in/dinestechi",
        icon: "linkedin",
      },
      {
        label: "Email",
        url: "mailto:dinesh.tech.in@gmail.com",
        icon: "mail",
      },
    ],
  },

  about: {
    meta: [
      { key: "Name", val: "Dinesh Kumar S" },
      { key: "Degree", val: "BCA" },
      { key: "College", val: "Hindusthan Arts & Science" },
      { key: "Location", val: "Coimbatore, IN" },
    ],
    paragraphs: [
      'I am <strong>Dinesh Kumar S</strong>, a dedicated <strong>Software Developer</strong> with a <strong>Bachelor of Computer Applications (BCA)</strong> background from <strong>Hindusthan Arts and Science College</strong>. I enjoy breaking down real-world problems and crafting software that is clean, reliable, and intuitive to use.',
      "My core strength lies in combining strong computer science fundamentals—data structures, database design, object-oriented programming, and web architecture—with hands-on full-stack development using modern tools and frameworks.",
      "I am continuously exploring new technologies, refining code quality, and looking for opportunities where I can contribute to meaningful products alongside an engineering team.",
    ],
    pillars: [
      {
        title: "Clean Architecture",
        desc: "Writing readable, modular code with clear separation of concerns and maintainable patterns.",
        icon: "layers",
      },
      {
        title: "Full-Stack Thinking",
        desc: "Connecting polished user interfaces with structured APIs, validation, and reliable databases.",
        icon: "cpu",
      },
      {
        title: "Continuous Growth",
        desc: "Learning quickly through hands-on projects, debugging, documentation, and peer feedback.",
        icon: "zap",
      },
    ],
  },

  skills: [
    // Languages
    { name: "JavaScript (ES6+)", code: "JS", category: "Languages", level: "Core", score: 88 },
    { name: "Java", code: "JV", category: "Languages", level: "Core", score: 82 },
    { name: "Python", code: "PY", category: "Languages", level: "Working", score: 78 },
    { name: "SQL", code: "SQ", category: "Languages", level: "Core", score: 84 },
    { name: "C / C++", code: "C+", category: "Languages", level: "Foundation", score: 72 },

    // Frontend
    { name: "HTML5 & Semantic UI", code: "H5", category: "Frontend", level: "Core", score: 92 },
    { name: "CSS3 & Responsive Design", code: "CS", category: "Frontend", level: "Core", score: 88 },
    { name: "React.js", code: "RC", category: "Frontend", level: "Working", score: 80 },

    // Backend
    { name: "Node.js", code: "ND", category: "Backend", level: "Working", score: 78 },
    { name: "Express.js", code: "EX", category: "Backend", level: "Working", score: 76 },
    { name: "REST API Design", code: "AP", category: "Backend", level: "Core", score: 84 },

    // Database & Tools
    { name: "MySQL", code: "MY", category: "Database & Tools", level: "Core", score: 84 },
    { name: "MongoDB", code: "MG", category: "Database & Tools", level: "Working", score: 75 },
    { name: "Git & GitHub", code: "GT", category: "Database & Tools", level: "Core", score: 86 },
    { name: "VS Code & Postman", code: "VS", category: "Database & Tools", level: "Core", score: 88 },
  ],

  projects: [
    {
      id: "campus-hub",
      title: "Neurosense - AI human wellbeing support system",
      category: "IOT + FullStack",
      year: "2026",
      featured: true,
      theme: "indigo",
      summary:
        "A centralized college management portal for BCA departments to manage attendance, timetables, notices, and academic resources.",
      description:
        "Designed to streamline everyday campus workflows for students and faculty. Features role-based dashboards, notice broadcasts, attendance percentage tracking, and downloadable study materials backed by a structured relational database.",
      tech: ["React", "Node.js", "Express", "MySQL"],
      features: [
        "Role-based views for Students, Faculty, and Administrators",
        "Automated attendance percentage calculations with low-attendance alerts",
        "Searchable study material repository grouped by semester and subject",
        "RESTful API with input validation and structured error responses",
      ],
      repoUrl: "https://github.com/dineshkumar-s/campushub",
      demoUrl: "",
    },
   
  ],

  education: [
    {
      period: "2024 – 2026",
      title: "Bachelor of Computer Applications (BCA)",
      organization: "Hindusthan Arts and Science College",
      location: "Coimbatore, Tamil Nadu",
      primary: true,
      description:
        "Core academic foundation in computer applications, software engineering, database systems, and web technologies—paired with practical lab assignments and full-stack software project development.",
      highlights: [
        "Data Structures & Algorithms",
        "DBMS & SQL",
        "Object-Oriented Programming",
        "Web Technologies",
        "Operating Systems",
        "Software Engineering",
      ],
    },
    {
      period: "2024 – Present",
      title: "Full-Stack Web Development & Projects",
      organization: "Independent Engineering Lab",
      location: "GitHub / Hands-On Practice",
      primary: false,
      description:
        "Designing responsive interfaces, building RESTful APIs, and shipping database-backed applications to bridge classroom theory with real-world engineering workflows.",
      highlights: [
        "Responsive Dark UI Systems",
        "REST API Architecture",
        "Git & Version Control",
        "Debugging & Testing",
      ],
    },
    {
      period: "2025",
      title: "Technical Workshops & Certifications",
      organization: "Department Seminars & Online Courses",
      location: "Coimbatore & Online",
      primary: false,
      description:
        "Completed hands-on training focused on modern JavaScript, relational database optimization, backend API security basics, and collaborative coding workflows.",
      highlights: [
        "JavaScript ES6+",
        "SQL & Database Design",
        "Git & GitHub Workflows",
        "Problem Solving",
      ],
    },
  ],
};
