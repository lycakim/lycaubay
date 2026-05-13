import type {
  Certification,
  Experience,
  GalleryImage,
  MemberGroup,
  Profile,
  Project,
  Recommendation,
  SkillGroup,
  SpeakingEvent,
  TechCategory,
} from '../types/portfolio'

export const profile: Profile = {
  name: 'Lyca Ubay',
  title: 'Full Stack Software Developer',
  location: 'Panabo City, Davao del Norte 8105',
  countryFlag: '🇵🇭',
  bio: [
    "I'm a software developer based in Panabo City, Philippines, passionate about building clean, functional, and user-friendly applications. I enjoy turning ideas into real products — from crafting intuitive interfaces to architecting solid backends.",
    "I thrive at the intersection of design and engineering, and I'm always looking for new challenges that push me to grow. Whether working solo or collaborating with a team, I bring care and attention to every line of code I write.",
  ],
  avatarUrl: 'https://api.dicebear.com/9.x/avataaars/svg?seed=lycaubay&backgroundColor=b6e3f4',
  email: 'lycaubay28@gmail.com',
  meetingUrl: 'https://cal.com/example',
  followerCount: '0',
  socialLinks: [
    { label: 'LinkedIn', url: 'https://linkedin.com', icon: 'Linkedin' },
    { label: 'Instagram', url: 'https://instagram.com', icon: 'Instagram' },
  ],
}

export const techStack: TechCategory[] = [
  {
    label: 'Frontend',
    skills: [
      { name: 'JavaScript' },
      { name: 'TypeScript' },
      { name: 'React' },
      { name: 'Next.js' },
      { name: 'Vue.js' },
      { name: 'Tailwind CSS' },
    ],
  },
  {
    label: 'Backend',
    skills: [
      { name: 'Node.js' },
      { name: 'Python' },
      { name: 'PHP' },
      { name: 'Laravel' },
      { name: 'MongoDB' },
      { name: 'PostgreSQL' },
    ],
  },
  {
    label: 'DevOps & Cloud',
    skills: [
      { name: 'AWS' },
      { name: 'Docker' },
      { name: 'Kubernetes' },
      { name: 'Github Actions' },
    ],
  },
]

export const skills: SkillGroup[] = [
  {
    label: 'Frontend',
    skills: [
      { name: 'React / Next.js', level: 92 },
      { name: 'TypeScript', level: 88 },
      { name: 'Vue.js', level: 80 },
      { name: 'Tailwind CSS', level: 90 },
    ],
  },
  {
    label: 'Backend',
    skills: [
      { name: 'Node.js', level: 85 },
      { name: 'Laravel / PHP', level: 82 },
      { name: 'Python', level: 75 },
      { name: 'PostgreSQL / MongoDB', level: 78 },
    ],
  },
  {
    label: 'DevOps & Cloud',
    skills: [
      { name: 'Docker / Kubernetes', level: 70 },
      { name: 'AWS', level: 68 },
      { name: 'GitHub Actions', level: 80 },
    ],
  },
]

export const projects: Project[] = [
  {
    title: 'Online courses for programmers',
    description: 'A complete e-learning platform with live sessions.',
    tags: ['React', 'Node.js'],
    url: 'https://github.com',
    dateRange: 'Jan 2023 – Apr 2024',
  },
  {
    title: 'BARBER',
    description: 'Online barber booking and management platform.',
    tags: ['Next.js', 'Stripe'],
    url: 'https://github.com',
    dateRange: 'May 2022 – Dec 2022',
  },
  {
    title: 'GPT-4 AI assistant',
    description: 'AI-powered assistant integrated into a productivity app.',
    tags: ['Python', 'OpenAI'],
    url: 'https://github.com',
    dateRange: 'Aug 2023 – Feb 2024',
  },
  {
    title: 'DYNAMOS Workout Tracker',
    description: 'A personal workout tracker with AI-generated plans.',
    tags: ['React Native', 'Expo'],
    url: 'https://github.com',
    dateRange: 'Mar 2024 – Present',
  },
]

