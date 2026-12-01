export interface NavItem {
  label: string;
  href: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  badge?: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface ExperienceItem {
  role: string;
  organization: string;
  logo?: string;
  location: string;
  period: string;
  bullets: string[];
}

export interface TrainingItem {
  title: string;
  organization: string;
  logo?: string;
  location?: string;
  program: string;
  period?: string;
  duration: string;
  issuedDate?: string;
  serialNo?: string;
  image?: string;
  fit?: "cover" | "contain";
  topics: string[];
}

export interface PublicationItem {
  id: string;
  title: string;
  venue: string;
  shortVenue: string;
  doi: string;
  doiUrl: string;
  tags: string[];
  coAuthors?: string;
  presentationDetails?: string;
  certificateNo?: string;
  image?: string;
}

export interface DatasetItem {
  title: string;
  summary: string;
  samples: string;
  featuresCount: string;
  format: string;
  timeSpan: string;
  sources: string[];
  applications: string[];
  zenodoUrl: string;
  zenodoDoi: string;
  kaggleUrl: string;
  kaggleDoi: string;
  features: { name: string; description: string }[];
  citation: string;
  paperDoi: string;
  paperDoiUrl: string;
}

export interface ProjectItem {
  title: string;
  bullets: string[];
  tech: string[];
  githubUrl: string;
}

export interface AchievementItem {
  title: string;
  event: string;
  award: string;
  year: string;
  institution?: string;
  image?: string;
  fit?: "cover" | "contain";
  regOrNote?: string;
}

export interface CertificationItem {
  title: string;
  subtitle?: string;
  issuer: string;
  category: "AI & Research" | "Software Engineering";
  date?: string;
  duration?: string;
  credentialId?: string;
  image: string;
}

export interface ActivityItem {
  role: string;
  organization: string;
  period?: string;
  location?: string;
  poster?: string;
  images?: { src: string; caption: string }[];
}

export interface TravelPlace {
  slug: string;
  name: string;
  location: string;
  region: "Sylhet" | "Hills & Trails" | "Beaches & Chattogram";
  cover: string;
  images: string[];
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Experience", href: "/experience" },
  { label: "Research", href: "/research" },
  { label: "Projects", href: "/projects" },
  { label: "Achievements", href: "/achievements" },
  { label: "Certifications", href: "/certifications" },
  { label: "Activities", href: "/activities" },
  { label: "Travelling", href: "/travelling" },
  { label: "Contact", href: "/contact" },
];

export const PROFILE = {
  fullName: "Al Shahriar Hossain",
  shortName: "Shahriar Hossain",
  headlinePrimary: "CS Undergraduate · Problem Solver · Research Enthusiast",
  headlineResearch: "NLP · LLM Safety · BanglaLLM",
  location: "Cumilla / Chattogram, Bangladesh",
  email: "shahriarhossain1837@gmail.com",
  mainImage: "/images/main-picture.jpg",
  links: {
    github: "https://github.com/ShahriarParib",
    linkedin: "https://www.linkedin.com/in/shahriar-hossain-48ba8824a/",
    codeforces: "https://codeforces.com/profile/NsTp__Eastern",
    leetcode: "https://leetcode.com/u/NsTp__Eastern/",
  },
  handles: {
    github: "ShahriarParib",
    codeforces: "NsTp__Eastern",
    leetcode: "NsTp__Eastern",
  },
  bioParagraphs: [
    "CSE undergraduate at CUET and AI/LLM Research Intern at TechOptions (BanglaLLM), focusing on NLP, LLM Safety, Explainable AI, and competitive programming. Outside academics, I enjoy sports, traveling, and creative writing.",
  ],
};

export const EDUCATION: EducationItem[] = [
  {
    degree: "B.Sc. in Computer Science & Engineering",
    institution: "Chittagong University of Engineering & Technology (CUET)",
    location: "Chattogram, Bangladesh",
    period: "Jan 2023 – Jan 2027",
    badge: "Undergraduate",
  },
  {
    degree: "Higher Secondary Certificate (HSC) — Science",
    institution: "Cumilla Victoria Govt. College",
    location: "Cumilla, Bangladesh",
    period: "Jun 2019 – Dec 2021",
    badge: "GPA: 5.00 · Board Scholarship",
  },
  {
    degree: "Secondary School Certificate (SSC)",
    institution: "Cumilla Zilla School",
    location: "Cumilla, Bangladesh",
    period: "2017 – 2019 (Schooling: 2014 – 2019)",
    badge: "GPA: 5.00 · Board Scholarship",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "AI, NLP & Research",
    items: [
      "Generative AI",
      "NLP",
      "LLMs",
      "LLM Safety",
      "LoRA",
      "Prompt Engineering",
      "Instruction Datasets",
      "Model Evaluation & Benchmarking",
      "Explainable AI (SHAP)",
      "LightGBM",
    ],
  },
  {
    category: "Programming Languages",
    items: ["C", "C++", "C#", "Java", "Python"],
  },
  {
    category: "Frontend",
    items: ["HTML", "CSS", "React", "React.js", "Next.js", "JavaFX"],
  },
  {
    category: "Backend & Databases",
    items: [
      "Spring Boot",
      "FastAPI",
      "ASP.NET Core",
      "REST APIs",
      "JWT",
      "MySQL",
      "SQL Server",
      "Firebase",
    ],
  },
  {
    category: "Developer Tools",
    items: ["GitHub", "IntelliJ IDEA", "Visual Studio Code"],
  },
];

export const LANGUAGES = [
  { name: "Bangla", level: "Native or Bilingual" },
  { name: "Hindi", level: "Native or Bilingual" },
  { name: "English", level: "Professional Working" },
];

export const WORK_EXPERIENCE: ExperienceItem[] = [
  {
    role: "AI / LLM Research Intern (BanglaLLM)",
    organization: "TechOptions",
    logo: "/images/techoptions-logo.jpg",
    location: "Remote · Dhaka, Bangladesh",
    period: "Jun 2026 – Present",
    bullets: [
      "Bilingual (Bangla–English) LLM research, instruction-tuning datasets, prompt engineering, fine-tuning, benchmarking, and NLP pipelines for the BanglaLLM Sovereign AI Platform.",
    ],
  },
];

export const TRAINING_AND_ATTACHMENT: TrainingItem[] = [
  {
    title: "3-Week Industrial Attachment",
    organization: "Brain Machine AI",
    logo: "/images/brain-machine-ai-logo.jpg",
    location: "Dhaka, Bangladesh",
    program: "AI, Machine Learning, Image Processing & Data Analytics",
    duration: "3 Weeks",
    image: "/images/brain-machine-attachment.jpg",
    fit: "cover",
    topics: [
      "Artificial Intelligence",
      "Machine Learning",
      "Image Processing",
      "Data Analytics",
      "Data Annotation",
    ],
  },
  {
    title: 'DS4 Full-Stack Web Development ("C#.NET")',
    organization: "IICT, CUET",
    location: "Chattogram, Bangladesh",
    program: "EDGE Project, BCC, ICT Division",
    period: "Apr – May 2026",
    duration: "80 Hours",
    issuedDate: "23 Jun 2026",
    serialNo: "EDGE-DSTS-119-11851-00002",
    image: "/images/edge-certificate.jpg",
    fit: "contain",
    topics: [
      "ASP.NET Core",
      "C#.NET",
      "React.js",
      "SQL Server",
      "REST APIs",
      "JWT Auth",
    ],
  },
];

export const PUBLICATIONS: PublicationItem[] = [
  {
    id: "IATMSI-2026",
    title:
      "Daily Hydropower Generation Forecasting Scheme Using Satellite Climate Data, SHAP, and LightGBM Technique",
    venue:
      "4th IEEE International Conference on Interdisciplinary Approaches in Technology and Management for Social Innovation (IATMSI-2026)",
    shortVenue: "2026 IEEE IATMSI",
    doi: "10.1109/IATMSI68868.2026.11466157",
    doiUrl: "https://doi.org/10.1109/IATMSI68868.2026.11466157",
    tags: ["LightGBM", "SHAP", "Satellite Climate Data"],
    coAuthors: "Al Shahriar Hossain, Mahfuzulhoq Chowdhury",
    presentationDetails: "ABV-IIITM Gwalior, India · 12–14 March 2026 · Paper ID: 1027",
    certificateNo: "IATMSI-2026/PPO/109",
    image: "/images/iatmsi-certificate.jpg",
  },
  {
    id: "ICSFT-2026",
    title:
      "An Explainable Machine Learning and Ensemble Stacking Approach Based Multiclass Intellectual Property (IP) Rights Violation Prediction Scheme",
    venue:
      "2026 IEEE International Conference on Sustainable and Futuristic Technologies (ICSFT)",
    shortVenue: "2026 IEEE ICSFT",
    doi: "10.1109/ICSFT67370.2026.11566142",
    doiUrl: "https://doi.org/10.1109/ICSFT67370.2026.11566142",
    tags: ["Explainable ML", "Ensemble Stacking", "Multiclass"],
    coAuthors:
      "Mahfuzulhoq Chowdhury, Payel Sen, Al Shahriar Hossain, Rehena Sultana, Md. Naimul Islam Asif, Sumaiya Zaman",
    presentationDetails: "MMCOE Pune, India · IEEE Pune Section · 24–25 April 2026",
    image: "/images/icsft-certificate.jpg",
  },
  {
    id: "ICCPCT-2026",
    title:
      "An Explainable Photovoltaic Power Output Prediction Model Using Light GBM, RFE, Geospatial Dataset, and SHAP",
    venue:
      "2026 9th International Conference on Circuit, Power Computing Technologies (ICCPCT)",
    shortVenue: "2026 9th ICCPCT",
    doi: "10.1109/ICCPCT70290.2026.11654848",
    doiUrl: "https://doi.org/10.1109/ICCPCT70290.2026.11654848",
    tags: ["LightGBM", "RFE", "Geospatial Dataset", "SHAP"],
    coAuthors:
      "Al Shahriar Hossain, Yeaish Jahan Turj, Kahakashan Ashraf, Mahfuzulhoq Chowdhury",
    presentationDetails: "Kollam, India · 6–7 August 2026",
  },
  {
    id: "ICDSBS-2026",
    title:
      "An Ensemble Based Machine Learning Approach for Multi-class Procurement Fraud Prediction with Explainable AI and Feature Engineering",
    venue: "2026 International Conference on Data Science and Business Systems (ICDSBS)",
    shortVenue: "2026 ICDSBS",
    doi: "10.1109/ICDSBS69077.2026.11634833",
    doiUrl: "https://doi.org/10.1109/ICDSBS69077.2026.11634833",
    tags: ["Ensemble Learning", "Explainable AI", "Feature Engineering"],
    coAuthors:
      "Mahfuzulhoq Chowdhury, Md. Yeasin, Saklain Abdullah, Payel Sen, Suriaya Perven, Al Shahriar Hossain",
    presentationDetails: "Singapore · 5–6 May 2026",
  },
];

export const DATASETS: DatasetItem[] = [
  {
    title: "Karnaphuli Hydropower Generation & Satellite Climate Dataset (2021–2025)",
    summary:
      "Processed tabular time-series dataset integrating Karnaphuli Hydro Power Plant generation records (BPDB) with NASA IMERG satellite-based meteorological data for energy forecasting and climate-impact ML studies.",
    samples: "1,759",
    featuresCount: "11",
    format: "CSV (tabular time-series)",
    timeSpan: "January 2021 – November 2025",
    sources: [
      "Bangladesh Power Development Board (BPDB)",
      "NASA IMERG satellite data",
    ],
    applications: [
      "Energy forecasting",
      "Machine learning modeling",
      "Renewable energy analysis",
      "Climate impact studies",
    ],
    zenodoUrl: "https://doi.org/10.5281/zenodo.19989909",
    zenodoDoi: "10.5281/zenodo.19989909",
    kaggleUrl: "https://doi.org/10.34740/kaggle/dsv/16061517",
    kaggleDoi: "10.34740/kaggle/dsv/16061517",
    features: [
      { name: "Date", description: "Observation date" },
      { name: "Day Peak (MW)", description: "Daytime peak power generation" },
      { name: "Evening Peak (MW)", description: "Evening peak power generation" },
      { name: "Temperature (°C)", description: "Daily average air temperature" },
      { name: "Relative Humidity (%)", description: "Atmospheric moisture level" },
      { name: "Precipitation (mm)", description: "Daily rainfall amount" },
      { name: "Solar Radiation (W/m²)", description: "Surface solar irradiance" },
      { name: "Wind Speed (m/s)", description: "Wind speed at 10 meters" },
      { name: "Surface Pressure (kPa)", description: "Atmospheric pressure" },
      { name: "LHF", description: "Latent heat flux related feature (derived)" },
      {
        name: "Additional engineered features",
        description: "Lag and interaction-based variables used for modeling",
      },
    ],
    citation:
      "Shahriar Hossain et al. (2026). Daily Hydropower Generation Forecasting Scheme Using Satellite Climate Data, SHAP, and LightGBM Technique. IEEE.",
    paperDoi: "10.1109/IATMSI68868.2026.11466157",
    paperDoiUrl: "https://doi.org/10.1109/IATMSI68868.2026.11466157",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    title: "Superstore Sales Management System",
    bullets: [
      "Normalized MySQL sales and inventory system with backend tracking and integrity constraints.",
    ],
    tech: ["MySQL", "DBMS"],
    githubUrl: "https://github.com/ShahriarParib/SuperShop_Sales_Management_System_DBMS_Project",
  },
  {
    title: "Quiz Application System",
    bullets: [
      "JavaFX desktop exam platform with automated evaluation and score calculation.",
    ],
    tech: ["Java", "JavaFX", "OOP"],
    githubUrl: "https://github.com/ShahriarParib/Java-Project-Quiz-Application",
  },
  {
    title: "Media Library Management System",
    bullets: [
      "Modular C# media management system built with encapsulation, inheritance, and polymorphism.",
    ],
    tech: ["C#", "OOP"],
    githubUrl: "https://github.com/ShahriarParib/Media-library-project",
  },
];

export const COMPETITIVE_PROGRAMMING = {
  totalSolved: "200+ problems solved across multiple online judges",
  platforms: [
    {
      name: "Codeforces",
      handle: "NsTp__Eastern",
      url: "https://codeforces.com/profile/NsTp__Eastern",
    },
    {
      name: "LeetCode",
      handle: "NsTp__Eastern",
      url: "https://leetcode.com/u/NsTp__Eastern/",
    },
  ],
};

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    title: "3rd Prize — AI Hackathon",
    event: "Organized by Mysoftheaven BD Ltd. and CUET CSE Department",
    award: "3rd Prize",
    year: "CUET CSE",
    image: "/images/ai-hackathon.jpg",
    fit: "cover",
  },
  {
    title: "1st Runner-up (Math) — CZS SC National Science Carnival",
    event: "CZS SC National Science Carnival 2018",
    award: "1st Runner-up (Math Olympiad)",
    year: "2018",
    institution: "Comilla Zilla School Science Club",
    image: "/images/science-carnival.jpg",
    fit: "contain",
  },
  {
    title: "1st Runner-up (Regional) — Bangladesh Mathematical Olympiad 2016",
    event: "14th Bangladesh Mathematical Olympiad 2016 (Regional Round)",
    award: "First Runner-up · Junior Category",
    year: "2016",
    institution: "Comilla Zilla School",
    regOrNote: "Reg No: 27041",
    image: "/images/math-olympiad.jpg",
    fit: "contain",
  },
  {
    title: "Bangladesh Physics Olympiad 2016",
    event: "6th Bangladesh Physics Olympiad 2016 (Divisional Round)",
    award: "14th Position (Category A) · Regional 1st Runner-up (CV)",
    year: "2016",
    institution: "Comilla Zilla School",
    image: "/images/physics-olympiad.jpg",
    fit: "contain",
  },
  {
    title: "Board / Govt. Merit Scholarship (General) — HSC",
    event: "Higher Secondary Certificate",
    award: "GPA 5.00",
    year: "2019 – 2021",
    institution: "Cumilla Victoria Govt. College",
  },
  {
    title: "Board / Govt. Merit Scholarship (General) — SSC",
    event: "Secondary School Certificate",
    award: "GPA 5.00",
    year: "2017 – 2019",
    institution: "Cumilla Zilla School",
  },
];

