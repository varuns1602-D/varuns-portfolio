export const METADATA = {
  author: "Varun S",
  title: "Portfolio | Varun S",
  description:
    "Varun S is a Software Developer and AI/ML Enthusiast based in Bengaluru, India.",
  siteUrl: "",
  twitterHandle: "",
  keywords: [
    "Varun S",
    "Software Developer",
    "AI/ML Enthusiast",
    "Bengaluru",
    "Portfolio",
    "Devfolio",
    "Folio",
  ].join(", "),
  image: "",
  language: "English",
  themeColor: "#000000",
};

export const RESUME = {
  path: "/resume/Varun-S-Resume.pdf",
  fileName: "Varun-S-Resume.pdf",
};

export const MENULINKS = [
  {
    name: "Home",
    ref: "home",
  },
  {
    name: "Skills",
    ref: "skills",
  },
  {
    name: "Projects",
    ref: "projects",
  },
  {
    name: "Research",
    ref: "research",
  },
  {
    name: "Achievements",
    ref: "achievements",
  },
  {
    name: "Leadership",
    ref: "leadership",
  },
  {
    name: "Education",
    ref: "education",
  },
  {
    name: "Contact",
    ref: "contact",
  },
];

export const TYPED_STRINGS = [
  "Software Developer | AI/ML Enthusiast",
  "Based in Bengaluru, India",
];

export const SOCIAL_LINKS = [
  {
    name: "mail",
    url: "mailto:varuns1602@gmail.com",
  },
  {
    name: "linkedin",
    url: "https://linkedin.com/in/varun-s-180a5934b",
  },
  {
    name: "github",
    url: "https://github.com/varuns1602-D",
  },
];

export const SKILLS = [
  {
    category: "Programming Languages",
    items: [
      { name: "Java", iconKey: "java" },
      { name: "Python", iconKey: "python" },
      { name: "C", iconKey: "c" },
      { name: "C++", iconKey: "cpp" },
      { name: "JavaScript", svg: "/skills/javascript.svg" },
      { name: "SQL", iconKey: "sql" },
      { name: "Bash/Shell Scripting", iconKey: "terminal" },
    ],
  },
  {
    category: "Web Development and Frameworks",
    items: [
      { name: "React.js", svg: "/skills/react.svg" },
      { name: "Node.js", svg: "/skills/nodejs.svg" },
      { name: "Express.js", iconKey: "express" },
      { name: "Flask", iconKey: "flask" },
      { name: "Streamlit", iconKey: "streamlit" },
      { name: "RESTful APIs", iconKey: "api" },
      { name: "HTML5", svg: "/skills/html.svg" },
      { name: "CSS3", svg: "/skills/css.svg" },
    ],
  },
  {
    category: "Artificial Intelligence and Machine Learning",
    items: [
      { name: "TensorFlow", iconKey: "tensorflow" },
      { name: "Keras", iconKey: "keras" },
      { name: "EfficientNet", iconKey: "neural" },
      { name: "LSTM", iconKey: "neural" },
      { name: "XGBoost", iconKey: "ml" },
      { name: "Scikit-learn", iconKey: "ml" },
      { name: "NLP", iconKey: "nlp" },
    ],
  },
  {
    category: "Computer Vision",
    items: [
      { name: "OpenCV", iconKey: "opencv" },
      { name: "MediaPipe", iconKey: "vision" },
      { name: "Grad-CAM", iconKey: "vision" },
    ],
  },
  {
    category: "Databases and Cloud",
    items: [
      { name: "MySQL", svg: "/skills/mysql.svg" },
      { name: "MongoDB", svg: "/skills/mongodb.svg" },
      { name: "Firebase", svg: "/skills/firebase.svg" },
      { name: "AWS EC2", iconKey: "aws" },
      { name: "AWS S3", iconKey: "aws" },
      { name: "Relational Database Design", iconKey: "sql" },
    ],
  },
  {
    category: "Developer Tools and Methodologies",
    items: [
      { name: "Git", svg: "/skills/git.svg" },
      { name: "GitHub", iconKey: "github" },
      { name: "Linux", iconKey: "linux" },
      { name: "Jira", iconKey: "jira" },
      { name: "Postman", iconKey: "postman" },
      { name: "VS Code", iconKey: "vscode" },
      { name: "Agile", iconKey: "workflow" },
      { name: "SDLC", iconKey: "workflow" },
      { name: "CI/CD Fundamentals", iconKey: "cicd" },
    ],
  },
];

