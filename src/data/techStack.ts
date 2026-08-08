/*
  techStack.ts
  Tech Stack content, flattened (not grouped) so the "All" filter and the
  category filters share one array the filter UI can animate between.
  Categories mirror the CV's "HIGHLIGHTED SKILLS" bullets (Programming
  Languages, Frameworks and Libraries, Databases, Cloud & DevOps, Tools)
  — Soft Skills / spoken Languages excluded, since those aren't
  icon-representable tech.

  Most icons come from skillicons.dev (real multi-color brand logos, see
  TechStack.tsx). A handful of CV skills have no icon there — confirmed by
  directly curling the API and checking response size, not by guessing —
  so those fall back to a local react-icons component instead, tinted to
  the accent color: SQL, Oracle SQL, SQL Server, Pandas, JWT, face-api,
  Mongoose, Netbeans, Ollama, LangChain.
*/
import type { IconType } from 'react-icons'
import { TbSql, TbFaceId, TbDatabase } from 'react-icons/tb'
import { DiMsqlServer, DiNetbeans } from 'react-icons/di'
import { SiPandas, SiJsonwebtokens, SiMongoose, SiOllama, SiLangchain } from 'react-icons/si'

export const CATEGORIES = ['All', 'Languages', 'Frameworks & Libraries', 'Databases', 'Cloud & DevOps', 'Tools'] as const
export type Category = (typeof CATEGORIES)[number]

export interface TechItem {
  name: string
  category: Exclude<Category, 'All'>
  /** skillicons.dev slug — confirmed to return a real icon, not their 256-byte "unknown" placeholder */
  skillicon?: string
  /** Local fallback for the skills skillicons.dev doesn't have */
  icon?: IconType
}

export const techStack: TechItem[] = [
  // Languages
  { name: 'Python', category: 'Languages', skillicon: 'py' },
  { name: 'C#', category: 'Languages', skillicon: 'cs' },
  { name: 'PHP', category: 'Languages', skillicon: 'php' },
  { name: 'Java', category: 'Languages', skillicon: 'java' },
  { name: 'HTML', category: 'Languages', skillicon: 'html' },
  { name: 'JavaScript', category: 'Languages', skillicon: 'js' },
  { name: 'TypeScript', category: 'Languages', skillicon: 'ts' },
  { name: 'SQL', category: 'Languages', icon: TbSql },

  // Frameworks & Libraries
  { name: 'ASP.NET', category: 'Frameworks & Libraries', skillicon: 'dotnet' },
  { name: 'Node.js', category: 'Frameworks & Libraries', skillicon: 'nodejs' },
  { name: 'Express', category: 'Frameworks & Libraries', skillicon: 'express' },
  { name: 'React (Vite)', category: 'Frameworks & Libraries', skillicon: 'react' },
  { name: 'Django', category: 'Frameworks & Libraries', skillicon: 'django' },
  { name: 'Spring Boot', category: 'Frameworks & Libraries', skillicon: 'spring' },
  { name: 'LangChain', category: 'Frameworks & Libraries', icon: SiLangchain },
  { name: 'TensorFlow', category: 'Frameworks & Libraries', skillicon: 'tensorflow' },
  { name: 'Scikit-learn', category: 'Frameworks & Libraries', skillicon: 'scikitlearn' },
  { name: 'Pandas', category: 'Frameworks & Libraries', icon: SiPandas },
  { name: 'Mongoose', category: 'Frameworks & Libraries', icon: SiMongoose },
  { name: 'Bootstrap', category: 'Frameworks & Libraries', skillicon: 'bootstrap' },
  { name: 'Tailwind', category: 'Frameworks & Libraries', skillicon: 'tailwind' },
  { name: 'JWT', category: 'Frameworks & Libraries', icon: SiJsonwebtokens },
  { name: 'face-api', category: 'Frameworks & Libraries', icon: TbFaceId },

  // Databases
  { name: 'MongoDB', category: 'Databases', skillicon: 'mongodb' },
  { name: 'PostgreSQL', category: 'Databases', skillicon: 'postgres' },
  { name: 'Oracle SQL', category: 'Databases', icon: TbDatabase },
  { name: 'SQL Server', category: 'Databases', icon: DiMsqlServer },
  { name: 'MySQL', category: 'Databases', skillicon: 'mysql' },

  // Cloud & DevOps
  { name: 'AWS', category: 'Cloud & DevOps', skillicon: 'aws' },
  { name: 'Docker', category: 'Cloud & DevOps', skillicon: 'docker' },

  // Tools
  { name: 'VS Code', category: 'Tools', skillicon: 'vscode' },
  { name: 'Visual Studio', category: 'Tools', skillicon: 'visualstudio' },
  { name: 'GitHub', category: 'Tools', skillicon: 'github' },
  { name: 'Netbeans', category: 'Tools', icon: DiNetbeans },
  { name: 'PHP Storm', category: 'Tools', skillicon: 'phpstorm' },
  { name: 'AWS Console', category: 'Tools', skillicon: 'aws' },
  { name: 'Ollama', category: 'Tools', icon: SiOllama },
]
