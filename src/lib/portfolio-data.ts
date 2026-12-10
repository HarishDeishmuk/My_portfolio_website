// Single source of truth for the portfolio's content. Nullable fields are real assets or
// links that have not been supplied yet; the UI hides or falls back, never invents them.

export const profile = {
  name: "Harish Deishmuk",
  initials: "HD",
  tagline: "Full Stack Developer | Cybersecurity Enthusiast | DevOps Explorer",
  intro:
    "Building modern web experiences and exploring secure, scalable technology solutions. Passionate about Full Stack Development, Cybersecurity, Cloud Computing and Automation.",
  bio: "I'm Harish Deishmuk, a second-year B.Tech Computer Science student specializing in Cybersecurity at SRM Institute of Science and Technology, Trichy. I'm passionate about Cybersecurity, DevOps, Cloud Computing, and Automation. I enjoy exploring new technologies, solving technical challenges, and building practical projects.",
  email: "karthikeyanharish269@gmail.com",
  phone: "+91 8056770879",
  phoneHref: "tel:+918056770879",
  location: "Trichy, Tamil Nadu, India",
  linkedin: "https://linkedin.com/in/harish-deishmuk-819552427",
  github: "https://github.com/HarishDeishmuk",
  photoUrl: null as string | null,
  resumeUrl: null as string | null,
};

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "certifications", label: "Certifications" },
  { id: "services", label: "Services" },
  { id: "contact", label: "Contact" },
] as const;

export const identities = ["Full Stack", "Cybersecurity", "DevOps & Cloud"] as const;

export const about = {
  education: {
    degree: "B.Tech Computer Science and Engineering",
    specialization: "Specialization in Cybersecurity",
    school: "SRM Institute of Science and Technology, Trichy",
    year: "Second year",
  },
  interests: [
    "Full Stack Development",
    "Cybersecurity",
    "DevOps",
    "Cloud Computing",
    "Application Monitoring",
    "Automation",
  ],
  journey:
    "Learning by doing — through technical internships, cybersecurity activities, CTF challenge development and practical development projects.",
  aspiration:
    "An aspiring Full Stack Developer working towards building secure, scalable applications where development, security and operations meet.",
};

export type SkillGroup = {
  title: string;
  icon: "code" | "layout" | "server" | "cloud" | "shield" | "users";
  // Only Full Stack technologies carry a level; no other proficiency is claimed.
  level: "Intermediate" | null;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  { title: "Programming", icon: "code", level: null, skills: ["Python", "C", "Java", "SQL"] },
  {
    title: "Frontend",
    icon: "layout",
    level: "Intermediate",
    skills: ["HTML", "CSS", "JavaScript", "React.js"],
  },
  { title: "Backend", icon: "server", level: "Intermediate", skills: ["Node.js", "MongoDB"] },
  {
    title: "DevOps & Cloud",
    icon: "cloud",
    level: null,
    skills: [
      "Git",
      "GitHub",
      "Docker",
      "Linux",
      "CI/CD Fundamentals",
      "Cloud Computing Fundamentals",
    ],
  },
  {
    title: "Cybersecurity",
    icon: "shield",
    level: null,
    skills: [
      "Cybersecurity Fundamentals",
      "Computer Networking",
      "Linux/Shell",
      "Web Security Fundamentals",
      "Wireshark",
      "Network Traffic Analysis",
      "CTF Development",
    ],
  },
  {
    title: "Soft Skills",
    icon: "users",
    level: null,
    skills: [
      "Problem Solving",
      "Communication",
      "Public Speaking",
      "Teamwork",
      "Leadership",
      "Time Management",
    ],
  },
];

export type Experience = {
  company: string;
  role: string;
  joined: string | null;
  status: string | null;
  responsibilities: string[];
};

