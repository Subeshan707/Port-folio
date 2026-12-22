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
  // Résumé: the printable /resume page (or a PDF in /public, e.g. "/resume.pdf"). Empty hides the links.
  resume: "/resume",
  // Photo shown in the About section (file in /public). Empty hides it.
  photo: "/subeshan.jpg",
  // Availability badge in the hero. Empty hides it.
  availability: "Open to internships · 2026",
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

export type Category = "AI" | "Web" | "Mobile";

export type Project = {
  slug: string;
  title: string;
  repo: string;
  year: number;
  categories: Category[];
  blurb: string;
  tags: string[];
  accent: string;
  /** Real screenshot in /public/work. Without one, a generated cover is used. */
  image?: string;
  imageAlt?: string;
  live?: string;
  context?: string;
  overview: string;
  problem: string;
  approach: string[];
  features: string[];
  stack: { layer: string; tech: string }[];
  results: { value: string; label: string }[];
};

// Case-study content is drawn from each repository's README.
export const projects: Project[] = [
  {
    slug: "cybersentinel-ai",
    title: "CyberSentinel AI",
    repo: "Cybercential-AI",
    year: 2026,
    categories: ["AI", "Mobile"],
    blurb: "A phishing and fraud detector that puts privacy first. It scans email, SMS, notifications, clipboard and QR codes in real time and masks personal data twice before analysis.",
    tags: ["Flutter", "Llama 3.3 70B", "n8n", "Railway"],
    accent: "#7c5cff",
    overview: "CyberSentinel AI detects phishing, scams and fraud in real time across the channels people actually get attacked on: email, SMS, app notifications, copied text and QR codes. It keeps personal data private while doing it.",
    problem: "Scams arrive through many channels at once, and sending raw messages to a cloud AI for checking puts the very data you're protecting at risk.",
    approach: [
      "Detectors capture content from email (IMAP or Google Sign-In), SMS, notifications, the clipboard and QR codes.",
      "A client-side masking service removes personal data before anything leaves the phone.",
      "An offline heuristic engine scores the content with regex and keyword rules, so protection works without internet.",
      "Masked text goes over HTTPS to an n8n workflow on Railway, which masks it a second time (defence in depth).",
      "Groq's Llama 3.3 70B classifies the threat. Its score is merged with the heuristic score into a final risk level.",
      "The user gets an alert matched to the risk, and every result lands in a risk dashboard.",
    ],
    features: ["Email, SMS, notification, clipboard and QR scanning", "Double PII masking (client and server)", "Offline heuristic engine", "AI threat classification with confidence scores", "Risk dashboard with history and trends", "Built-in security education"],
    stack: [
      { layer: "App", tech: "Flutter (Dart), Provider" },
      { layer: "AI", tech: "Groq API · Llama 3.3 70B" },
      { layer: "Backend", tech: "n8n workflows on Railway" },
    ],
    results: [
      { value: "5", label: "detection channels" },
      { value: "2×", label: "PII masking layers" },
      { value: "Offline", label: "heuristic fallback" },
    ],
  },
  {
    slug: "quantum-lung-cancer-detection",
    title: "Quantum Lung-Cancer Detection",
    repo: "Quantum-Inspired-Lung-Cancer-Detection",
    year: 2025,
    categories: ["AI", "Web"],
    blurb: "Lung-cancer detection with a quantum-inspired AI model, plus a Flask web interface and doctor consultations.",
    tags: ["PyTorch", "PennyLane", "Flask"],
    accent: "#22d3ee",
    overview: "A web application that uses a hybrid quantum-classical neural network, built with PennyLane and PyTorch, to detect lung cancer from CT scan images.",
    problem: "Early detection of lung cancer depends on reading CT scans accurately. Clinicians need a fast, accessible tool that explains its confidence and keeps a record of every prediction.",
    approach: [
      "Built the classifier on a ResNet backbone with transfer learning, adding quantum-inspired layers through PennyLane.",
      "Added preprocessing that normalises and augments uploaded scans, with support for JPEG, PNG and DICOM.",
      "Wrapped the model in a Flask web app with login and secure sessions.",
      "Stored patients' predictions in MySQL, with a full history, statistics and PDF/CSV export.",
    ],
    features: ["Hybrid quantum-classical model", "JPEG, PNG and DICOM uploads", "Confidence scores per prediction", "Prediction history and analytics", "PDF and CSV export", "Authenticated, privacy-focused design"],
    stack: [
      { layer: "ML", tech: "PyTorch, TorchVision, PennyLane" },
      { layer: "Backend", tech: "Flask, Gunicorn" },
      { layer: "Data", tech: "MySQL" },
      { layer: "Frontend", tech: "HTML, CSS, JavaScript" },
    ],
    results: [
      { value: "Hybrid", label: "quantum-classical model" },
      { value: "3", label: "image formats incl. DICOM" },
      { value: "PDF/CSV", label: "report export" },
    ],
  },
  {
    slug: "genai-content-platform",
    title: "GenAI Content Platform",
    repo: "genai-content-platform",
    year: 2026,
    categories: ["AI", "Web"],
    blurb: "A complete platform for creating AI-generated content, built on AWS Bedrock.",
    tags: ["TypeScript", "AWS Bedrock", "GenAI"],
    accent: "#f59e0b",
    overview: "An end-to-end content workflow: AI-assisted scripting, translation, subtitles, asset creation and publishing to a CMS, all in one place, using AWS managed services and Bedrock free-tier models.",
    problem: "Content teams juggle separate tools for drafting, localisation, transcription, images and publishing, and paid AI APIs make it expensive to combine them.",
    approach: [
      "Split the system into a Spring Boot core service (auth, roles, CMS, audit) and a FastAPI AI service, connected through SQS.",
      "Used the Bedrock Converse API with multi-agent orchestration and streaming responses for drafting.",
      "Added brand-voice retrieval (RAG) with pgvector on Aurora PostgreSQL.",
      "Integrated Amazon Translate, Transcribe and Titan Image Generator for localisation, subtitles and assets.",
      "Put it behind CloudFront and a WAF-protected load balancer, with Cognito sign-in and four roles.",
    ],
    features: ["Brief-to-publish content workflow", "Multi-agent AI with streaming", "Brand voice RAG", "Translation and transcription", "AI image generation", "CMS publishing through queued jobs"],
    stack: [
      { layer: "Frontend", tech: "React 18, Vite, TypeScript, Tailwind" },
      { layer: "Core", tech: "Spring Boot 3.2, Java 21" },
      { layer: "AI", tech: "FastAPI, Python 3.12, AWS Bedrock" },
      { layer: "Data", tech: "Aurora PostgreSQL (pgvector), DocumentDB, Redis" },
      { layer: "Infra", tech: "AWS CDK, Helm, Docker, Cognito" },
    ],
    results: [
      { value: "6", label: "AWS AI services combined" },
      { value: "4", label: "access-control roles" },
      { value: "0", label: "paid third-party AI APIs" },
    ],
  },
  {
    slug: "orbit-chat",
    title: "Orbit Chat",
    repo: "Watsapp-clone",
    year: 2026,
    categories: ["Web"],
    blurb: "A full-stack real-time chat app with OTP login, WebRTC calls, media sharing and an AI assistant.",
    tags: ["React", "Node.js", "Socket.IO", "WebRTC"],
    accent: "#10b981",
    image: "/work/orbit-chat.png",
    imageAlt: "Orbit's phone-number sign-in screen",
    live: "https://watsapp-clone-omega.vercel.app/",
    overview: "Orbit is a full-stack messaging platform inspired by modern chat apps, with real-time messages, media sharing, voice notes and peer-to-peer audio and video calls.",
    problem: "A chat app has to feel instant: messages, delivery receipts and calls all need to update live across devices, with sign-in that's simple but secure.",
    approach: [
      "Phone-number sign-in with one-time codes sent through Twilio.",
      "Socket.IO for instant message delivery and live Sent, Delivered and Read receipts.",
      "WebRTC for peer-to-peer audio and video calls, with Socket.IO handling the signalling.",
      "MongoDB Atlas for users, contacts and messages; media uploads up to 25 MB.",
      "A built-in AI assistant powered by Groq's Llama 3.",
    ],
    features: ["OTP phone authentication", "Real-time messaging and read receipts", "Audio and video calls", "Images, video, audio and documents", "Voice notes and emoji picker", "Edit and delete messages", "AI chatbot"],
    stack: [
      { layer: "Frontend", tech: "React 19, TypeScript, Vite, Tailwind CSS 4" },
      { layer: "Backend", tech: "Node.js, Express" },
      { layer: "Realtime", tech: "Socket.IO, WebRTC" },
      { layer: "Data", tech: "MongoDB Atlas" },
      { layer: "Services", tech: "Twilio, Groq Llama 3" },
    ],
    results: [
      { value: "Live", label: "deployed on Vercel" },
      { value: "P2P", label: "audio & video calls" },
      { value: "25 MB", label: "media attachments" },
    ],
  },
  {
    slug: "safetyvision-ai",
    title: "SafetyVision AI",
    repo: "SafetyVision-AI",
    year: 2025,
    categories: ["AI"],
    blurb: "A YOLOv8 detector for space-station safety equipment (77.64% mAP), with a desktop app and Falcon AI integration.",
    tags: ["Python", "YOLOv8", "Computer Vision"],
    accent: "#ef4444",
    image: "/work/safetyvision-ai.png",
    imageAlt: "SafetyVision training curves: losses falling and precision, recall and mAP rising over 50 epochs",
    context: "Duality AI Hackathon 2025 submission",
    overview: "A high-performance object detector that finds safety equipment, such as fire extinguishers, nitrogen tanks and emergency phones, in space-station scenes. It was trained on Duality AI's Falcon synthetic data.",
    problem: "In a space station, crews must find safety equipment instantly, and gathering real training images of those environments isn't possible.",
    approach: [
      "Trained YOLOv8 on Falcon synthetic imagery covering seven classes of safety equipment.",
      "Tuned the training over 50 epochs, tracking loss, precision, recall and mAP on a validation set.",
      "Built a desktop GUI showing bounding boxes, confidence scores and detection statistics, with export.",
      "Wrote a five-phase plan for continuous improvement: data generation, scheduled retraining, monitoring and edge deployment.",
    ],
    features: ["7 safety-equipment classes", "Desktop app for real-time detection", "Batch prediction script", "Handles RGBA, greyscale and CMYK images", "Continuous-improvement roadmap"],
    stack: [
      { layer: "Model", tech: "YOLOv8 (Ultralytics), PyTorch" },
      { layer: "Data", tech: "Duality AI Falcon synthetic dataset" },
      { layer: "App", tech: "Python desktop GUI" },
    ],
    results: [
      { value: "77.64%", label: "mAP@0.5" },
      { value: "88.97%", label: "precision" },
      { value: "~45 ms", label: "per image on GPU" },
    ],
  },
  {
    slug: "kindlejoy-ai",
    title: "KindleJoy AI",
    repo: "KindleJoy_AI",
    year: 2026,
    categories: ["AI", "Mobile"],
    blurb: "An AI companion app for children with autism. It covers learning, emotion regulation, picture-based communication (AAC), daily routines and updates for caregivers.",
    tags: ["Flutter", "Dart", "AI"],
    accent: "#ec4899",
    overview: "KindleJoy is a sensory-friendly companion app for children with Autism Spectrum Disorder and their caregivers. It brings AI learning activities, emotion support, AAC communication and caregiver insights into one calm experience.",
    problem: "Children with autism benefit from structured, adaptive practice in communication and routines, while caregivers need a clear view of progress, all without overwhelming the child.",
    approach: [
      "Used Groq models to generate varied learning steps: tap, draw, count and match.",
      "Built an AAC board that expands picture selections into friendly sentences and reads them aloud.",
      "Added emotion check-ins with breathing guidance and calming activities.",
      "Gave caregivers a dashboard with progress metrics and weekly AI summaries.",
      "Kept data local by default, with optional n8n webhooks for cloud automation.",
    ],
    features: ["Learn: AI-generated activities", "Talk: AAC board with text-to-speech", "Feel: emotion regulation", "Routine: visual daily schedule", "Caregiver insights and summaries", "Local-first data"],
    stack: [
      { layer: "App", tech: "Flutter 3, Dart" },
      { layer: "AI", tech: "Groq models" },
      { layer: "Automation", tech: "n8n webhooks (optional)" },
      { layer: "Voice", tech: "Text-to-speech" },
    ],
    results: [
      { value: "6", label: "app sections" },
      { value: "AAC", label: "with AI sentence expansion" },
      { value: "Local", label: "data by default" },
    ],
  },
  {
    slug: "prime-agent",
    title: "PRIME Agent",
    repo: "prime-agent-capstone",
    year: 2025,
    categories: ["AI"],
    blurb: "A research assistant that turns PDFs and URLs into notes, quizzes, credibility scores and knowledge graphs.",
    tags: ["LangGraph", "Gemini", "Streamlit"],
    accent: "#3b82f6",
    context: "Kaggle Agents Intensive capstone project",
    overview: "PRIME (Personal Researcher & Micro-Scientist Agent) is a multi-agent research and learning copilot. It turns web pages and PDFs into study guides, credibility scores, quizzes, flashcards and knowledge graphs.",
    problem: "Researching a topic means reading many sources, judging which to trust, and then turning them into something you can actually learn from.",
    approach: [
      "Orchestrated six specialist agents with a stateful LangGraph workflow: research, summarisation, credibility, learning, knowledge graph and progress.",
      "Ingested web search results and PDFs into a ChromaDB vector store for retrieval-augmented answers.",
      "Scored sources for bias and reliability.",
      "Generated quizzes and flashcards from the research, and mapped entity relationships into a knowledge graph.",
      "Delivered everything in a Streamlit app, with downloadable PDF reports.",
    ],
    features: ["Autonomous web and PDF research", "Study-guide summaries", "Source credibility scoring", "Quizzes and flashcards", "Knowledge-graph visualisation", "PDF research reports"],
    stack: [
      { layer: "Agents", tech: "LangGraph, LangChain" },
      { layer: "LLM", tech: "Google Gemini 1.5 Flash" },
      { layer: "Storage", tech: "ChromaDB, SQLite" },
      { layer: "UI & tools", tech: "Streamlit, ReportLab, NetworkX, DuckDuckGo" },
    ],
    results: [
      { value: "6", label: "specialist agents" },
      { value: "RAG", label: "over web & PDFs" },
      { value: "PDF", label: "research reports" },
    ],
  },
  {
    slug: "vernacure",
    title: "VernaCure",
    repo: "vernacure",
    year: 2026,
    categories: ["AI", "Mobile"],
    blurb: "A multilingual insurance-tech platform that uses AI and blockchain. Built for the AI IGNITE 2026 hackathon.",
    tags: ["Flutter", "AI", "Blockchain"],
    accent: "#a3e635",
    context: "AI IGNITE 2026 hackathon · multilingual InsurTech problem statement",
    overview: "VernaCure makes insurance understandable for people who don't speak English. It combines a multilingual voice agent, AI policy comparison and a policy chatbot with blockchain-secured purchases.",
    problem: "How might we make insurance accessible to non-English speakers, while ensuring transparency and trust through blockchain?",
    approach: [
      "Built a cross-platform Flutter app with Riverpod and Material Design 3, with speech-to-text and text-to-speech.",
      "Routed voice processing, the RAG chatbot and policy comparison through n8n workflows calling Groq's Llama 3.1 70B.",
      "Supported five Indian languages: Tamil, Hindi, Telugu, Kannada and Malayalam.",
      "Wrote a Solidity smart contract on the Avalanche Fuji testnet that mints policy NFTs and takes premiums in AVAX via MetaMask.",
    ],
    features: ["Multilingual voice agent", "AI policy comparison with explanations", "RAG chatbot for policy questions", "On-chain policy purchases", "Transparent on-chain premiums"],
    stack: [
      { layer: "App", tech: "Flutter 3.29, Riverpod" },
      { layer: "AI", tech: "Groq · Llama 3.1 70B via n8n" },
      { layer: "Blockchain", tech: "Avalanche Fuji, Solidity, MetaMask" },
      { layer: "Voice", tech: "Speech-to-text, flutter_tts" },
    ],
    results: [
      { value: "5", label: "Indian languages" },
      { value: "7", label: "app screens" },
      { value: "On-chain", label: "policy NFTs" },
    ],
  },
];

export const categories: Category[] = ["AI", "Web", "Mobile"];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

/** Real screenshot if there is one, otherwise the generated cover for the case study. */
export function projectImage(p: Project) {
  return p.image ?? `/work/${p.slug}/opengraph-image`;
}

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
