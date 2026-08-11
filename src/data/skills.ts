export interface SkillCategory {
  category: string;
  blurb: string;
  skills: string[];
}

// Add, remove, or reorder freely — nothing here is invented, only what was provided.
export const skillCategories: SkillCategory[] = [
  {
    category: "Programming",
    blurb: "Languages I write code in",
    skills: ["C++", "JavaScript"],
  },
  {
    category: "Web Development",
    blurb: "Building for the browser",
    skills: ["HTML", "CSS", "React", "JavaScript"],
  },
  {
    category: "Freelance & Creative",
    blurb: "Work I take on outside the codebase",
    skills: ["Freelancing", "Script Writing", "Video Editing", "Website Making"],
  },
  {
    category: "Other",
    blurb: "Problem solving & fundamentals",
    skills: ["Data Structures & Algorithms", "LeetCode Problem Solving"],
  },
];
