import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/lib/prisma'
import { fallbackProjects } from '@/lib/projects'

export async function GET() {
  try {
    const projects = await prisma.project.findMany({
      orderBy: { createdAt: 'desc' }
    })
    return NextResponse.json(projects.length > 0 ? projects : fallbackProjects)
  } catch (error) {
    console.warn('Database unavailable; returning fallback projects.', error)
    return NextResponse.json(fallbackProjects)
  }
}

export async function POST(req: NextRequest) {
  try {
    const { title, description, image, tags, link } = await req.json()
    
    if (!title || !description || !image) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const project = await prisma.project.create({
      data: {
        title,
        description,
        image,
        tags: Array.isArray(tags) ? tags : tags.split(',').map((t: string) => t.trim()),
        link
      }
    })

    return NextResponse.json(project)
  } catch (error) {
    console.error('Create error:', error)
    return NextResponse.json({ error: 'Failed to create project' }, { status: 500 })
  }
}