// Standalone certifications only (EDGE DS4 is in Experience & Training; IATMSI/ICSFT are in Research)
export const CERTIFICATIONS: CertificationItem[] = [
  {
    title:
      "BCS International Lecture Series-03: Generative AI and Large Language Models (LLMs) for Cyber-Security and Political Sciences",
    issuer: "Bangladesh Computer Society (BCS)",
    category: "AI & Research",
    date: "03 August 2026",
    credentialId: "BCS-ILS-CERT-06300013",
    image: "/images/bcs-certificate.jpg",
  },
  {
    title: "Fundamental AI Concepts",
    issuer: "Microsoft",
    category: "AI & Research",
    date: "29 June 2024",
    image: "/images/fundamental-ai.jpg",
  },
  {
    title: "Career Essentials in Software Development",
    issuer: "Microsoft & LinkedIn Learning",
    category: "Software Engineering",
    date: "29 June 2024",
    duration: "6h 16m",
    credentialId: "a0aa76549591d5b57729e64d7a6357c26b0f39408c35bd1cd061953ab2ab3988",
    image: "/images/career-essentials.jpg",
  },
  {
    title: "Programming Foundations: Beyond the Fundamentals",
    issuer: "LinkedIn Learning",
    category: "Software Engineering",
    date: "28 June 2024",
    duration: "2h 6m",
    credentialId: "691793473dc0f6d2b88a8aecc37dc22438e9d666b286562d2e6a499031e45b63",
    image: "/images/beyond-fundamentals.jpg",
  },
  {
    title: "Programming Foundations: Fundamentals",
    issuer: "LinkedIn Learning",
    category: "Software Engineering",
    date: "29 June 2024",
    duration: "2h 12m",
    credentialId: "7d0225773149ac0d7131d615c78143e0814704bf5bca23fa521bbd53388daf1b",
    image: "/images/programming-fundamentals.jpg",
  },
  {
    title: "Introduction to C",
    issuer: "Sololearn",
    category: "Software Engineering",
    date: "27 June 2024",
    credentialId: "CC-UNMIWYIO",
    image: "/images/intro-to-c.jpg",
  },
];

