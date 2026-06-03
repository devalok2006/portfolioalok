'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

interface Project {
  id: string
  title: string
  description: string
  image: string
  tags: string[]
  link?: string | null
}

const TAG_COLORS = ['#6366f1', '#a855f7', '#ec4899', '#06b6d4', '#f59e0b']

const ProjectCard = ({ project }: { project: Project }) => {
  const [isHovered, setIsHovered] = useState(false)

  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 })
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 })
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['8deg', '-8deg'])
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-8deg', '8deg'])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - rect.left) / rect.width - 0.5)
    y.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  const handleMouseLeave = () => { x.set(0); y.set(0); setIsHovered(false) }

  return (
    <motion.div
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d', perspective: 1200 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      className="group relative aspect-[4/3] rounded-[36px] overflow-hidden cursor-none"
      data-cursor="project"
    >
      {/* Animated aurora border ring */}
      <div
        className="absolute -inset-0.5 rounded-[38px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"
        style={{
          background: 'linear-gradient(135deg, #6366f1, #a855f7, #ec4899, #06b6d4, #6366f1)',
          backgroundSize: '300% 300%',
          animation: 'border-flow 3s ease infinite',
          filter: 'blur(2px)',
        }}
      />

      <Link href={`/projects/${project.id}`} className="block h-full w-full">

        {/* Image layer */}
        <div className="absolute inset-0 z-0">
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />
          {/* Base overlay */}
          <div className="absolute inset-0 bg-black/50 group-hover:bg-black/25 transition-colors duration-500" />
          {/* Gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent opacity-90" />
        </div>

        {/* Chromatic color wash on hover */}
        <div className="absolute inset-0 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 mix-blend-screen pointer-events-none">
          <div style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.3) 0%, rgba(236,72,153,0.2) 50%, rgba(6,182,212,0.2) 100%)', position:'absolute', inset:0 }} />
        </div>

        {/* Shimmer sweep */}
        <div className="absolute inset-0 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none overflow-hidden">
          <div
            className="absolute top-0 h-full w-[60%]"
            style={{
              background: 'linear-gradient(105deg, transparent, rgba(255,255,255,0.06), transparent)',
              left: isHovered ? '150%' : '-100%',
              transition: 'left 0.8s ease',
            }}
          />
        </div>

        {/* Card content */}
        <div className="absolute inset-0 z-20 p-8 md:p-10 flex flex-col justify-between">

          {/* Top row: arrow button */}
          <div className="flex justify-end">
            <motion.div
              animate={{
                rotate: isHovered ? 45 : 0,
                scale: isHovered ? 1.15 : 1,
                backgroundColor: isHovered ? '#6366f1' : 'rgba(255,255,255,0.9)',
                boxShadow: isHovered ? '0 0 30px rgba(99,102,241,0.7)' : 'none',
              }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className="w-12 h-12 rounded-full flex items-center justify-center"
              style={{ color: isHovered ? 'white' : 'black' }}
            >
              <ArrowUpRight size={22} />
            </motion.div>
          </div>

          {/* Bottom row: tags + title */}
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {project.tags.slice(0, 3).map((tag, i) => (
                <span
                  key={i}
                  className="px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest backdrop-blur-md"
                  style={{
                    background: `${TAG_COLORS[i % TAG_COLORS.length]}22`,
                    border: `1px solid ${TAG_COLORS[i % TAG_COLORS.length]}50`,
                    color: TAG_COLORS[i % TAG_COLORS.length],
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>

            <h3 className="text-3xl md:text-4xl font-black text-white tracking-tighter uppercase leading-none"
              style={{ textShadow: isHovered ? '0 0 40px rgba(99,102,241,0.5)' : 'none', transition: 'text-shadow 0.4s' }}>
              {project.title}
            </h3>

            <motion.p
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: isHovered ? 'auto' : 0, opacity: isHovered ? 1 : 0 }}
              transition={{ duration: 0.35 }}
              className="text-sm text-gray-300 max-w-sm line-clamp-2 leading-relaxed"
            >
              {project.description}
            </motion.p>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}

export default ProjectCard