export const experience: Experience[] = [
  {
    company: 'Nova Technologies',
    role: 'AI Engineer',
    startDate: 'Jan 2025',
    endDate: 'Present',
    description: 'Building LLM-powered internal tooling and AI features.',
  },
  {
    company: 'Acme Corp',
    role: 'AI Ops Engineer',
    startDate: 'Jun 2023',
    endDate: 'Dec 2024',
    description: 'Deployed and monitored ML models in production.',
  },
  {
    company: 'Core Technology, Inc.',
    role: 'Senior Full-Stack Developer',
    startDate: 'Jan 2021',
    endDate: 'May 2023',
    description: 'Led a team of 5 engineers on a high-traffic SaaS platform.',
  },
  {
    company: 'Software Engineering Lab',
    role: 'Lead Application Developer',
    startDate: 'Mar 2019',
    endDate: 'Dec 2020',
    description: 'Architected microservices migration from a monolith.',
  },
  {
    company: 'Freelance',
    role: 'Software Engineer',
    startDate: 'Jan 2017',
    endDate: 'Feb 2019',
    description: 'Web apps for 20+ clients across e-commerce and fintech.',
  },
  {
    company: 'Université Paris Cité',
    role: 'BS Information Technology',
    startDate: 'Jun 2013',
    endDate: 'Mar 2017',
    description: 'Graduated with honours.',
    type: 'education',
  },
]

export const certifications: Certification[] = [
  { title: 'React Developer Expert', issuer: 'Meta', date: 'Oct 2024', url: 'https://example.com' },
  { title: 'Generative AI Leader', issuer: 'Google', date: 'Aug 2024', url: 'https://example.com' },
  { title: 'Software Engineering', issuer: 'IBM', date: 'May 2024', url: 'https://example.com' },
  { title: 'Tensorflow Professional', issuer: 'DeepLearning.AI', date: 'Feb 2024', url: 'https://example.com' },
]

export const recommendations: Recommendation[] = [
  {
    author: 'Sophie Moreau',
    role: 'Engineering Manager @ Acme',
    rating: 5,
    text: 'Alex consistently delivers high-quality work and communicates solutions with remarkable clarity.',
  },
  {
    author: 'Lucas Bernard',
    role: 'CTO @ Nova Technologies',
    rating: 5,
    text: 'Deep technical expertise and a collaborative spirit that elevated the entire team.',
  },
  {
    author: 'Marie Lefevre',
    role: 'Product Lead @ Core Technology',
    rating: 5,
    text: 'An incredible eye for detail and a strong product sense that most engineers lack.',
  },
  {
    author: 'Thomas Petit',
    role: 'Founder @ StartupXYZ',
    rating: 4,
    text: 'Reliable, fast, and easy to work with. Delivered everything on time and above expectations.',
  },
]

export const memberGroups: MemberGroup[] = [
  { name: 'Philippines JS Community', logoUrl: 'https://api.dicebear.com/9.x/initials/svg?seed=PJS&backgroundColor=3b82f6', url: 'https://example.com' },
  { name: 'Dev.to Creator', logoUrl: 'https://api.dicebear.com/9.x/initials/svg?seed=DT&backgroundColor=1e293b', url: 'https://dev.to' },
  { name: 'GitHub Campus Expert', logoUrl: 'https://api.dicebear.com/9.x/initials/svg?seed=GH&backgroundColor=6b7280', url: 'https://github.com' },
]

export const speakingEvents: SpeakingEvent[] = [
  { event: 'VueConf Paris 2024', topic: 'Vue 3 Composition API at Scale', date: 'Mar 2024' },
  { event: 'React Summit 2024', topic: 'AI-Powered React Applications', date: 'Jun 2024' },
  { event: 'Devs One Hundred', topic: 'Building in Public', date: 'Jan 2025' },
]

export const galleryImages: GalleryImage[] = [
  { url: 'https://picsum.photos/seed/port1/600/400', alt: 'Speaking at VueConf' },
  { url: 'https://picsum.photos/seed/port2/600/400', alt: 'React Summit workshop' },
  { url: 'https://picsum.photos/seed/port3/600/400', alt: 'Team hackathon 2024' },
  { url: 'https://picsum.photos/seed/port4/600/400', alt: 'Open source meetup' },
  { url: 'https://picsum.photos/seed/port5/600/400', alt: 'Devs One Hundred community' },
  { url: 'https://picsum.photos/seed/port6/600/400', alt: 'Conference networking' },
]
