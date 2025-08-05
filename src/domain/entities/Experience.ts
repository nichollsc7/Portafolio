export interface Experience {
  id: string;
  company: string;
  position: string;
  description: string;
  startDate: Date;
  endDate?: Date;
  current: boolean;
  technologies: string[];
  achievements: string[];
  location: string;
  type: 'full-time' | 'part-time' | 'freelance' | 'internship';
}

export interface ExperienceCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
} 