export interface NavItem {
  label: string
  href: string
}

export interface SocialLink {
  label: string
  href: string
  handle?: string
}

export const profile = {
  name: 'Abdullah Abdulwahab Ayomide',
  displayName: 'Abdullah Abdulwahab',
  monogram: 'AA',
  title: 'Frontend Developer',
  location: 'Nigeria',
  timezone: 'GMT+1',
  coordinates: "09°03'N · 006°01'E",
  tagline: 'Building thoughtful digital experiences through clean code and purposeful design.',
  intro:
    'I am a frontend developer focused on building modern, responsive websites and web applications that help businesses and organisations establish their digital presence and improve how they operate.',
  email: 'ayoabdullah13@gmail.com',
  github: 'https://github.com/Ayo-2010',
  availability: 'Open to opportunities',
  education: {
    programme: 'Mechatronics Engineering',
    institution: 'FUTMinna',
    level: '100 level'
  }
} as const

export const navItems: NavItem[] = [
  { label: 'About', href: '/about' },
  { label: 'Experience', href: '/experience' },
  { label: 'Work', href: '/work' },
  { label: 'Writing', href: '/writing' },
  { label: 'Contact', href: '/contact' }
]

export const footerNav: NavItem[] = [
  { label: 'Home', href: '/' },
  ...navItems
]

export const socials: SocialLink[] = [
  { label: 'GitHub', href: 'https://github.com/Ayo-2010', handle: '@Ayo-2010' },
  { label: 'Email', href: 'mailto:ayoabdullah13@gmail.com', handle: 'ayoabdullah13@gmail.com' }
]
