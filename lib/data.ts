export const profile = {
  name: "Subeshan Cobalakirouchenin",
  short: "Subeshan",
  role: "Web & AI Developer",
  tagline: "Final-year IT student building full-stack apps, AI tools and quantum computing experiments. Always learning.",
  location: "Puducherry, India",
  education: "B.Tech Information Technology · Final year · Sri Manakula Vinayagar Engineering College",
  email: "subeshan2005@gmail.com",
  github: "https://github.com/Subeshan707",
  linkedin: "https://www.linkedin.com/in/subeshan/",
  leetcode: "https://leetcode.com/u/Subeshan/",
  githubUser: "Subeshan707",
  // Drop files into /public and set these, e.g. "/resume.pdf" and "/subeshan.jpg".
  // Left empty, the résumé links and the photo stay hidden.
  resume: "",
  photo: "",
};

export const about =
  "I'm an IT undergraduate who turns ideas into working products. I've built MERN chat apps, a quantum-inspired lung-cancer detector and a privacy-first phishing shield. Most of my work combines clean full-stack engineering with applied AI. I enjoy hackathons, open source, and the moment a prototype first works.";

export const stats = [
  // value is the fallback; the live count from GitHub replaces it at build time
  { id: "repos", value: 26, suffix: "+", label: "Public repositories" },
  { value: 1, suffix: "×", label: "Hackathon winner · Unisys UIP 16 pre-finalist" },
  { value: 10, suffix: "+", label: "AI-powered projects" },
];

export const skillRows: string[][] = [
  ["React", "Next.js", "TypeScript", "JavaScript", "Node.js", "Express", "MongoDB", "Socket.IO", "Tailwind CSS", "HTML5", "CSS3"],
  ["Python", "FastAPI", "Flask", "PyTorch", "TensorFlow", "scikit-learn", "YOLOv8", "LangChain", "PennyLane", "Pandas", "NumPy"],
  ["Flutter", "Dart", "Firebase", "PostgreSQL", "MySQL", "AWS", "AWS Bedrock", "Ethical Hacking", "Cisco CCNA", "Vercel", "Render", "Git", "Java", "C", "Figma"],
];

export type Project = {
  title: string;
  repo: string;
  blurb: string;
  tags: string[];
  accent: string;
};

export const projects: Project[] = [
  {
    title: "Cybercential AI",
    repo: "Cybercential-AI",
    blurb: "A phishing and fraud detector that puts privacy first. It scans email, SMS, notifications, clipboard and QR codes in real time and masks personal data twice before analysis.",
    tags: ["Flutter", "Llama 3.3 70B", "n8n", "Railway"],
    accent: "#7c5cff",
  },
  {
    title: "Quantum Lung-Cancer Detection",
    repo: "Quantum-Inspired-Lung-Cancer-Detection",
    blurb: "Lung-cancer detection with a quantum-inspired AI model, plus a Flask web interface and doctor consultations.",
    tags: ["PyTorch", "PennyLane", "Flask"],
    accent: "#22d3ee",
  },
  {
    title: "GenAI Content Platform",
    repo: "genai-content-platform",
    blurb: "A complete platform for creating AI-generated content, built on AWS Bedrock.",
    tags: ["TypeScript", "AWS Bedrock", "GenAI"],
    accent: "#f59e0b",
  },
  {
    title: "Orbit Chat",
    repo: "Watsapp-clone",
    blurb: "A full-stack real-time chat app with OTP login, WebRTC calls, media sharing and an AI assistant.",
    tags: ["React", "Node.js", "Socket.IO", "WebRTC"],
    accent: "#10b981",
  },
  {
    title: "SafetyVision AI",
    repo: "SafetyVision-AI",
    blurb: "A YOLOv8 detector for space-station safety equipment (77.64% mAP), with a desktop app and Falcon AI integration.",
    tags: ["Python", "YOLOv8", "Computer Vision"],
    accent: "#ef4444",
  },
  {
    title: "KindleJoy AI",
    repo: "KindleJoy_AI",
    blurb: "An AI companion app for children with autism. It covers learning, emotion regulation, picture-based communication (AAC), daily routines and updates for caregivers.",
    tags: ["Flutter", "Dart", "AI"],
    accent: "#ec4899",
  },
  {
    title: "Prime Agent",
    repo: "prime-agent-capstone",
    blurb: "A research assistant that turns PDFs and URLs into notes, quizzes, credibility scores and knowledge graphs.",
    tags: ["Streamlit", "Gemini", "LangChain"],
    accent: "#3b82f6",
  },
  {
    title: "VernaCure",
    repo: "vernacure",
    blurb: "A multilingual insurance-tech platform that uses AI and blockchain. Built for the AI IGNITE 2026 hackathon.",
    tags: ["Flutter", "AI", "Blockchain"],
    accent: "#a3e635",
  },
];

export type Milestone = { when: string; title: string; org: string; detail: string };

export const journey: Milestone[] = [
  {
    when: "Jan 2023 – Mar 2027",
    title: "B.Tech, Information Technology",
    org: "Sri Manakula Vinayagar Engineering College",
    detail: "Studying full-stack development, AI/ML, networking and quantum computing.",
  },
  {
    when: "Jul – Aug 2025",
    title: "Web Developer",
    org: "Altruisty · Chennai",
    detail: "Two-month web development role on the Altruisty team in Chennai.",
  },
  {
    when: "Hackathons",
    title: "1× Hackathon Winner",
    org: "Hackathon",
    detail: "Won a hackathon by building a working prototype within the event deadline.",
  },
  {
    when: "Unisys",
    title: "Unisys UIP 16 Pre-Finalist",
    org: "Unisys Innovation Program",
    detail: "Reached the pre-final round of the 16th Unisys Innovation Program.",
  },
];

export const certifications = [
  { name: "AWS Generative AI Foundations", issuer: "Amazon Web Services", accent: "#f59e0b" },
  { name: "GenAI Powered Data Analytics Job Simulation", issuer: "Tata · Forage", accent: "#3b82f6" },
  { name: "Cybersecurity Analyst Job Simulation", issuer: "Tata · Forage", accent: "#ef4444" },
  { name: "CCNA: Switching, Routing & Wireless Essentials", issuer: "Cisco Networking Academy", accent: "#22d3ee" },
  { name: "NPTEL Certification", issuer: "National Programme on Technology Enhanced Learning", accent: "#a78bfa" },
];
