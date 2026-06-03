'use client'

import Hero from '@/components/Hero'
import ProjectCard from '@/components/ProjectCard'
import { Palette, Layers, Zap, Smartphone, Sparkles, ArrowUpRight } from 'lucide-react'
import { Instagram, Twitter, Github, Linkedin } from './BrandIcons'
import Image from 'next/image'
import * as motion from 'framer-motion/client'
import { useModal } from './Providers'

interface HomeClientProps {
  projects: any[]
}

const services = [
  {
    icon: <Palette size={28} />,
    title: 'Brand Identity',
    desc: 'Crafting unique visual identities that tell your story and resonate with your audience.',
    color: '#6366f1',
  },
  {
    icon: <Layers size={28} />,
    title: 'UI/UX Design',
    desc: 'Creating intuitive, high-performance digital interfaces for web and mobile.',
    color: '#a855f7',
  },
  {
    icon: <Zap size={28} />,
    title: 'Motion Design',
    desc: 'Bringing designs to life with smooth animations and cinematic transitions.',
    color: '#ec4899',
  },
  {
    icon: <Smartphone size={28} />,
    title: 'App Design',
    desc: 'Designing modern mobile experiences that prioritize usability and aesthetics.',
    color: '#06b6d4',
  },
]

const stats = [
  { label: 'Years Experience', value: '5+',  color: '#6366f1' },
  { label: 'Projects Completed', value: '120+', color: '#a855f7' },
  { label: 'Happy Clients',     value: '80+', color: '#ec4899' },
  { label: 'Awards Won',        value: '12',  color: '#06b6d4' },
]

