import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import prisma from '@/lib/prisma'
import { fallbackProjects } from '@/lib/projects'
import { ArrowLeft, ExternalLink, Tag } from 'lucide-react'

export const dynamic = 'force-dynamic'

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  let project: any = null

  try {
    project = await prisma.project.findUnique({
      where: { id },
    })
  } catch (error) {
    console.warn('Database unavailable; checking fallback projects instead.', error)
  }

  project ??= fallbackProjects.find((fallbackProject) => fallbackProject.id === id)

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-black mb-4">Project Not Found</h1>
          <Link href="/" className="text-accent underline">Return home</Link>
        </div>
      </div>
    )
  }

  return (
    <main className="min-h-screen pt-32 pb-20 px-6 md:px-20">
      <Navbar />
      
      <div className="max-w-7xl mx-auto">
        <Link 
          href="/" 
          className="flex items-center gap-2 text-muted hover:text-accent transition-colors mb-12 w-fit group"
        >
          <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
          Back to Projects
        </Link>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <h1 className="text-5xl md:text-7xl font-black text-gradient leading-tight mb-8">
              {project.title}
            </h1>
            
            <p className="text-xl text-muted leading-relaxed mb-12">
              {project.description}
            </p>
            
            <div className="flex flex-wrap gap-4 mb-16">
              {project.tags.map((tag: string, i: number) => (
                <div key={i} className="flex items-center gap-2 glass px-4 py-2 rounded-xl text-sm font-bold opacity-80 border border-white/5">
                  <Tag size={14} className="text-accent" />
                  {tag}
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-6">
              {project.link && (
                <a 
                  href={project.link} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="px-10 py-5 bg-accent text-accent-foreground rounded-full font-black flex items-center justify-center gap-3 hover:glow transition-all"
                >
                  View Live <ExternalLink size={18} />
                </a>
              )}
            </div>
          </div>
          
          <div className="relative group">
            <div className="absolute inset-0 bg-accent/20 blur-[100px] opacity-20 -z-10 group-hover:opacity-40 transition-opacity"></div>
            <div className="glass p-4 rounded-[40px] border border-white/5 shadow-2xl overflow-hidden aspect-video relative">
              <Image 
                src={project.image} 
                alt={project.title}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-contain rounded-[32px] p-2 bg-black/40"
              />
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
