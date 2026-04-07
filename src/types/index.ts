export interface Project {
  id: string;
  title: string;
  titleEn: string;
  description: string;
  descriptionEn: string;
  stack: string[];
  impact: string;
  impactEn: string;
  verificationUrl?: string;
  verificationLabel?: string;
  verificationLabelEn?: string;
}

export interface Experience {
  id: string;
  role: string;
  roleEn: string;
  company: string;
  period: string;
  achievements: string[];
  achievementsEn: string[];
}

export interface SkillCategory {
  id: string;
  name: string;
  nameEn: string;
  skills: string[];
}

export interface SocialLink {
  id: string;
  label: string;
  labelEn: string;
  url: string;
  icon: string;
}
