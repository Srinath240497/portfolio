import type {
  EducationItem,
  ExperienceItem,
  NavLink,
  Profile,
  SkillCategory,
} from "@/types";

export const profile: Profile = {
  name: "Srinath Sathiyanarayanan",
  title: "Senior Software Developer",
  location: "St Albans, UK",
  email: "developersrinath97@gmail.com",
  phone: "+44 7901 648469",
  linkedIn:
    "https://www.linkedin.com/in/srinath-sathiyanarayanan-3472a4158/",
  resumePath: "/Srinath.pdf",
  profileImage: "/srinath.jpg",
  biography:
    "Versatile Software Developer with 7 years of commercial experience architecting scalable web and mobile solutions across FinTech, Logistics, and Data Analytics. Expert in designing high-concurrency microservices, optimizing complex database execution layers, and owning mission-critical features from product brief to production.",
};

export const navLinks: readonly NavLink[] = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#education", label: "Education" },
] as const;

export const skillCategories: readonly SkillCategory[] = [
  {
    id: "frontend",
    label: "Front-End",
    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "JavaScript",
      "HTML5/CSS3",
      "Bootstrap",
      "Storybook",
    ],
  },
  {
    id: "backend",
    label: "Back-End",
    skills: [
      "Node.js",
      "Express.js",
      "Firebase",
      "REST APIs",
      "GraphQL",
      "OAuth 2.0",
      "Python",
      "Flask",
      "Google APIs",
    ],
  },
  {
    id: "database",
    label: "Database & Testing",
    skills: [
      "MongoDB",
      "PostgreSQL",
      "MySql",
      "Jest",
      "SonarQube",
    ],
  },
  {
    id: "devops",
    label: "DevOps & Tools",
    skills: [
      "AWS (EC2, S3)",
      "CI/CD (Jenkins, Bitbucket pipelines)",
      "Docker",
      "Git",
      "GCP",
      "Jira",
      "Figma",
    ],
  },
] as const;

export const experience: readonly ExperienceItem[] = [
  {
    id: "code-ninjas",
    role: "Full Stack Developer & Coding Instructor (Part-time)",
    company: "Code Ninjas",
    location: "St Albans, UK",
    startDate: "2025-11",
    endDate: "present",
    highlights: [
      "Engineered a full-stack student registration platform utilizing React, Node.js, and MongoDB, significantly reducing administrative onboarding friction.",
      "Designed and managed cloud infrastructure on AWS EC2, establishing robust security protocols, access management, and high-availability operational workflows.",
      "Mentored student cohorts on advanced debugging, structural data logic, and version control; scaled enrolment across elite UK schools (e.g., Haberdashers', Royal Masonic).",
    ],
  },
  {
    id: "gfs-express",
    role: "Mobile App Developer (Contract)",
    company: "GFS Express Private Limited",
    location: "Iver, UK",
    startDate: "2025-02",
    endDate: "2025-07",
    highlights: [
      "Architected end-to-end development of a global logistics mobile application (iOS/Android).",
      "Engineered a high-concurrency backend using Node.js and MongoDB, optimizing query performance to process real-time global tracking data.",
      "Designed an automated notification engine via NodeMailer, drastically reducing manual customer service inquiries.",
      "Configured CI/CD pipelines and automated scaling on Render cloud infrastructure.",
    ],
  },
  {
    id: "agenciflow",
    role: "Team Lead & Senior Full Stack Developer",
    company: "Agenciflow Private Limited",
    location: "",
    startDate: "2023-10",
    endDate: "2025-01",
    highlights: [
      "Architected and transitioned a monolithic architecture into a scalable Microservices framework, supporting a **40% increase in concurrent user traffic**.",
      "Led a cross-functional team of 6 developers using Agile/Scrum methodologies to improve sprint velocity.",
      "Engineered a complex global synchronization engine integrating Google and Outlook APIs, resolving intricate cross-time zone logic and race conditions across **10+ countries**.",
      "Spearheaded Technical Discovery, HLD (High-Level Design), and translated Figma wireframes into robust technical specifications.",
    ],
  },
  {
    id: "altimetrik",
    role: "Software Engineer",
    company: "Altimetrik Private Limited",
    location: "",
    startDate: "2022-06",
    endDate: "2023-10",
    highlights: [
      "Engineered Server-Side Rendering (SSR) components using Next.js for a **Tier-1 banking platform**, optimizing performance metrics for **millions of end-users**.",
      "Delivered a unified codebase across Web, iOS, and Android using hybrid-mobile/WebView concepts, cutting development overhead.",
      "Maintained a rigorous **75% minimum unit test coverage** using TDD, significantly reducing production regressions.",
      "Created a modular UI component library via Storybook, accelerating the UI development lifecycle across multiple squads.",
    ],
  },
  {
    id: "intellectyx",
    role: "Full Stack Developer",
    company: "Intellectyx Data Science Private Limited",
    location: "",
    startDate: "2018-06",
    endDate: "2022-06",
    highlights: [
      "Received **Rookie of the Year award (2018)**; promoted to Full-Stack Developer within 12 months.",
      "Resolved critical system bottlenecks during high-traffic surges by implementing a **Lazy Loading architecture** and front-end optimizations.",
      "Engineered data-cleansing and validation features using React, Python, and PostgreSQL for global enterprise clients (e.g., Colgate, Dubai Sports).",
    ],
  },
] as const;

export const education: readonly EducationItem[] = [
  {
    id: "msc-herts",
    degree: "Master of Science - Advanced Computer Science",
    institution: "University of Hertfordshire",
    location: "UK",
    startYear: 2025,
    endYear: 2026,
    grade: "80%",
    distinction: "First Class",
    achievements: [
      "Computational Algorithms and Paradigms (93%)",
      "Advanced Masters Project (80%)",
    ],
  },
] as const;