export const ACTIVITIES: ActivityItem[] = [
  {
    role: "Machine Learning Lead",
    organization: "CUET Computer Club",
    period: "Aug 2026 – Present",
    location: "Chattogram, Bangladesh",
    poster: "/images/clubs/cuet-computer-club.jpg",
  },
  {
    role: "Executive Coordinator (ML Wing)",
    organization: "IEEE Computer Society CUET Student Branch Chapter",
    period: "Aug 2026 – Present",
    location: "Chattogram, Bangladesh",
  },
  {
    role: "Executive Member",
    organization: "IEEE Student Branch CUET",
  },
  {
    role: "IT Secretary",
    organization: "Greater Cumilla Student Forum, CUET",
  },
  {
    role: "Joint Finance Secretary",
    organization: "Prodip School",
    poster: "/images/clubs/prodip-committee.jpg",
    images: [
      {
        src: "/images/prodip.jpg",
        caption: "Prodip School — teaching & mentoring session",
      },
      {
        src: "/images/victory-day-prodip.jpg",
        caption: "Prodip School — Victory Day activity",
      },
    ],
  },
  {
    role: "Education and Volunteer Support Secretary",
    organization: "Green For Peace",
    poster: "/images/clubs/green-for-peace.jpg",
  },
  {
    role: "Volunteer",
    organization: "National High School Programming Contest (NHSPC) 2026",
    period: "2026",
    images: [
      {
        src: "/images/nhspc-2026.jpg",
        caption: "NHSPC 2026 — lab volunteering",
      },
    ],
  },
  {
    role: "Former Member",
    organization: "Bangladesh Red Crescent Society",
  },
];

