const DATA = {
  name: "Abdullah Almoheb",
  shortName: "AM",
  roles: [
    "Backend Developer",
    "ASP.NET Core Developer",
    "Web API Developer",
    "C# / .NET Developer",
  ],
  heroIntro:
    "I build secure RESTful APIs and backend services with C#, ASP.NET Core and SQL Server — with clean architecture, JWT authentication and solid database design.",
  avatar: "images/Me2.jpeg",
  cvLink: "Abdullah_Almoheb_CV.pdf",

  about: {
    title: "Backend-focused .NET developer building secure, reliable APIs",
    paragraphs: [
      "I'm a .NET developer focused on backend development with C# and ASP.NET Core, holding a Bachelor's degree in Computer Science. I develop RESTful APIs, implement CRUD operations and secure endpoints with JWT-based authentication.",
      "I'm currently a Backend Developer Intern at Maretis Technology, developing backend services and RESTful APIs with ASP.NET Core Web API.",
      "I have a strong foundation in OOP, data structures, 3-tier architecture and SQL Server database development, and I've built complete Windows desktop systems with .NET and WinForms.",
    ],
    info: [
      { label: "Role", value: "Backend Developer (ASP.NET Core)" },
      { label: "Location", value: "Syria" },
      { label: "Email", value: "abdullahalmooheb@gmail.com" },
      { label: "Degree", value: "B.Sc. Computer Science" },
      { label: "Languages", value: "Arabic, English" },
    ],
    stats: [
      { number: 5, suffix: "+", label: "Projects Built" },
      { number: 22, suffix: "", label: "Courses Completed" },
      { number: 10, suffix: "+", label: "Technologies Used" },
      { number: 45, suffix: "+", label: "Happy Clients" },
    ],
  },

  skills: [
    {
      category: "Backend (ASP.NET Core)",
      items: [
        { name: "C#", level: 90 },
        { name: "ASP.NET Core Web API", level: 90 },
        { name: "RESTful APIs & CRUD", level: 85 },
        { name: "JWT Authentication", level: 95 },
        { name: ".NET Framework / WinForms", level: 90 },
      ],
    },
    {
      category: "Database & Architecture",
      items: [
        { name: "SQL Server / Stored Procedures", level: 85 },
        { name: "ADO.NET", level: 90 },
        { name: "OOP & Data Structures", level: 90 },
        { name: "3-Tier Architecture", level: 90 },
        { name: "Git & GitHub", level: 95 },
      ],
    },
    {
      category: "Also Familiar With",
      items: [
        { name: "HTML5", level: 65 },
        { name: "CSS3", level: 60 },
        { name: "JavaScript (Basic)", level: 45 },
        { name: "Gemini API Integration", level: 60 },
        { name: "C++", level: 70 },
      ],
    },
  ],

  projects: [
    {
      title: "Students Management API",
      category: "Web API",
      description:
        "A RESTful API built with ASP.NET Core Web API for managing student records — full CRUD operations, JWT-based authentication to secure endpoints, and proper handling of HTTP requests and responses.",
      image: "images/students-api.svg",
      tags: ["ASP.NET Core", "Web API", "JWT", "SQL Server"],
      live: "",
      code: "https://github.com/abode-moheb",
    },
    {
      title: "DVLD — Driving License Management",
      category: "Desktop App",
      description:
        "A comprehensive desktop system for issuing, renewing, suspending and tracking driving licenses, with role-based user management, an admin panel, automated test scheduling, international licenses and a full audit trail.",
      image: "images/dvld.svg",
      tags: ["C#", ".NET", "WinForms", "SQL Server", "3-Tier"],
      live: "",
      code: "https://github.com/abode-moheb",
    },
    {
      title: "Store Management System",
      category: "Desktop App",
      description:
        "A point-of-sale desktop application for a family retail store with barcode scanner integration, real-time pricing, inventory CRUD, sales tracking, invoice printing and reports.",
      image: "images/store.svg",
      tags: ["C#", "WinForms", "SQL Server", "Barcode"],
      live: "",
      code: "https://github.com/abode-moheb",
    },
    {
      title: "Wazifni — Job Recruitment Platform",
      category: "Graduation Project 🏆",
      description:
        "Award-winning full-stack team graduation project (Certificate of Honor). A job recruitment website that uses Google Gemini AI to analyze uploaded CVs and recommend suitable jobs, with job listings, applications, filtering and user profiles.",
      image: "images/wazifni.svg",
      tags: ["Laravel", "HTML/CSS/JS", "Gemini API", "Team Project"],
      live: "",
      code: "https://github.com/abode-moheb",
    },
  ],

  services: [
    {
      icon: "⚙️",
      title: "RESTful Web APIs",
      description:
        "Clean, well-structured APIs with ASP.NET Core Web API, ready to power web and mobile clients.",
    },
    {
      icon: "🔐",
      title: "Authentication & Authorization",
      description:
        "JWT-secured endpoints, user management and role-based access control.",
    },
    {
      icon: "🗄️",
      title: "Database Design & SQL",
      description:
        "Well-structured SQL Server databases with stored procedures, reporting and ADO.NET data access.",
    },
    {
      icon: "🧱",
      title: "Backend Business Logic",
      description:
        "Maintainable services built on OOP and 3-tier architecture that keep data, logic and presentation separate.",
    },
    {
      icon: "🖥️",
      title: "Desktop Business Systems",
      description:
        "Management and POS systems with C# .NET & WinForms — inventory, sales, invoices and reports.",
    },
    {
      icon: "🔌",
      title: "Third-Party Integrations",
      description:
        "Connecting systems to external services and AI APIs like Google Gemini, or hardware like barcode scanners.",
    },
  ],

  contact: {
    text: "Need a backend API, a database-driven system or a desktop application? Let's talk about your project — I'll get back to you as soon as possible.",
    email: "abdullahalmooheb@gmail.com",
    phone: "+963931823392",
    location: "Syria",
    socials: [
      { name: "GitHub", url: "https://github.com/abode-moheb" },
      {
        name: "LinkedIn",
        url: "https://linkedin.com/in/abdullah-al-moheb-045015238",
      },
    ],
  },
};
