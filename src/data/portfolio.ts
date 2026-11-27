export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  stack: string[];
  highlights: string[];
  githubUrl: string;
  screenshot?: string;
  screenshotAlt?: string;
  ciBadge: string;
  language: string;
}

export interface SkillGroup {
  category: string;
  items: { name: string; level: "Core" | "Working Knowledge" | "Foundational" }[];
}

export const PROFILE = {
  name: "Dileep Kumar Reddy",
  role: "Software Engineer Aspirant",
  headline: "B.Tech CSE '27 · Full-Stack & Java Developer",
  institution: "Bharath Institute of Higher Education and Research",
  location: "Chennai, India",
  graduation: "2027",
  cgpa: "9.1 / 10",
  githubUsername: "Dileep-4321",
  githubUrl: "https://github.com/Dileep-4321",
  linkedinUrl: "https://www.linkedin.com/in/dileep-kumar4321",
  resumePath: "/Dileep_Kumar_Reddy_Resume.pdf",
  intro:
    "Computer Science and Engineering undergraduate focused on building tested full-stack web applications, real-time APIs, local-first AI desktop tools, and clean Java Data Structures & Algorithms solutions.",
  careerTargets: [
    "Software Engineer (SDE)",
    "Full-Stack Developer",
    "Java Developer",
  ],
} as const;

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Programming Languages",
    items: [
      { name: "Java", level: "Core" },
      { name: "Python", level: "Core" },
      { name: "JavaScript", level: "Core" },
      { name: "SQL", level: "Working Knowledge" },
    ],
  },
  {
    category: "Frontend Development",
    items: [
      { name: "React", level: "Core" },
      { name: "Next.js", level: "Core" },
      { name: "HTML5 & CSS3", level: "Core" },
    ],
  },
  {
    category: "Backend & Databases",
    items: [
      { name: "Node.js & Express.js", level: "Core" },
      { name: "Flask", level: "Working Knowledge" },
      { name: "MongoDB (Mongoose)", level: "Core" },
      { name: "SQLite & PostgreSQL", level: "Working Knowledge" },
    ],
  },
  {
    category: "AI / Machine Learning",
    items: [
      { name: "NumPy & Pandas", level: "Working Knowledge" },
      { name: "Scikit-Learn & Random Forest", level: "Working Knowledge" },
      { name: "CNN & Deep Learning", level: "Foundational" },
    ],
  },
  {
    category: "CS Fundamentals & Tools",
    items: [
      { name: "DSA, OOP, DBMS, OS, CN", level: "Core" },
      { name: "Git, GitHub & GitHub Actions", level: "Core" },
      { name: "VS Code", level: "Core" },
      { name: "Power BI & Tableau", level: "Foundational" },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "nexora-ai",
    title: "NEXORA AI",
    tagline: "Real-Time AI-Powered Project Management SaaS",
    description:
      "Full-stack SaaS platform built with Next.js, Express, Socket.IO, and MongoDB featuring 5-role RBAC, backend client confidentiality filtering, Gantt critical-path timelines, deterministic delay forecasting, workload rebalancing, and PDF/Excel analytics exports.",
    stack: ["Next.js", "React", "Node.js", "Express", "Socket.IO", "MongoDB", "JWT"],
    highlights: [
      "15 automated backend test suites (148 passing assertions) verified on MongoDB 7 in CI",
      "Strict 5-role RBAC firewall masking internal staff telemetry from client API payloads",
      "Explainable bottleneck detection and human-in-the-loop task reassignment workflow",
    ],
    githubUrl: "https://github.com/Dileep-4321/nexora-ai",
    screenshot: "/screenshots/nexora-dashboard.png",
    screenshotAlt: "NEXORA AI Project Manager Dashboard",
    ciBadge: "https://github.com/Dileep-4321/nexora-ai/actions/workflows/ci.yml/badge.svg",
    language: "JavaScript",
  },
  {
    id: "jarvis-ai",
    title: "JARVIS AI",
    tagline: "Local-First Voice & Desktop AI Assistant for macOS",
    description:
      "Privacy-first macOS desktop AI assistant combining offline Whisper speech recognition, local wake-word detection, Ollama LLM reasoning, multi-step action planning, PySide6 Command Center GUI, and a backend-authoritative 3-tier security permission model.",
    stack: ["Python", "PySide6", "Ollama", "faster-whisper", "openWakeWord", "SQLite"],
    highlights: [
      "3-tier permission engine (SAFE / CONFIRM / RESTRICTED) blocking unauthorized paths",
      "Offline voice pipeline with 16 kHz resampling, silence rejection, and dual TTS fallback",
      "Automated macOS GitHub Actions CI verifying permissions, planner, and SQLite memory",
    ],
    githubUrl: "https://github.com/Dileep-4321/jarvis-ai",
    screenshot: "/screenshots/jarvis-command-center.png",
    screenshotAlt: "JARVIS AI PySide6 Command Center GUI",
    ciBadge: "https://github.com/Dileep-4321/jarvis-ai/actions/workflows/ci.yml/badge.svg",
    language: "Python",
  },
  {
    id: "personal-growth-system",
    title: "Personal Growth System",
    tagline: "Habit Analytics, Goal Tracking & ML Study-Hour Predictor",
    description:
      "Full-stack Flask application tracking daily habits, growth scores, goal progress, streaks, and Pearson correlations alongside an automated K-Fold cross-validation ML pipeline comparing Linear, Ridge, and Random Forest regressors.",
    stack: ["Python", "Flask", "Scikit-Learn", "Pandas", "SQLite", "PostgreSQL"],
    highlights: [
      "Dual database abstraction running seamlessly on local SQLite or PostgreSQL (DATABASE_URL)",
      "K-Fold cross-validated model selection with transparent evaluation limitations",
      "Automated unittest CI covering routes, form validation, goals, and ML training",
    ],
    githubUrl: "https://github.com/Dileep-4321/personal_growth_system",
    screenshot: "/screenshots/pgs-dashboard.png",
    screenshotAlt: "Personal Growth System GrowthOS Dashboard",
    ciBadge: "https://github.com/Dileep-4321/personal_growth_system/actions/workflows/ci.yml/badge.svg",
    language: "Python",
  },
  {
    id: "dsa-java-solutions",
    title: "DSA Java Solutions",
    tagline: "51 Verified Java Solutions Across 20 Core CS Topics",
    description:
      "Structured Java Data Structures and Algorithms repository spanning Arrays, Strings, Graphs, Dynamic Programming, Heaps, Tries, Sliding Window, Two Pointers, Greedy, and Backtracking—grouped by Easy/Medium/Hard with complexity analysis and executable assertion tests.",
    stack: ["Java 17+", "Algorithms", "Data Structures", "GitHub Actions"],
    highlights: [
      "51 standalone Java solutions across all 20 core technical interview categories",
      "Every file documents problem statement, approach, edge cases, and Big-O complexity",
      "JDK 21 GitHub Actions CI compiles and executes every file with assertions enabled (-ea)",
    ],
    githubUrl: "https://github.com/Dileep-4321/dsa-java-solutions",
    ciBadge: "https://github.com/Dileep-4321/dsa-java-solutions/actions/workflows/ci.yml/badge.svg",
    language: "Java",
  },
];

