export interface Role {
  company: string
  role: string
  period: string
  current?: boolean
  description: string
  stack: string[]
}

export const roles: Role[] = [
  {
    company: 'Crinsol',
    role: 'Frontend Developer',
    period: '2026 — Present',
    current: true,
    description:
      'Owned front-end delivery across the software development lifecycle — from kickoff, estimation and story breakdown through implementation, code review, QA and staged release. Built responsive, accessible product interfaces in HTML, CSS and JavaScript, and kept the shared component library disciplined so each subsequent feature cost less to build. Worked inside the team’s Agile cycle: sprint planning, daily stand-ups, backlog refinement, review and retrospective. Collaborated daily with designers, back-end developers and the product owner to settle scope, surface risks early and hold the release date. Where a design was ambiguous I raised it in planning rather than guessing, and kept a short record of decisions so the next developer inherited context instead of archaeology.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Component library', 'Agile']
  },
  {
    company: 'Al-Khayr Services',
    role: 'Frontend Developer',
    period: '2024 — 2026',
    description:
      'Responsible for the company website as a living product rather than a one-off build — planning and shipping new service pages, landing pages and content sections on a rolling basis, and maintaining everything already in production. Ran the full lifecycle on each change: requirements, implementation, cross-browser and assistive-technology testing, deployment and post-release monitoring, while protecting Core Web Vitals, semantic structure and search visibility. Act as the single point of contact between the business and the build, turning plain-language requests into scoped, scheduled and estimable work. Ownership also covers the SEO fundamentals — metadata, structured data, sitemaps and internal linking — so the site keeps earning visibility without paid acquisition.',
    stack: ['HTML', 'CSS', 'JavaScript', 'SEO', 'Core Web Vitals']
  },
  {
    company: 'Yomlinks',
    role: 'Frontend Developer',
    period: '2020 — 2025',
    description:
      'Five years building client websites, dashboards and training platforms end to end: translating Figma handoffs and written briefs into production front ends, integrating third-party APIs and CMS content, and carrying each project from initial estimate through development, review, QA, launch and ongoing maintenance. Introduced version control and a review discipline to the team, built reusable component code across a varied client roster, and wrote the handover documentation and client training that kept sites maintainable after launch. Worked directly with clients and non-technical stakeholders, translating requirements into technical decisions and managing expectations on scope, cost and timeline. That run covered everything from single-page marketing sites to multi-role training platforms, which is where I learned to estimate honestly and to say no to scope that would not survive the deadline.',
    stack: ['HTML', 'CSS', 'JavaScript', 'REST APIs', 'CMS']
  }
]

export interface Principle {
  index: string
  title: string
  body: string
}

export const principles: Principle[] = [
  {
    index: '01',
    title: 'Clarity first',
    body: 'Good interfaces should be intuitive, accessible and easy to understand. If a screen needs an explanation, the screen is the problem.'
  },
  {
    index: '02',
    title: 'Thoughtful engineering',
    body: 'Maintainable code, reusable components and scalable architecture. I would rather delete a clever abstraction than defend it later.'
  },
  {
    index: '03',
    title: 'Continuous improvement',
    body: 'I actively learn, experiment and refine my approach as the tools and practices around frontend development evolve.'
  },
  {
    index: '04',
    title: 'Problem solving',
    body: 'I focus on understanding the problem before choosing the technology. The stack is a decision that comes after the question.'
  }
]
