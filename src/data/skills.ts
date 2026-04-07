import type { SkillCategory } from '../types';

export const skillCategories: SkillCategory[] = [
  {
    id: 'backend',
    name: 'Backend',
    nameEn: 'Backend',
    skills: ['Java', 'Spring Boot', 'Python', 'Django', 'Node.js'],
  },
  {
    id: 'frontend',
    name: 'Frontend',
    nameEn: 'Frontend',
    skills: ['React', 'JavaScript', 'HTML', 'CSS', 'TypeScript'],
  },
  {
    id: 'databases',
    name: 'Bases de Datos',
    nameEn: 'Databases',
    skills: ['PostgreSQL', 'MongoDB', 'SQLite'],
  },
  {
    id: 'tools',
    name: 'Herramientas',
    nameEn: 'Tools',
    skills: ['Git', 'Postman', 'Docker', 'n8n', 'Make'],
  },
];
