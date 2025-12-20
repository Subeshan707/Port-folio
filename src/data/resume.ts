
export const RESUME_DATA = {
  profile: {
    name: "Subeshan Cobalakirouchenin",
    role: "AI Engineer & Full-Stack Developer",
    email: "subeshan2005@gmail.com",
    phone: "+91 9486878438",
    location: "Puducherry, India",
    linkedin: "linkedin.com/in/subeshan", // Inferred pattern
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
      technologies: ["Python", "PyTorch", "YOLOv8", "OpenCV", "CUDA", "Tkinter", "NumPy"]
    },
    {
      title: "Quantum-Inspired Lung Cancer Detection System",
      event: "Medical AI Application",
      period: "Sep 2025",
      description: "Architected hybrid quantum-classical neural network combining PennyLane quantum circuits with ResNet-18 for medical image analysis with superior diagnostic accuracy. Built Flask web application with MySQL, implementing secure authentication, HIPAA-compliant data handling, RESTful API, and prediction history tracking. Optimized inference pipeline with GPU acceleration reducing diagnosis time to 2-5 seconds per scan.",
      technologies: ["Python", "PyTorch", "PennyLane", "Flask", "MySQL", "SQLAlchemy", "REST API", "NumPy"]
    },
    {
      title: "Campus Event Management Platform",
      event: "Full-Stack Web Application",
      period: "Aug 2025",
      description: "Developed scalable event management system serving 3000+ students with multi-tenant architecture (Student, Organizer, Admin portals) and role-based access control. Implemented Firebase authentication with Google OAuth 2.0, QR code attendance tracking, real-time monitoring, and automated email notifications. Created analytics dashboard with Chart.js and optimized PostgreSQL schema for 50+ concurrent users.",
      technologies: ["Flask", "PostgreSQL", "SQLAlchemy", "Firebase", "Bootstrap 5", "JavaScript", "Chart.js", "REST API"]
    },
    {
      title: "Digital Bus Pass Authentication System",
      event: "Web Application with OCR",
      period: "Jul 2025",
      description: "Engineered dual-portal web app for transportation management with Flask-Login authentication and secure session handling. Integrated PyTesseract OCR for automated fee receipt text extraction, reducing manual entry by 90%, and QR code system for contactless verification. Built admin dashboard with statistics visualization, approval workflow, and reporting features.",
      technologies: ["Flask", "SQLAlchemy", "PyTesseract", "QR Code", "PostgreSQL", "HTML/CSS"]
    },
    {
      title: "Wallet - Secure Family Document Manager",
      event: "Flutter Mobile Application",
      period: "Jun 2025",
      description: "Developed cross-platform Flutter app for encrypted storage of family documents with AES-256 encryption and cloud synchronization. Integrated Firebase Authentication with Firestore security rules for secure multi-device access and backup. Built Material Design UI with PDF preview, metadata tagging, Hero animations, and Provider-based state management.",
      technologies: ["Flutter", "Dart", "Firebase", "AES-256", "Provider", "Material Design", "PDF Rendering"]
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
      link: "https://leetcode.com/" // Placeholder based on text, text said "Profile Link" but didn't provide url in that snippet
    },
    {
      title: "SkillRack",
      result: "Competitive programming practice and skill development.",
      link: "https://www.skillrack.com/" // Placeholder
    }
  ],
  languages: [
      { language: "English", level: "Fluent"},
      { language: "Tamil", level: "Native"}
  ],
  interests: ["Open Source Contribution", "Competitive Programming", "AI Research", "Hackathons"]
};
