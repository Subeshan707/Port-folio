
export const RESUME_DATA = {
  profile: {
    name: "Subeshan Cobalakirouchenin",
    role: "AI Engineer & Full-Stack Developer",
    email: "subeshan2005@gmail.com",
    phone: "+91 9486878438",
    location: "Puducherry, India",
    linkedin: "linkedin.com/in/subeshan",
    github: "github.com/Subeshan007",
    summary: "Results-driven B.Tech Information Technology student (Pre-Final Year) specializing in Machine Learning, Artificial Intelligence, Computer Vision, and Full-Stack Web Development. Achieved 77.64% mAP in AI hackathon (12-22% above baseline) demonstrating expertise in Deep Learning and Object Detection. Proficient in Python, Java, JavaScript, PyTorch, TensorFlow, YOLOv8, Flask, Node.js, REST APIs, PostgreSQL, MySQL, Firebase, and Git. Hands-on experience building production-grade systems: quantum-inspired medical imaging, campus platforms serving 3000+ users, mobile apps with AES-256 encryption, and OCR-based automation reducing workload by 90%. Strong foundation in Data Structures, Algorithms, Database Design, API Development, and Agile methodologies. Seeking Software Engineering or Machine Learning Engineering internship to contribute to scalable AI/ML systems and enterprise applications."
  },
  education: [
    {
      school: "Sri Manakula Vinayagar Engineering College",
      degree: "B.Tech in Information Technology",
      period: "Aug 2023 – May 2027",
      details: [
        "CGPA: 7.7/10 (Pre-Final Year)",
        "Location: Puducherry, India",
        "Relevant Coursework: Data Structures & Algorithms, Database Management Systems, Operating Systems, Computer Networks, Software Engineering, Object-Oriented Programming, Web Technologies"
      ]
    },
    {
      school: "Amrita Vidyalayam",
      degree: "HSC (12th Grade) – CBSE",
      period: "2022 – 2023",
      details: ["Percentage: 73%"]
    },
    {
      school: "Amrita Vidyalayam",
      degree: "SSLC (10th Grade) – CBSE",
      period: "2020 – 2021",
      details: ["Percentage: 75%"]
    }
  ],
  projects: [
    {
      title: "SafetyVision AI - Space Station Safety Equipment Detection",
      event: "DualityAI Hackathon 2025",
      period: "Oct 2025",
      description: "Engineered YOLOv8 object detection system achieving 77.64% mAP@0.5 and 88.97% precision for 7 safety equipment classes, surpassing baseline by 12-22%. Developed production-ready desktop app with real-time inference (45ms/image) using PyTorch, CUDA acceleration, and comprehensive data augmentation pipeline (Mosaic, Mixup, HSV).",
      technologies: ["Python", "PyTorch", "YOLOv8", "OpenCV", "CUDA", "Tkinter", "NumPy"],
      metrics: [
        { label: "mAP@0.5", value: "77.64%" },
        { label: "Precision", value: "88.97%" },
        { label: "Inference", value: "45ms" }
      ],
      link: "https://github.com/Subeshan007"
    },
    {
      title: "Quantum-Inspired Lung Cancer Detection System",
      event: "Medical AI Application",
      period: "Sep 2025",
      description: "Architected hybrid quantum-classical neural network combining PennyLane quantum circuits with ResNet-18 for medical image analysis with superior diagnostic accuracy. Built Flask web application with MySQL, implementing secure authentication, HIPAA-compliant data handling, RESTful API, and prediction history tracking. Optimized inference pipeline with GPU acceleration reducing diagnosis time to 2-5 seconds per scan.",
      technologies: ["Python", "PyTorch", "PennyLane", "Flask", "MySQL", "SQLAlchemy", "REST API", "NumPy"],
      metrics: [
        { label: "Diagnosis Time", value: "2-5s" },
        { label: "Architecture", value: "Hybrid Quantum" }
      ],
      link: "https://github.com/Subeshan007"
    },
    {
      title: "Campus Event Management Platform",
      event: "Full-Stack Web Application",
      period: "Aug 2025",
      description: "Developed scalable event management system serving 3000+ students with multi-tenant architecture (Student, Organizer, Admin portals) and role-based access control. Implemented Firebase authentication with Google OAuth 2.0, QR code attendance tracking, real-time monitoring, and automated email notifications. Created analytics dashboard with Chart.js and optimized PostgreSQL schema for 50+ concurrent users.",
      technologies: ["Flask", "PostgreSQL", "SQLAlchemy", "Firebase", "Bootstrap 5", "JavaScript", "Chart.js", "REST API"],
      metrics: [
        { label: "Users Served", value: "3000+" },
        { label: "Concurrent Users", value: "50+" }
      ],
      link: "https://github.com/Subeshan007"
    },
    {
      title: "Digital Bus Pass Authentication System",
      event: "Web Application with OCR",
      period: "Jul 2025",
      description: "Engineered dual-portal web app for transportation management with Flask-Login authentication and secure session handling. Integrated PyTesseract OCR for automated fee receipt text extraction, reducing manual entry by 90%, and QR code system for contactless verification. Built admin dashboard with statistics visualization, approval workflow, and reporting features.",
      technologies: ["Flask", "SQLAlchemy", "PyTesseract", "QR Code", "PostgreSQL", "HTML/CSS"],
      metrics: [
        { label: "Manual Entry Reduction", value: "90%" },
        { label: "Verification", value: "Contactless" }
      ],
      link: "https://github.com/Subeshan007"
    },
    {
      title: "Wallet - Secure Family Document Manager",
      event: "Flutter Mobile Application",
      period: "Jun 2025",
      description: "Developed cross-platform Flutter app for encrypted storage of family documents with AES-256 encryption and cloud synchronization. Integrated Firebase Authentication with Firestore security rules for secure multi-device access and backup. Built Material Design UI with PDF preview, metadata tagging, Hero animations, and Provider-based state management.",
      technologies: ["Flutter", "Dart", "Firebase", "AES-256", "Provider", "Material Design", "PDF Rendering"],
      metrics: [
        { label: "Encryption", value: "AES-256" },
        { label: "Sync", value: "Real-time" }
      ],
      link: "https://github.com/Subeshan007"
    }
  ],
  skills: {
    programming: ["Python", "JavaScript", "Java", "Dart", "C", "PHP", "SQL", "HTML5", "CSS3"],
    ai_ml: ["PyTorch", "TensorFlow", "YOLOv8", "PennyLane", "OpenCV", "Computer Vision", "Deep Learning", "Neural Networks", "Quantum Machine Learning", "Object Detection", "Image Processing", "NumPy", "Pandas"],
    web_mobile: ["Flask", "Node.js", "Flutter", "REST APIs", "Firebase", "Bootstrap", "Chart.js", "Material Design", "Responsive Design", "AJAX", "Cross-platform Development"],
    databases: ["PostgreSQL", "MySQL", "SQLite", "SQLAlchemy ORM", "Database Design", "Query Optimization"],
    tools: ["Git", "GitHub", "Docker", "Linux", "Gunicorn", "OCR (PyTesseract)", "QR Codes", "CUDA", "GPU Computing", "VS Code", "Jupyter Notebook", "AES Encryption"],
    specialized: ["Quantum Computing", "Cryptography", "Data Encryption", "Authentication Systems", "Cloud Security", "Real-time Systems", "API Development", "System Design", "Agile Methodologies", "Mobile App Development"]
  },
  achievements: [
    {
      title: "Duality AI Hackathon 2025",
      result: "Achieved 77.64% mAP in Space Station Safety Equipment Detection challenge (12-22% above baseline), demonstrating advanced Computer Vision and Deep Learning expertise."
    },
    {
      title: "Unisys UIP 16 Pre-finalist",
      result: "Selected as pre-finalist among hundreds of participants in Unisys University Innovation Program for innovative technology solution."
    },
    {
      title: "Xyntra Hackathon Finalist",
      result: "Advanced to finals showcasing full-stack development and problem-solving capabilities."
    },
    {
      title: "LeetCode",
      result: "Active problem solver with focus on Data Structures and Algorithms.",
      link: "https://leetcode.com/"
    },
    {
      title: "SkillRack",
      result: "Competitive programming practice and skill development.",
      link: "https://www.skillrack.com/"
    }
  ],
  languages: [
    { language: "English", level: "Fluent" },
    { language: "Tamil", level: "Native" }
  ],
  certifications: {
    featured: [
      {
        title: "AI-ML Virtual Internship",
        issuer: "AICTE – EduSkills – Google",
        period: "July – Sep 2025",
        description: "Government-recognized internship focusing on applied machine learning, neural networks, and real-world AI deployment.",
        highlights: ["Google Supported", "Deep Learning", "Verified"],
        image: "/cert-aiml.svg",
        link: "#"
      },
      {
        title: "Web Development Internship",
        issuer: "Altruisty Innovation Pvt Ltd",
        period: "July – Aug 2025",
        description: "Contributed to frontend architecture and web systems, optimizing performance for client-facing applications.",
        highlights: ["Frontend Arch", "System Opt", "Full-Stack"],
        image: "/cert-webdev.svg",
        link: "#"
      },
      {
        title: "Unisys Innovation Program",
        issuer: "Unisys (Pre-Finalist)",
        period: "2025",
        description: "Selected as Pre-Finalist for innovative Quantum & ML project among thousands of entries.",
        highlights: ["Top Percentile", "Quantum ML", "Innovation"],
        image: "/cert-unisys.svg",
        link: "#"
      },
      {
        title: "Data Analytics & Cybersecurity",
        issuer: "TATA (Forage)",
        period: "2024",
        description: "Completed job simulations for GenAI powered Data Analytics and Cybersecurity Analyst roles.",
        highlights: ["GenAI", "Cybersecurity", "Enterprise Data"],
        image: "/cert-tata.svg",
        link: "#"
      },
      {
        title: "Generative AI Fundamentals",
        issuer: "Microsoft",
        period: "2024",
        description: "Certified in building and designing Machine Learning solutions and Generative AI foundations.",
        highlights: ["Generative AI", "ML Design", "Azure"],
        image: "/cert-microsoft.svg",
        link: "#"
      }
    ],
    learning: [
      {
        provider: "Cisco Networking Academy",
        courses: ["Ethical Hacker", "Introduction to Cybersecurity"]
      },
      {
        provider: "HP LIFE",
        courses: ["AI for Business Professionals"]
      },
      {
        provider: "Udemy & Online",
        courses: ["Python & Flask Practice", "Full Stack Web Development", "TensorFlow: Basic to Advanced"]
      }
    ],
    competitive: [
      "Solved 300+ challenges on SkillRack (Python, C, SQL)",
      "Active Participant in Unstop Coding Events",
      "Competitive Programming profiles on LeetCode & HackerRank"
    ]
  },
  interests: ["Open Source Contribution", "Competitive Programming", "AI Research", "Hackathons"]
};
