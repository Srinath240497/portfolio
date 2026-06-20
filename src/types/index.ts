export interface Profile {
  name: string;
  title: string;
  location: string;
  email: string;
  phone: string;
  linkedIn: string;
  resumePath: string;
  profileImage: string;
  biography: string;
}

export interface SkillCategory {
  id: string;
  label: string;
  skills: readonly string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  highlights: readonly string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  startYear: number;
  endYear: number;
  grade: string;
  distinction: string;
  achievements: readonly string[];
}

export interface NavLink {
  href: string;
  label: string;
}