export const PROJECTS = [
  {
    name: "Skin Cancer Detection Using Deep Learning Algorithms",
    imageKey: "skin-cancer",
    description:
      "Multimodal deep learning pipeline fusing EfficientNetV2-S with 14 clinical metadata features across 8 classes, using 5-stage CV preprocessing, 8x TTA, and Grad-CAM via a Flask REST API.",
    gradient: ["#3B0764", "#7000FF"],
    githubUrl: "https://github.com/varuns1602-D/skin-cancer-screening",
    liveUrl: null,
    researchUrl: "#research",
    metrics: ["87.3% Accuracy", "0.932 ROC-AUC", "0.847 Macro F1"],
    tech: [
      "Python",
      "TensorFlow",
      "EfficientNetV2",
      "Flask",
      "OpenCV",
      "Grad-CAM",
    ],
  },
  {
    name: "LifeLane AI – Emergency Response Platform",
    imageKey: "lifelane-ai",
    description:
      "Real-time emergency dispatch platform featuring one-tap SOS alerts, live responder GPS geolocation, automated incident triage, and NLP-driven crisis severity assessment.",
    gradient: ["#7F1D1D", "#DC2626"],
    githubUrl: "https://github.com/varuns1602-D/Lifelane-AI",
    liveUrl: null,
    metrics: [],
    tech: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "AWS",
      "Python",
      "NLP",
      "REST APIs",
    ],
  },
  {
    name: "NSE Stock Direction Prediction Engine",
    imageKey: "nse-stock",
    description:
      "Hybrid forecasting engine combining a GA-optimised XGBoost classifier with a 60-day temporal LSTM, reducing 84 technical indicators to 43 features across 100+ NSE tickers in Streamlit.",
    gradient: ["#064E3B", "#059669"],
    githubUrl: "https://github.com/varuns1602-D/Stock-prediction-using-LSTM",
    liveUrl: null,
    metrics: [],
    tech: [
      "Python",
      "Streamlit",
      "TensorFlow",
      "Keras",
      "XGBoost",
      "Genetic Algorithms",
      "LSTM",
    ],
  },
  {
    name: "Eye-Controlled Assistive Communication System",
    imageKey: "eye-assistive",
    description:
      "Hands-free assistive communication system for severe motor or speech impairments using Eye Aspect Ratio blink detection across 468 facial landmarks and offline text-to-speech.",
    gradient: ["#1E1B4B", "#4F46E5"],
    githubUrl:
      "https://github.com/varuns1602-D/eye-controlled-communication-system",
    liveUrl: null,
    metrics: ["Sub-50 ms Latency", "30+ FPS Inference"],
    tech: ["Python", "OpenCV", "MediaPipe Face Mesh", "Pyttsx3"],
  },
  {
    name: "Library Management System",
    imageKey: "library-management",
    description:
      "CLI-based library management application in Python supporting student registration, book borrowing, returns, and fine tracking alongside librarian inventory management backed by CSV storage.",
    gradient: ["#312E81", "#4338CA"],
    githubUrl: "https://github.com/varuns1602-D/Library-Management-System",
    liveUrl: null,
    metrics: [],
    tech: ["Python", "CSV", "pwinput"],
  },
  {
    name: "Online Voting System",
    imageKey: "online-voting",
    description:
      "Biometric voting system in Python using OpenCV Haar Cascade face detection, scikit-learn KNN facial recognition against EPIC IDs, and CSV ballot storage with voice prompts.",
    gradient: ["#134E4A", "#0F766E"],
    githubUrl: "https://github.com/varuns1602-D/Online_voting_system",
    liveUrl: null,
    metrics: [],
    tech: [
      "Python",
      "OpenCV",
      "Haar Cascade",
      "Scikit-learn",
      "KNN",
      "NumPy",
    ],
  },
  {
    name: "Driver Drowsiness Detection System",
    imageKey: "driver-drowsiness",
    description:
      "Real-time driver monitoring system combining MediaPipe Face Mesh Eye and Mouth Aspect Ratio analysis for drowsiness and yawning detection with YOLOv8 mobile phone distraction alerts.",
    gradient: ["#581C87", "#9333EA"],
    githubUrl:
      "https://github.com/varuns1602-D/Driver-Drowsiness-Detection-System",
    liveUrl: null,
    metrics: [],
    tech: ["Python", "OpenCV", "MediaPipe Face Mesh", "YOLOv8", "NumPy"],
  },
];