export const experiences: Experience[] = [
  {
    company: "Thiranex",
    role: "Full Stack Developer Intern",
    joined: "03 December 2026",
    status: "Ongoing",
    responsibilities: [],
  },
  {
    company: "Novitech",
    role: "Full Stack Developer Intern",
    joined: "07 December 2026",
    status: "Ongoing",
    responsibilities: [],
  },
  {
    company: "CyberAnzen",
    role: "Event Activities & Social Media Handler",
    joined: null,
    status: null,
    responsibilities: [
      "Cybersecurity event planning and coordination.",
      "Organizing technical workshops.",
      "Developing beginner-friendly cybersecurity activities.",
      "CTF challenge planning and development.",
      "Supporting Linux, networking and cybersecurity activities.",
    ],
  },
];

export const projectCategories = ["All", "Full Stack", "Cybersecurity", "DevOps"] as const;
export type ProjectCategory = Exclude<(typeof projectCategories)[number], "All">;

export type Project = {
  title: string;
  category: ProjectCategory;
  icon: "activity" | "flag" | "layers" | "radar";
  description: string;
  tech: string[];
  features: string[];
  repoUrl: string | null;
  demoUrl: string | null;
};

export const projects: Project[] = [
  {
    title: "Smart Application Health & Incident Monitoring Platform",
    category: "DevOps",
    icon: "activity",
    description:
      "A Java-based application monitoring platform designed to track application health, availability, response time and incidents.",
    tech: ["Java", "Application Monitoring", "DevOps"],
    features: [
      "Application health monitoring",
      "Response-time tracking",
      "Dashboard-based monitoring",
      "Incident tracking",
      "Alerting and monitoring capabilities",
    ],
    repoUrl: null,
    demoUrl: null,
  },
  {
    title: "CTF Challenge Development",
    category: "Cybersecurity",
    icon: "flag",
    description:
      "Cybersecurity-focused challenge development for practical learning and hands-on technical activities.",
    tech: ["CTF Development", "Cybersecurity"],
    features: [],
    repoUrl: null,
    demoUrl: null,
  },
  {
    title: "Full Stack Development Project",
    category: "Full Stack",
    icon: "layers",
    description:
      "Sample full stack application development, covering both frontend and backend technologies.",
    tech: ["Frontend", "Backend"],
    features: [],
    repoUrl: null,
    demoUrl: null,
  },
  {
    title: "Cybersecurity Monitoring",
    category: "Cybersecurity",
    icon: "radar",
    description:
      "Practical exploration of cybersecurity monitoring and security-related concepts.",
    tech: ["Security Monitoring", "Cybersecurity"],
    features: [],
    repoUrl: null,
    demoUrl: null,
  },
];

export const certifications = [
  {
    title: "Cyber Security & Ethical Hacking Workshop",
    issuer: "Ditto Security",
    detail: "Vortex '26, National Institute of Technology, Tiruchirappalli",
    date: "6–8 March 2026",
    kind: "Workshop",
  },
  {
    title: "Build a Future Ready Career in the AI Era",
    issuer: "GUVI × HCL",
    detail: null,
    date: "10 October 2026",
    kind: "Certificate of Participation",
  },
  {
    title: "Simulink Onramp",
    issuer: "MathWorks Training Services",
    detail: null,
    date: "23 September 2026",
    kind: "Course Completion Certificate",
  },
] as const;

export const services = [
  {
    title: "Full Stack Web Development",
    icon: "layers",
    description: "Building web applications end to end, from interface to data.",
  },
  {
    title: "Frontend Development",
    icon: "layout",
    description: "Clean, modern interfaces with HTML, CSS, JavaScript and React.js.",
  },
  {
    title: "Backend Development",
    icon: "server",
    description: "Server-side logic and data storage with Node.js and MongoDB.",
  },
  {
    title: "Responsive Website Development",
    icon: "devices",
    description: "Websites that adapt smoothly to desktop, tablet and mobile screens.",
  },
  {
    title: "Basic Cybersecurity & Web Security",
    icon: "shield",
    description: "Applying web security fundamentals while building and reviewing sites.",
  },
  {
    title: "Application Monitoring",
    icon: "activity",
    description: "Tracking application health, availability and response time.",
  },
] as const;
