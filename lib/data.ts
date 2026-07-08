import fs from "fs";
import path from "path";

export interface PersonalInfo {
  name: string;
  title: string;
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  location: string;
  objective: string;
}

export interface Skill {
  name: string;
  category: string;
  icon: string;
}

export interface ExperienceItem {
  company: string;
  role: string;
  duration: string;
  location: string;
  description: string[];
}

export interface ProjectItem {
  title: string;
  category: string;
  description: string;
  link: string;
  image: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  duration: string;
  gpa: string;
}

export interface PortfolioData {
  personal: PersonalInfo;
  skills: Skill[];
  experience: ExperienceItem[];
  projects: ProjectItem[];
  education: EducationItem[];
  achievements: string[];
}

export function getPortfolioData(): PortfolioData {
  const filePath = path.join(process.cwd(), "data", "portfolio.json");

  // Fallback default data
  const defaultData: PortfolioData = {
    personal: {
      name: "Parikshith S",
      title: ".NET Full Stack Developer",
      email: "parikshithanil000@gmail.com",
      phone: "+918139822095",
      linkedin: "https://www.linkedin.com/in/parikshith-anil",
      github: "https://github.com",
      location: "Kollam, Kerala",
      objective: "Motivated Full Stack Developer with hands-on experience in building and maintaining web applications using .NET technologies."
    },
    skills: [],
    experience: [],
    projects: [],
    education: [],
    achievements: []
  };

  try {
    if (!fs.existsSync(filePath)) {
      return defaultData;
    }
    const rawData = fs.readFileSync(filePath, "utf8");
    return JSON.parse(rawData);
  } catch (error) {
    console.error("Error reading portfolio database:", error);
    return defaultData;
  }
}