export const RESEARCH_PUBLICATIONS = [
  {
    id: "ieee-icicke-2026",
    featured: true,
    type: "IEEE Conference Publication",
    title: "Skin Cancer Detection Using Deep Learning Algorithms",
    publisher: "IEEE",
    role: "Co-author and Paper Presenter",
    authors: "H. K. L, V. S, P. K. R, S. S and R. Nihal",
    venue:
      "2026 2nd International Conference on Intelligent Computing and Knowledge Extraction (ICICKE)",
    location: "Bengaluru, India",
    year: "2026",
    pages: "1–7",
    doi: "10.1109/ICICKE70053.2026.11795811",
    ieeeXploreUrl: "https://ieeexplore.ieee.org/document/11795811",
    doiUrl: "https://doi.org/10.1109/ICICKE70053.2026.11795811",
    pdfUrl: null,
    keywords: [
      "Skin Cancer Detection",
      "Deep Learning",
      "Dermoscopy",
      "EfficientNetV2",
      "Domain Shift",
    ],
    citation:
      'H. K. L, V. S, P. K. R, S. S and R. Nihal, "Skin Cancer Detection Using Deep Learning Algorithms," 2026 2nd International Conference on Intelligent Computing and Knowledge Extraction (ICICKE), Bengaluru, India, 2026, pp. 1–7, doi: 10.1109/ICICKE70053.2026.11795811.',
    certificate: "/research/icicke-certificate.pdf",
    photos: ["/research/conference-photo.jpg"],
  },
  {
    id: "vesper-2025",
    featured: false,
    type: "Journal Publication",
    title:
      "Architecting Next-Gen Virtual Personal Assistant: Multimodal Fusion Approach",
    role: "First Author",
    venue: "Vesper Journal",
    volume: "9",
    issue: "12",
    issn: "2704-7598",
    date: "December 2025",
    keywords: [],
    certificate: "/research/vesper-certificate.pdf",
    photos: [],
  },
];

export const ACHIEVEMENTS = [
  {
    id: "anveshana-2026",
    title: "Anveshana Project Exhibition",
    recognition: "First Place Winner",
    organisation: "R&D Cell, Sri Krishna Institute of Technology",
    date: "October 2026",
    description:
      "Secured first place among 50+ CSE innovations during the Anveshana Project Exhibition for the academic year 2026–27.",
    accent: "gold",
    icon: "trophy",
    certificate: "/achievements/anveshana-certificate.pdf",
    photos: ["/achievements/anveshana-photo.jpg"],
  },
  {
    id: "build-for-bengaluru-2026",
    title: "Build for Bengaluru 2026",
    recognition: "Top 5 Finalist",
    organisation: null,
    date: "March 2026",
    description:
      "Ranked among the top five finalists out of 120 competing teams in a 24-hour rapid product development hackathon.",
    accent: "indigo",
    icon: "medal",
    certificate: "/achievements/build-for-bengaluru-certificate.pdf",
    photos: ["/achievements/hackathon-photo.jpg"],
  },
];

export const LEADERSHIP_VOLUNTEERING = [
  {
    id: "under25-summit-2026",
    role: "Core Team Student Leader",
    organisation: "Under25 Summit",
    event: null,
    location: "SKIT, Bengaluru",
    date: "25 March 2026",
    milestone: "500+ participants",
    recognition: null,
    description:
      "Led sales, online and offline marketing campaigns, event execution, brand coordination, and speaker management.",
    icon: "users",
    certificate: "/leadership/under25-crew.jpeg",
    photos: [],
  },
  {
    id: "icdscnc-2026",
    role: "Conference Volunteer",
    organisation: "Sri Krishna Institute of Technology",
    event:
      "2nd International Conference on Distributed Systems, Computer Networks and Cybersecurity (ICDSCNC 2026)",
    location: null,
    date: "28–29 August 2026",
    milestone: null,
    recognition: "Certificate of Appreciation",
    description: null,
    icon: "award",
    certificate: "/leadership/ieee-skit.pdf",
    photos: [],
  },
];

export const EDUCATION = {
  institution: "Sri Krishna Institute of Technology (SKIT)",
  university: "Visvesvaraya Technological University (VTU)",
  degree: "Bachelor of Engineering",
  branch: "Computer Science and Engineering",
  duration: "October 2023 – June 2027 (Expected)",
  location: "Bengaluru, Karnataka, India",
  coursework: [
    "Data Structures and Algorithms",
    "Database Management Systems",
    "Object-Oriented Programming",
    "Operating Systems",
    "Computer Networks",
    "Software Engineering",
  ],
};

export const GTAG = "";
