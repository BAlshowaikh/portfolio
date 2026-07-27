/*
  education.ts
  The CV's "EDUCATION" bullets, in order.
*/
export interface EducationEntry {
  id: string
  institution: string
  degree: string
  period: string
  meta?: string
}

export const education: EducationEntry[] = [
  {
    id: 'bahrain-polytechnic',
    institution: 'Bahrain Polytechnic',
    degree: 'Bachelor of ICT — Database Systems',
    period: 'Expected Jan 2027',
    meta: 'GPA: 3.95',
  },
  {
    id: 'general-assembly',
    institution: 'General Assembly, Bahrain',
    degree: 'Software Engineering Immersive Bootcamp',
    period: 'Feb 2026',
  },
]
