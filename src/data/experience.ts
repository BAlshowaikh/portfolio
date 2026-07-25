/*
  experience.ts
  Work history for the Experience timeline, most recent first. Sourced
  from Batool_ALshowaikh_CV.pdf's "WORK EXPERIENCE" section.
*/
export interface ExperienceEntry {
  id: string
  period: string
  role: string
  org: string
  description: string
}

export const experience: ExperienceEntry[] = [
  {
    id: 'aws-cic',
    period: 'Mar 2026 – Jun 2026',
    role: 'Cloud Innovation Center (CIC) Intern',
    org: 'Amazon Web Services (AWS)',
    description:
      "Built an event-driven admission automation system for Bahrain Polytechnic — Cognito and Amplify for secure applicant authentication, S3 for document uploads, EventBridge-triggered Lambda functions using Bedrock to extract structured data from applicant CVs, a hybrid Aurora/DynamoDB data layer, and SES for automated interview-scheduling emails.",
  },
  {
    id: 'nasser-ai',
    period: 'Dec 2025 – Feb 2026',
    role: 'AI & Data Scientist Intern',
    org: 'Nasser AI and Research Development Centre',
    description:
      'Backend-focused work across two Django projects: automating document processing with OCR to convert scanned documents into structured data, and building RESTful APIs with Django REST Framework for an educational system.',
  },
]
