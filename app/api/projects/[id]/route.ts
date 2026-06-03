import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/lib/prisma'
import { fallbackProjects } from '@/lib/projects'

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params

    const project = await prisma.project.findUnique({
      where: { id }
    })

    const fallbackProject = fallbackProjects.find((item) => item.id === id)

    if (!project && !fallbackProject) {
      return NextResponse.json({ error: 'Project not found' }, { status: 404 })
    }

    return NextResponse.json(project ?? fallbackProject)
  } catch (error) {
    const { id } = await params
    const fallbackProject = fallbackProjects.find((item) => item.id === id)

    if (!fallbackProject) {
      return NextResponse.json({ error: 'Project not found' }, { status: 404 })
    }

    console.warn('Database unavailable; returning fallback project.', error)
    return NextResponse.json(fallbackProject)
  }
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const { title, description, image, tags, link } = await req.json()

    const project = await prisma.project.update({
      where: { id },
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
    console.error('Update project error:', error)
    return NextResponse.json({ error: 'Failed to update project' }, { status: 500 })
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    await prisma.project.delete({
      where: { id }
    })
    return NextResponse.json({ message: 'Project deleted successfully' })
  } catch (error) {
    console.error('Delete project error:', error)
    return NextResponse.json({ error: 'Failed to delete project' }, { status: 500 })
  }
}
