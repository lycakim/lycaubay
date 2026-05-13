export interface Profile {
  name: string
  title: string
  location: string
  countryFlag: string
  bio: string[]
  avatarUrl: string
  email: string
  meetingUrl: string
  followerCount: string
  creatorBadge?: string
  socialLinks: { label: string; url: string; icon: string }[]
}

export interface Skill {
  name: string
}

export interface TechCategory {
  label: string
  skills: Skill[]
}

export interface SkillWithLevel {
  name: string
  level: number // 0–100
}

export interface SkillGroup {
  label: string
  skills: SkillWithLevel[]
}

export interface Project {
  title: string
  description: string
  tags: string[]
  url?: string
  dateRange: string
}

export interface Experience {
  company: string
  role: string
  startDate: string
  endDate: string
  description: string
  type?: 'work' | 'education'
}

export interface Certification {
  title: string
  issuer: string
  date: string
  url?: string
}

export interface Recommendation {
  author: string
  role: string
  rating: number
  text: string
}

export interface GalleryImage {
  url: string
  alt: string
}

export interface MemberGroup {
  name: string
  logoUrl: string
  url?: string
}

export interface SpeakingEvent {
  event: string
  topic: string
  date: string
}
