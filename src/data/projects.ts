/*
  projects.ts
  Project gallery content, in display order. Sourced from
  Batool_ALshowaikh_CV.pdf's "PROJECTS" section. githubUrl/liveUrl are
  temporary '#' placeholders so the ProjectCard hover buttons render for
  every card during styling — swap in real repo/demo links when available.
*/
export interface Project {
  id: string
  title: string
  description: string
  tech: string[]
  award?: string
  githubUrl?: string
  liveUrl?: string
}

export const projects: Project[] = [
  {
    id: 'cohub',
    title: 'CoHub',
    description:
      'A full-stack collaborative project and task management platform for planning projects, tracking tasks, and managing team workflows.',
    tech: ['Node.js', 'MongoDB', 'React (Vite)', 'Bootstrap'],
    githubUrl: '#',
    liveUrl: '#',
  },
  {
    id: 'promptly',
    title: 'Promptly',
    description:
      'AI-powered learning platform with Learner and Developer modes — a Django REST API with JWT auth and a LangChain/Ollama streaming AI pipeline, paired with a React frontend featuring real-time face-recognition emotion detection and a split-screen Coder/Explainer interface.',
    tech: ['React', 'Django', 'PostgreSQL', 'JWT', 'LangChain', 'Ollama', 'face-api'],
    award: 'Capstone Project',
    githubUrl: '#',
    liveUrl: '#',
  },
  {
    id: 'bunian',
    title: 'Bunian',
    description:
      'A cross-platform real estate crowdfunding app connecting property providers with micro-investors, with an AI-based investment suggestion system.',
    tech: ['React Native', 'NestJS', 'Node.js', 'MongoDB', 'Python', 'Ollama', 'TypeScript'],
    award: '3rd Place — Yousif bin Kanoo Awards',
    githubUrl: '#',
    liveUrl: '#',
  },
  {
    id: 'book-rental',
    title: 'BookRental',
    description:
      'A book rental management system (desktop and web) for staff to manage inventory, customers, and rental transactions.',
    tech: ['C#', 'ASP.NET', 'SQL Server', 'Bootstrap'],
    githubUrl: '#',
    liveUrl: '#',
  },
  {
    id: 'charger-rental',
    title: 'ChargerRental',
    description:
      'A database-driven EV charger rental platform — homeowners list charge points, users find and book nearby chargers on an interactive map.',
    tech: ['PHP', 'MySQL', 'JavaScript'],
    githubUrl: '#',
    liveUrl: '#',
  },
  {
    id: 'ml-projects',
    title: 'Machine Learning Projects',
    description:
      'A collection of ML notebooks spanning NLP, computer vision, neural network classification/regression, and time-series forecasting.',
    tech: ['Python', 'TensorFlow'],
    githubUrl: '#',
    liveUrl: '#',
  },
]