export default function HomeClient({ projects }: HomeClientProps) {
  const { openHireMe } = useModal()

  return (
    <main className="min-h-screen relative bg-black overflow-x-hidden">

      {/* ── Persistent Animated Orbs (below everything) ── */}
      <div className="bg-animated-orbs" aria-hidden>
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
      </div>

      <Hero />

      {/* ═══════════════════ MARQUEE ═══════════════════ */}
      <section className="py-10 overflow-hidden border-y" style={{ borderColor: 'rgba(99,102,241,0.12)', background: 'rgba(99,102,241,0.03)' }}>
        <div className="flex gap-14 animate-infinite-scroll whitespace-nowrap">
          {[...Array(2)].map((_, rep) =>
            ['Creativity', 'Innovation', 'Minimalism', 'Precision', 'Elegance', 'Impact', 'Strategy', 'Passion'].map((word, i) => (
              <div key={`${rep}-${i}`} className="flex items-center gap-14">
                <span className="text-5xl md:text-7xl font-black uppercase tracking-tighter marquee-word">
                  {word}
                </span>
                <Sparkles className="shrink-0" size={28} style={{ color: 'rgba(99,102,241,0.35)' }} />
              </div>
            ))
          )}
        </div>
      </section>

      {/* ═══════════════════ ABOUT ═══════════════════ */}
      <section id="about" className="py-40 md:py-56 px-6 md:px-20 max-w-7xl mx-auto relative">

        {/* Section glow */}
        <div className="absolute top-1/3 right-0 w-96 h-96 rounded-full blur-[120px] pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.15), transparent)' }} />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">

          {/* Image col */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="relative aspect-square max-w-md mx-auto lg:mx-0">
              {/* Rotating glow ring behind image */}
              <div className="absolute -inset-4 rounded-[40px] opacity-60 animate-spin-slow"
                style={{ background: 'conic-gradient(from 0deg, #6366f1, #a855f7, #ec4899, #06b6d4, #6366f1)', filter: 'blur(20px)' }} />
              <div className="absolute inset-0 rounded-[32px] overflow-hidden border border-white/10 group">
                <Image
                  src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=800&h=800&fit=crop"
                  alt="Designer Profile"
                  fill
                  sizes="(min-width: 1024px) 448px, min(100vw - 48px, 448px)"
                  className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              </div>
              {/* Floating badge */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-6 -right-6 glass p-6 rounded-[24px] hidden md:block"
                style={{ border: '1px solid rgba(99,102,241,0.3)', boxShadow: '0 0 30px rgba(99,102,241,0.2)' }}
              >
                <h4 className="text-3xl font-black stat-number">5+</h4>
                <p className="text-[10px] text-muted uppercase tracking-widest font-bold">Years Exp.</p>
              </motion.div>
            </div>
          </motion.div>

          {/* Text col */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-10"
          >
            <div className="section-badge">
              <Sparkles size={11} /> The Designer
            </div>

            <h2 className="text-5xl md:text-7xl font-black leading-tight tracking-tighter">
              BEYOND THE{' '}
              <br />
              <span className="text-accent-gradient">CANVAS</span>
            </h2>

            <p className="text-lg text-muted leading-relaxed">
              I believe every pixel should have a purpose. My design philosophy is rooted in
              the balance between bold creativity and functional minimalism. I don't just create
              designs — I build{' '}
              <span className="text-white font-semibold">visual legacies.</span>
            </p>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-8 pt-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="space-y-1 group"
                >
                  <h3
                    className="text-3xl md:text-4xl font-black transition-all duration-300"
                    style={{ color: stat.color, filter: `drop-shadow(0 0 12px ${stat.color}80)` }}
                  >
                    {stat.value}
                  </h3>
                  <p className="text-[10px] text-muted uppercase tracking-widest font-bold">{stat.label}</p>
                </motion.div>
              ))}
            </div>

            <button
              onClick={openHireMe}
              className="btn-pill btn-outline flex items-center gap-2 mt-4"
              data-cursor="hire"
            >
              Hire Me Now <ArrowUpRight size={16} />
            </button>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════ SERVICES ═══════════════════ */}
      <section className="py-40 md:py-56 relative overflow-hidden">
        {/* Background gradient bar */}
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: 'linear-gradient(180deg, transparent 0%, rgba(99,102,241,0.04) 50%, transparent 100%)' }} />

        <div className="max-w-7xl mx-auto px-6 md:px-20 relative z-10">
          {/* Heading row */}
          <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8 text-center md:text-left">
            <div className="space-y-5">
              <div className="section-badge mx-auto md:mx-0">
                <Sparkles size={11} /> Expertise
              </div>
              <h2 className="text-5xl md:text-7xl font-black tracking-tighter text-white">MY SERVICES</h2>
            </div>
            <p className="text-muted max-w-sm text-base md:text-lg">
              Delivering high-end design solutions tailored to your unique business needs.
            </p>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="service-card aurora-border group"
              >
                <div
                  className="service-icon"
                  style={{
                    background: `linear-gradient(135deg, ${service.color}20, ${service.color}10)`,
                    borderColor: `${service.color}30`,
                    color: service.color,
                  } as React.CSSProperties}
                >
                  {service.icon}
                </div>
                <h3 className="text-lg font-bold mb-3 text-white">{service.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{service.desc}</p>
                {/* Bottom line glow */}
                <div className="mt-6 h-px w-0 group-hover:w-full transition-all duration-500"
                  style={{ background: `linear-gradient(90deg, ${service.color}, transparent)` }} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Glowing divider */}
      <div className="glow-line mx-auto max-w-7xl" />

      {/* ═══════════════════ PROJECTS ═══════════════════ */}
      <section id="projects" className="py-40 md:py-56 px-6 md:px-20 max-w-7xl mx-auto relative">

        {/* Section glow */}
        <div className="absolute top-1/2 left-0 w-96 h-96 rounded-full blur-[120px] pointer-events-none -z-10"
          style={{ background: 'radial-gradient(circle, rgba(236,72,153,0.1), transparent)' }} />

        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-12 text-center md:text-left">
          <div className="space-y-5">
            <div className="section-badge mx-auto md:mx-0">
              <Sparkles size={11} /> Portfolio
            </div>
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter text-gradient uppercase">
              SELECTED WORKS
            </h2>
          </div>
          <button className="btn-pill btn-primary hidden md:flex items-center gap-2">
            View All <ArrowUpRight size={16} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {projects.map((project: any, i: number) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
          {projects.length === 0 && (
            <div className="col-span-full py-40 text-center glass rounded-[40px]"
              style={{ border: '1px solid rgba(99,102,241,0.15)', boxShadow: '0 0 60px rgba(99,102,241,0.05)' }}>
              <p className="text-muted text-xl mb-8">No masterpieces yet.</p>
              <a href="/admin" className="btn-pill btn-primary">Add Your First Project</a>
            </div>
          )}
        </div>
      </section>

      {/* Glowing divider */}
      <div className="glow-line mx-auto max-w-7xl" />

      {/* ═══════════════════ CONTACT ═══════════════════ */}
      <section id="contact" className="py-40 md:py-64 relative overflow-hidden">
        {/* Radial glow rings */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="contact-glow-ring w-[800px] h-[800px]" style={{ borderColor: 'rgba(99,102,241,0.08)' }} />
          <div className="contact-glow-ring w-[600px] h-[600px] absolute" style={{ borderColor: 'rgba(139,92,246,0.1)', animationDelay: '0.5s' }} />
          <div className="contact-glow-ring w-[400px] h-[400px] absolute" style={{ borderColor: 'rgba(236,72,153,0.12)', animationDelay: '1s' }} />
        </div>

        {/* Background gradient */}
        <div className="absolute inset-0 -z-10"
          style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(99,102,241,0.06) 0%, transparent 70%)' }} />

        <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-12"
          >
            <div className="section-badge mx-auto w-fit">
              <Sparkles size={11} /> Let's Connect
            </div>

            <h2 className="text-6xl md:text-9xl font-black tracking-tighter leading-[0.82] uppercase">
              LET'S CREATE
              <br />
              <motion.span
                className="text-accent-gradient"
                animate={{
                  filter: [
                    'drop-shadow(0 0 20px rgba(99,102,241,0.5))',
                    'drop-shadow(0 0 60px rgba(236,72,153,0.8))',
                    'drop-shadow(0 0 40px rgba(6,182,212,0.6))',
                    'drop-shadow(0 0 20px rgba(99,102,241,0.5))',
                  ]
                }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              >
                THE FUTURE
              </motion.span>
            </h2>

            <p className="text-xl md:text-2xl text-muted max-w-2xl mx-auto leading-relaxed">
              I'm always looking for ambitious projects and creative partnerships.{' '}
              <span className="text-white font-semibold">Let's make something remarkable.</span>
            </p>

            <div className="flex flex-col items-center gap-10 pt-6">
              {/* Email CTA */}
              <button
                onClick={openHireMe}
                className="group relative inline-flex items-center justify-center"
                data-cursor="hire"
              >
                <div className="absolute -inset-8 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.15), transparent)' }} />
                <motion.span
                  className="text-3xl md:text-5xl font-black text-white transition-all duration-300 group-hover:text-accent-gradient"
                  whileHover={{ scale: 1.04 }}
                  style={{ textShadow: '0 0 0 transparent' }}
                >
                  hello@studio.io
                </motion.span>
              </button>

              {/* Social icons */}
              <div className="flex items-center gap-4">
                {[
                  { icon: <Instagram size={20} />, href: '#', color: '#ec4899' },
                  { icon: <Twitter  size={20} />, href: '#', color: '#06b6d4' },
                  { icon: <Github   size={20} />, href: '#', color: '#a855f7' },
                  { icon: <Linkedin size={20} />, href: '#', color: '#6366f1' },
                ].map((social, i) => (
                  <motion.a
                    key={i}
                    href={social.href}
                    whileHover={{ y: -6, scale: 1.1 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                    className="w-14 h-14 glass rounded-full flex items-center justify-center text-white border transition-all duration-300"
                    style={{ borderColor: `${social.color}25` }}
                    onMouseEnter={e => {
                      const el = e.currentTarget
                      el.style.borderColor = `${social.color}70`
                      el.style.boxShadow = `0 0 30px ${social.color}40`
                      el.style.background = `${social.color}15`
                      el.style.color = social.color
                    }}
                    onMouseLeave={e => {
                      const el = e.currentTarget
                      el.style.borderColor = `${social.color}25`
                      el.style.boxShadow = 'none'
                      el.style.background = ''
                      el.style.color = 'white'
                    }}
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Footer */}
        <footer className="mt-40 px-6">
          <div className="max-w-7xl mx-auto pt-12 flex flex-col md:flex-row justify-between items-center gap-6"
            style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
            <p className="text-xs font-bold" style={{ color: 'rgba(255,255,255,0.2)', letterSpacing: '0.1em' }}>
              © 2026 STUDIO. ALL RIGHTS RESERVED.
            </p>
            <div className="flex gap-8">
              <a href="#" className="footer-link">Privacy Policy</a>
              <a href="#" className="footer-link">Terms of Service</a>
            </div>
          </div>
        </footer>
      </section>
    </main>
  )
}
