import type { Experience } from '../types';

export const experiences: Experience[] = [
  {
    id: 'education',
    role: 'Estudiante de Ingeniería en Informática',
    roleEn: 'Computer Engineering Student',
    company: 'Universidad Argentina de la Empresa (UADE)',
    period: '2023 – Presente',
    achievements: [
      '4.° año especializado en desarrollo backend y APIs REST',
      'Proyectos académicos en equipos multidisciplinarios',
      'Ganador del Hackathon Acindar ArcelorMittal 2022',
      'Concursando contra más de 30 equipos a nivel nacional',
    ],
    achievementsEn: [
      '4th year specialized in backend development and REST APIs',
      'Academic projects in multidisciplinary teams',
      'Winner of Hackathon Acindar ArcelorMittal 2022',
      'Competing against 30+ teams nationwide',
    ],
  },
  {
    id: 'highschool',
    role: 'Bachiller en Economía y Administración',
    roleEn: 'High School Diploma in Economics and Administration',
    company: 'Colegio Parroquial Juan XXIII',
    period: '2017 – 2022',
    achievements: [
      'Bachillerato con especialización en economía',
      'Desarrollo de habilidades de gestión y administración',
    ],
    achievementsEn: [
      'High school diploma with economics specialization',
      'Management and administration skill development',
    ],
  },
];
