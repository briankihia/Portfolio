import { Github, Linkedin } from "lucide-react";

export const THEME = {
  light: {
    paper: "#F2ECDE",
    paper2: "#FBF8F1",
    ink: "#1B160F",
    inkMuted: "#7A6E5B",
    accent: "#A8632F",
    line: "#DCD2BB",
    lineStrong: "#B7A987",
  },
  dark: {
    paper: "#14120E",
    paper2: "#1D1A14",
    ink: "#F2ECDE",
    inkMuted: "#968972",
    accent: "#D3924F",
    line: "#332D22",
    lineStrong: "#4A4131",
  },
};

export const SECTIONS = [
  { n: "00", label: "Intro", href: "#top" },
  { n: "01", label: "Background", href: "#background" },
  { n: "02", label: "Field Notes", href: "#field-notes" },
  { n: "03", label: "Experience", href: "#experience" },
  { n: "04", label: "Systems", href: "#products" },
  { n: "05", label: "Toolkit", href: "#toolkit" },
  { n: "06", label: "Contact", href: "#contact" },
];

export const DISCIPLINES = [
  "Full-Stack Architecture",
  "Autonomous AI Agents",
  "RAG Pipelines",
  "Systems Design",
  "React",
  "Next.js",
  "Django / FastAPI",
  "Founder",
];

export const STATS = [
  { value: "4+", suffix: "yrs", label: "Shipping production systems" },
  { value: "3", suffix: "", label: "Patents (2026)" },
  { value: "2×", suffix: "", label: "Build54 Nairobi wins — Individual & Team" },
];

export const TIMELINE = [
  { year: "'22", text: "Began full-stack system architecture and web engineering" },
  { year: "'24", text: "Founded Systiq, shipping enterprise workflow automation" },
  { year: "'26", text: "Holds 3 patents" },
  { year: "'26", text: "Won Individual & Team tracks at Build54 Nairobi; launched Kuzana Brain" },
];

export const ROLES = [
  {
    roman: "I",
    title: "Founder & Lead Engineer",
    org: "Systiq · Nairobi",
    period: "2024 — Present",
    summary:
      "Lead the architecture and build of Systiq's enterprise systems end to end — from predictive infrastructure monitoring to institutional AI knowledge engines — while running the firm's engineering practice.",
    highlights: [
      {
        label: "Predictive Logistics Monitor",
        detail: "System-log monitor that runs predictive mitigation models on live streams to flag server and platform downtime before it cascades.",
        stat: "Enterprise Beta",
      },
      {
        label: "Kuzana Brain",
        detail: "Institutional RAG knowledge engine built for a hackathon bounty and hardened into live production use.",
        stat: "Build54 Winner",
      },
    ],
  },
  {
    roman: "II",
    title: "Full-Stack Engineer",
    org: "Independent · Nairobi",
    period: "2022 — 2024",
    summary:
      "Built full-stack web systems and infrastructure independently, establishing the architecture discipline and technical depth that later became the foundation of Systiq.",
    highlights: [
      {
        label: "Full-Stack Foundations",
        detail: "EDIT: name the specific systems or clients from this period — e.g. number of applications shipped, stack used, or scale served.",
        stat: "EDIT: add detail",
      },
      {
        label: "System Design Discipline",
        detail: "Practiced spec-first architecture review before implementation, a habit carried into every system built since.",
        stat: "Process-first",
      },
    ],
  },
];

export const PRODUCTS = [
  {
    plate: "B.01",
    name: "Predictive Logistics Monitor",
    tagline: "System log monitoring that predicts server and platform downtime hours before it happens.",
    role: "Founder · Lead Systems Architect",
    period: "2024 — Present",
    status: "In Production · Enterprise Beta",
    stack: ["Log Ingestion", "Anomaly Detection", "Predictive Mitigation", "Real-Time Alerting"],
    accent: "#3F5170",
    url: "https://webanalyser-v2.onrender.com/",
  },
  {
    plate: "B.02",
    name: "Kuzana Brain",
    tagline: "The intelligent institutional knowledge management tool serving as the brain of a company.",
    role: "Lead Full-Stack & AI Engineer",
    period: "Built for Build54 Nairobi · June 2026",
    status: "Live Production · Hackathon Bounty",
    stack: ["Next.js", "React", "FastAPI", "RAG", "Vector Databases", "Claude & Gemini APIs"],
    accent: "#8C4A2E",
    url: "https://kuzana-v2.vercel.app/",
  },
];

export const TOOLKIT = [
  {
    id: "T.01",
    title: "AI & Agent Engineering",
    items: ["Autonomous AI Agents", "RAG Pipelines", "Context Engineering", "Gemini API", "Claude API", "Vector Search"],
  },
  {
    id: "T.02",
    title: "Front-End & UI",
    items: ["React", "Next.js", "Tailwind CSS", "TypeScript", "Component Architecture", "Responsive Layouts"],
  },
  {
    id: "T.03",
    title: "Back-End & APIs",
    items: ["Django", "FastAPI", "Node.js", "PHP", "PostgreSQL", "RESTful APIs"],
  },
  {
    id: "T.04",
    title: "Infrastructure & Cloud",
    items: ["Docker", "Git", "Linux Administration", "Blockchain Payment Rails (AVAX)"],
  },
  {
    id: "T.05",
    title: "Languages",
    items: ["Python", "JavaScript", "TypeScript", "PHP", "SQL", "HTML/CSS"],
  },
  {
    id: "T.06",
    title: "Practice",
    items: ["Full-Stack Architecture", "System Design Specs", "Cryptographic Security Protocols", "Business Process Automation"],
  },
];

export const EMAIL = "brianjohnkiama@gmail.com";
export const LOCATION = "Nairobi, Kenya";
export const COORDS = "1.2921° S · 36.8219° E";
export const SOCIALS = [
  { label: "GitHub", href: "https://github.com/briankihia", icon: Github, handle: "github.com/briankihia" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/brian-john-92842b245/", icon: Linkedin, handle: "linkedin.com/in/brian-john-92842b245" },
];
