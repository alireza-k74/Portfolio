export type SocialPlatform =
  'github' | 'linkedin' | 'email' | 'twitter' | 'website' | 'telegram'

export type SocialLink = {
  platform: SocialPlatform
  label: string
  url: string
}

export type ExternalLink = {
  label: string
  url: string
}

export type Profile = {
  name: string
  title: string
  summary: string
  email: string
  phones?: string[]
  github: string
  linkedin: string
  telegram: string
  image: string
  resumeUrls: {
    en: string
    fa: string
  }
  socialLinks: SocialLink[]
}

export type EmploymentType =
  'full-time' | 'contract' | 'freelance' | 'part-time' | 'hourly-contract'

export type WorkMode = 'remote' | 'hybrid' | 'on-site'

export type ExperienceItem = {
  id: string
  company: string
  role: string
  startDate: string
  endDate: string | null
  location: string
  employmentType: EmploymentType
  workMode: WorkMode
  description: string
  responsibilities: string[]
  technologies: string[]
  achievements: string[]
  links?: ExternalLink[]
}

export type SkillCategoryId =
  | 'mobile-development'
  | 'frontend-development'
  | 'state-data-fetching'
  | 'backend-databases'
  | 'devops-tools'
  | 'realtime-integrations'
  | 'performance-architecture'
  | 'ui-media'
  | 'ai'

export type SkillCategory = {
  id: SkillCategoryId
  /** Mastery level from 0 to 100 */
  proficiency: number
  skills: string[]
}

export type TestingPlatformId = 'mobile' | 'web'

export type TestingToolId =
  | 'jest'
  | 'vitest'
  | 'testing-library-react-native'
  | 'testing-library-react'
  | 'zustand-store-testing'
  | 'maestro'
  | 'playwright'

export type TestingCategoryId =
  'unit' | 'store' | 'component' | 'integration' | 'smoke' | 'e2e'

export type TestingTool = {
  id: TestingToolId
  name: string
  /** When true, tool is selected based on project requirements */
  projectDependent?: boolean
}

export type TestingPlatform = {
  id: TestingPlatformId
  tools: TestingTool[]
}

export type TestingCategory = {
  id: TestingCategoryId
}

export type EducationItem = {
  id: string
  institution: string
  degree: string
  field?: string
  startDate?: string
  endDate?: string | null
  location?: string
}

export type ProjectCategory = 'web' | 'mobile' | 'ai' | 'aspnet' | 'other'

export type ProjectStatus = 'completed' | 'in-progress' | 'archived'

export type Project = {
  id: string
  title: string
  description: string
  longDescription?: string
  category: ProjectCategory
  technologies: string[]
  image?: string
  screenshots?: string[]
  githubUrl?: string
  liveUrl?: string
  links?: ExternalLink[]
  featured: boolean
  status: ProjectStatus
  problem?: string
  solution?: string
  features?: string[]
  architecture?: string
  challenges?: string[]
  results?: string[]
  tags?: string[]
}