export const EDUCATION = [
  {
    institution: "Bharath Institute of Higher Education and Research, Chennai",
    degree: "B.Tech in Computer Science and Engineering",
    period: "2023 – 2027",
    score: "CGPA: 9.1 / 10",
    details:
      "Core coursework in Data Structures & Algorithms, Object-Oriented Programming, DBMS, Operating Systems, Computer Networks, and Machine Learning.",
  },
  {
    institution: "Jawahar Navodaya Vidyalaya, Chittoor",
    degree: "CBSE Senior Secondary (Class XII) & Secondary (Class X)",
    period: "2020 – 2022",
    score: "Class XII: 77.8% · Class X: 87.6%",
    details: "Science and Mathematics foundation.",
  },
];

export const VIRTUAL_INTERNSHIPS = [
  {
    title: "MERN Full Stack Virtual Internship",
    organization: "AICTE EduSkills",
    period: "Jun 2026 – Aug 2026",
    summary:
      "Completed structured virtual training covering MongoDB, Express.js, React, and Node.js full-stack application workflows.",
  },
  {
    title: "Android Developer Virtual Internship",
    organization: "Google for Developers – AICTE EduSkills",
    period: "Jul 2025 – Sep 2025",
    summary:
      "Completed virtual internship focused on Android architecture, application design, and mobile development fundamentals.",
  },
];

export const CERTIFICATIONS = [
  "Alpha – Data Structures and Algorithms with Java (Apna College)",
  "Introduction to Prompt Engineering",
];
