import Navbar from '@/components/Navbar'
import HomeClient from '@/components/HomeClient'
import prisma from '@/lib/prisma'
import { fallbackProjects } from '@/lib/projects'

// Main landing page
export const dynamic = 'force-dynamic'

export default async function Home() {
  let projects: any[] = fallbackProjects
  
  try {
    const databaseProjects = await prisma.project.findMany({
      orderBy: { createdAt: 'desc' },
      take: 6
    })

    projects = databaseProjects.length > 0 ? databaseProjects : fallbackProjects
  } catch (error) {
    console.warn('Database unavailable; showing fallback projects instead.', error)
  }

  return (
    <>
      <Navbar />
      <HomeClient projects={projects} />
    </>
  )
}