export const TRAVEL_PLACES: TravelPlace[] = [
  {
    slug: "bandarban",
    name: "Bandarban",
    location: "Chattogram Hill Tracts",
    region: "Hills & Trails",
    cover: "/images/travel/bandarban/02.jpg",
    images: [
      "/images/travel/bandarban/02.jpg",
      "/images/travel/bandarban/01.jpg",
      "/images/travel/bandarban/03.jpg",
    ],
  },
  {
    slug: "sadapathor",
    name: "Sada Pathor",
    location: "Bholaganj, Sylhet",
    region: "Sylhet",
    cover: "/images/travel/sadapathor/02.jpg",
    images: [
      "/images/travel/sadapathor/02.jpg",
      "/images/travel/sadapathor/01.jpg",
      "/images/travel/sadapathor/03.jpg",
    ],
  },
  {
    slug: "jafhlong",
    name: "Jaflong",
    location: "Gowainghat, Sylhet",
    region: "Sylhet",
    cover: "/images/travel/jafhlong/01.jpg",
    images: [
      "/images/travel/jafhlong/01.jpg",
      "/images/travel/jafhlong/02.jpg",
      "/images/travel/jafhlong/03.jpg",
    ],
  },
  {
    slug: "ratargul",
    name: "Ratargul Swamp Forest",
    location: "Gowainghat, Sylhet",
    region: "Sylhet",
    cover: "/images/travel/ratargul/03.jpg",
    images: [
      "/images/travel/ratargul/03.jpg",
      "/images/travel/ratargul/01.jpg",
      "/images/travel/ratargul/02.jpg",
    ],
  },
  {
    slug: "napitta-chora-jhorna",
    name: "Napitta Chora Jhorna",
    location: "Mirsarai, Chattogram",
    region: "Hills & Trails",
    cover: "/images/travel/napitta-chora-jhorna/01.jpg",
    images: [
      "/images/travel/napitta-chora-jhorna/01.jpg",
      "/images/travel/napitta-chora-jhorna/02.jpg",
      "/images/travel/napitta-chora-jhorna/03.jpg",
    ],
  },
  {
    slug: "kodala-tea-estate",
    name: "Kodala Tea Estate",
    location: "Rangunia, Chattogram",
    region: "Hills & Trails",
    cover: "/images/travel/kodala-tea-estate/02.jpg",
    images: [
      "/images/travel/kodala-tea-estate/02.jpg",
      "/images/travel/kodala-tea-estate/01.jpg",
      "/images/travel/kodala-tea-estate/03.jpg",
      "/images/travel/kodala-tea-estate/04.jpg",
    ],
  },
  {
    slug: "korean-epz",
    name: "Korean EPZ",
    location: "Anwara, Chattogram",
    region: "Beaches & Chattogram",
    cover: "/images/travel/korean-epz/02.jpg",
    images: [
      "/images/travel/korean-epz/02.jpg",
      "/images/travel/korean-epz/01.jpg",
      "/images/travel/korean-epz/03.jpg",
    ],
  },
  {
    slug: "parkir-chor",
    name: "Parkir Chor",
    location: "Anwara, Chattogram",
    region: "Beaches & Chattogram",
    cover: "/images/travel/parkir-chor/01.jpg",
    images: [
      "/images/travel/parkir-chor/01.jpg",
      "/images/travel/parkir-chor/02.jpg",
      "/images/travel/parkir-chor/03.jpg",
    ],
  },
  {
    slug: "patenga-sea-beach",
    name: "Patenga Sea Beach",
    location: "Patenga, Chattogram",
    region: "Beaches & Chattogram",
    cover: "/images/travel/patenga-sea-beach/01.jpg",
    images: [
      "/images/travel/patenga-sea-beach/01.jpg",
      "/images/travel/patenga-sea-beach/02.jpg",
    ],
  },
  {
    slug: "bashbariya",
    name: "Bashbariya Sea Beach",
    location: "Sitakunda, Chattogram",
    region: "Beaches & Chattogram",
    cover: "/images/travel/bashbariya/02.jpg",
    images: [
      "/images/travel/bashbariya/02.jpg",
      "/images/travel/bashbariya/01.jpg",
    ],
  },
  {
    slug: "akilpur-sea-beach",
    name: "Akilpur Sea Beach",
    location: "Sitakunda, Chattogram",
    region: "Beaches & Chattogram",
    cover: "/images/travel/akilpur-sea-beach/01.jpg",
    images: ["/images/travel/akilpur-sea-beach/01.jpg"],
  },
];
