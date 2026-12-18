export type SkillLevel = 'production' | 'working'

export interface Skill {
  name: string
  abbr: string
  level: SkillLevel
}

export interface SkillGroup {
  id: string
  label: string
  caption: string
  skills: Skill[]
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'frontend',
    label: 'Frontend development',
    caption: 'Interfaces and application logic',
    skills: [
      { name: 'HTML5', abbr: 'H5', level: 'production' },
      { name: 'CSS3', abbr: 'CSS', level: 'production' },
      { name: 'JavaScript', abbr: 'JS', level: 'production' },
      { name: 'TypeScript', abbr: 'TS', level: 'production' },
      { name: 'Vue.js', abbr: 'V', level: 'production' },
      { name: 'Nuxt', abbr: 'N', level: 'production' },
      { name: 'React', abbr: 'R', level: 'production' },
      { name: 'Tailwind CSS', abbr: 'TW', level: 'production' }
    ]
  },
  {
    id: 'design',
    label: 'UI development & design',
    caption: 'How the interface is put together',
    skills: [
      { name: 'Responsive design', abbr: 'RD', level: 'production' },
      { name: 'UI/UX implementation', abbr: 'UI', level: 'production' },
      { name: 'Component architecture', abbr: 'CA', level: 'production' },
      { name: 'Design systems', abbr: 'DS', level: 'production' },
      { name: 'Figma', abbr: 'F', level: 'working' }
    ]
  },
  {
    id: 'backend',
    label: 'Backend & data',
    caption: 'Enough server-side to ship the product',
    skills: [
      { name: 'Node.js', abbr: 'N', level: 'working' },
      { name: 'REST APIs', abbr: 'API', level: 'production' },
      { name: 'Firebase', abbr: 'FB', level: 'working' },
      { name: 'Supabase', abbr: 'SB', level: 'working' },
      { name: 'SQL', abbr: 'SQL', level: 'working' },
      { name: 'Authentication', abbr: 'AU', level: 'working' },
      { name: 'Database integration', abbr: 'DB', level: 'working' }
    ]
  },
  {
    id: 'tooling',
    label: 'Development tools',
    caption: 'The daily workbench',
    skills: [
      { name: 'Git', abbr: 'G', level: 'production' },
      { name: 'GitHub', abbr: 'GH', level: 'production' },
      { name: 'VS Code', abbr: 'VS', level: 'production' },
      { name: 'npm', abbr: 'npm', level: 'production' },
      { name: 'Vite', abbr: 'VT', level: 'production' },
      { name: 'Browser dev tools', abbr: 'DT', level: 'production' }
    ]
  }
]
