export interface SocialLinks {
  github?: string;
  linkedin?: string;
  leetcode?: string;
  mail?: string;
  resume?: string;
  twitter?: string;
}

export interface CredentialItem {
  company: string;
  position: string;
  duration: string;
  description: string;
  achievements?: string[];
  href?: string;
  logoUrl?: string;
}

export interface TechItem {
  name: string;
  category: string;
  icon: string;
}

export const PROFILE = {
  name: "Aravind Reddy M",
  location: "Hyderabad, Telangana",
  title: "Data Analyst · SQL · Python · Power BI",
  roleSubtitle: "Data Analyst · B.Tech CSE (Data Science)",
  headline: "Transforming raw data into meaningful insights.",
  introLead: "I turn raw data into decisions.",
  introBody:
    "I build data-driven solutions that help uncover trends, optimize decision-making, and solve real-world business problems across SQL, Python, Machine Learning, Statistics, and Power BI.",
  aboutBio:
    "I'm a B.Tech CSE (Data Science) student at Vignan's Foundation for Science, Technology & Research, Hyderabad (CGPA: 8.4/10.0) and an aspiring Data Analyst. I build data-driven solutions using SQL, Python, Power BI, Statistics, and Machine Learning to uncover trends and solve real-world business problems.",
  email: "34reddym@gmail.com",
  phone: "+91-8639426318",
  avatar: "/images/profile.jpeg",
  banner: "/images/Banner.jpeg",
  ctaPreText: "Open to Data Analyst roles & internships — let's connect.",
  ctaButtonText: "Get in Touch",
  socialLinks: {
    github: "https://github.com/aravindreddym-034",
    linkedin: "https://www.linkedin.com/in/aravind-reddy-m-531aab36b",
    leetcode: "https://leetcode.com/u/Aravind_34/",
    mail: "mailto:34reddym@gmail.com",
    resume: "/resume.pdf",
  } satisfies SocialLinks,
};

export const CREDENTIALS: CredentialItem[] = [
  {
    company: "Vignan's Foundation for Science, Technology & Research, Hyderabad",
    position: "B.Tech in Computer Science & Engineering (Data Science) · CGPA: 8.4 / 10.0",
    duration: "Aug 2024 – Expected May 2028",
    description: "Undergraduate degree focused on Data Science, Databases, Statistics, and Machine Learning.",
    achievements: [
      "Relevant Coursework: Database Management Systems, Statistics, Data Structures & Algorithms, Machine Learning, and Data Warehousing.",
      "Applied coursework directly into end-to-end SQL, Python, and Power BI analytics projects across 40+ datasets and 500+ SQL queries.",
      "Participated in Novara 2K26, a 24-Hour Innovation Sprint at KLH University Bachupally Campus (March 2026).",
    ],
  },
  {
    company: "Deloitte (via Forage)",
    position: "Data Analytics Job Simulation",
    duration: "July 2025",
    description: "Completed Deloitte's virtual data analytics job simulation program.",
    achievements: [
      "Completed practical data analytics and business intelligence simulation tasks modelled on real-world consulting workflows.",
      "Verified Forage Completion Certificate in Data Analytics.",
    ],
    href: "https://www.theforage.com/completion-certificates/9PBTqmSxAf6zZTseP/io9DzWKe3PTsiS6GG_9PBTqmSxAf6zZTseP_McYunpnCu9G5JFF5q_1753011203662_completion_certificate.pdf",
  },
  {
    company: "Certifications & Continuous Learning",
    position: "HackerRank · Udemy · Anthropic · Forage",
    duration: "2025 – 2026",
    description: "Verified technical credentials in SQL, Python, and AI.",
    achievements: [
      "SQL (Intermediate) — HackerRank (July 2026).",
      "100 Days of Code: The Complete Python Pro Bootcamp — Udemy, Dr. Angela Yu, 57 hours (June 2026).",
      "Claude 101: Certificate of Completion — Anthropic (2026).",
      "Forage Virtual Experience Program — The Forage (2025).",
    ],
    href: "https://ude.my/UC-c2b0ad3e-58b4-4503-b85f-273611392292",
  },
];

export const CORE_SKILLS: TechItem[] = [
  { name: "Python", category: "language", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
  { name: "MySQL", category: "database", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
  { name: "PostgreSQL", category: "database", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" },
  { name: "Pandas", category: "analytics", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg" },
  { name: "NumPy", category: "analytics", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg" },
  { name: "Scikit-learn", category: "ml", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/scikitlearn/scikitlearn-original.svg" },
  { name: "Jupyter", category: "tool", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jupyter/jupyter-original.svg" },
  { name: "Git", category: "tool", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
  { name: "Docker", category: "tool", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" },
  { name: "Linux", category: "tool", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg" },
];

export const TECH_STACK: TechItem[] = [
  { name: "Python", category: "language", icon: "/tech-icons/python.svg" },
  { name: "SQL", category: "language", icon: "/tech-icons/sql.svg" },
  { name: "MySQL", category: "database", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
  { name: "PostgreSQL", category: "database", icon: "/tech-icons/postgresql.svg" },
  { name: "Pandas", category: "analytics", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg" },
  { name: "NumPy", category: "analytics", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg" },
  { name: "Matplotlib", category: "analytics", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/matplotlib/matplotlib-original.svg" },
  { name: "Plotly", category: "analytics", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/plotly/plotly-original.svg" },
  { name: "Scikit-learn", category: "ml", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/scikitlearn/scikitlearn-original.svg" },
  { name: "Power BI", category: "bi", icon: "/tech-icons/powerbi.svg" },
  { name: "Excel", category: "bi", icon: "/tech-icons/excel.svg" },
  { name: "Jupyter", category: "tool", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jupyter/jupyter-original.svg" },
  { name: "VS Code", category: "tool", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg" },
  { name: "Git", category: "tool", icon: "/tech-icons/Git.svg" },
  { name: "Docker", category: "tool", icon: "/tech-icons/docker.svg" },
  { name: "Linux", category: "tool", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg" },
];
