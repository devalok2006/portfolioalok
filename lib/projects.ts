export interface Project {
  id: string
  title: string
  description: string
  image: string
  tags: string[]
  link?: string | null
  createdAt: Date
}

export const fallbackProjects: Project[] = [
  {
    id: 'project-1',
    title: '3D Interactive Portfolio',
    description: 'A stunning 3D portfolio showcasing works with immersive effects.',
    image: '/uploads/project1.webp',
    tags: ['Next.js', 'React Three Fiber', 'Tailwind', 'Prisma'],
    link: 'https://github.com',
    createdAt: new Date('2026-03-29T00:00:00.000Z'),
  },
  {
    id: 'project-2',
    title: 'E-commerce Redesign',
    description: 'A complete overhaul of an e-commerce platform with focus on speed and UX.',
    image: '/uploads/project2.webp',
    tags: ['Next.js', 'Stripe', 'Framer Motion'],
    link: 'https://github.com',
    createdAt: new Date('2026-03-28T00:00:00.000Z'),
  },
  {
    id: 'project-3',
    title: 'AI Image Generator',
    description: 'Cloud-based AI image generation tool using Stable Diffusion.',
    image: '/uploads/project3.webp',
    tags: ['OpenAI', 'Next.js', 'PostgreSQL'],
    link: 'https://github.com',
    createdAt: new Date('2026-03-27T00:00:00.000Z'),
  },
]
