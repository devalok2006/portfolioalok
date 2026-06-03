'use client'

import React, { Suspense, useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import {
  OrbitControls, Sphere, MeshDistortMaterial,
  Float, Stars, Torus, MeshWobbleMaterial
} from '@react-three/drei'
import { motion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'
import * as THREE from 'three'
import { useModal } from './Providers'

// ── Chromatic Spinning Torus Ring ──────────────────────────
const ChromaticTorus = ({ args, position, color, speed = 1, rx = 0.3, ry = 0.2 }: any) => {
  const ref = useRef<THREE.Mesh>(null)
  useFrame((state) => {
    if (!ref.current) return
    ref.current.rotation.x = state.clock.elapsedTime * rx
    ref.current.rotation.y = state.clock.elapsedTime * ry
    // Animate emissive intensity for pulsing glow
    const mat = ref.current.material as THREE.MeshStandardMaterial
    mat.emissiveIntensity = 0.5 + Math.sin(state.clock.elapsedTime * speed) * 0.3
  })
  return (
    <Torus ref={ref} args={args} position={position}>
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.5}
        wireframe
        opacity={0.5}
        transparent
      />
    </Torus>
  )
}

// ── Floating Dodecahedron ──────────────────────────────────
const FloatingGem = ({ position, color }: { position: [number, number, number]; color: string }) => {
  const ref = useRef<THREE.Mesh>(null)
  useFrame((state) => {
    if (!ref.current) return
    ref.current.rotation.x = state.clock.elapsedTime * 0.4
    ref.current.rotation.z = state.clock.elapsedTime * 0.2
  })
  return (
    <mesh ref={ref} position={position}>
      <dodecahedronGeometry args={[0.6, 0]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.8}
        metalness={0.9}
        roughness={0.1}
        opacity={0.6}
        transparent
      />
    </mesh>
  )
}

// ── Grid of tiny stars / particles ────────────────────────
const ParticleField = () => {
  const points = useRef<THREE.Points>(null)
  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry()
    const count = 600
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count * 3; i++) pos[i] = (Math.random() - 0.5) * 30
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    return g
  }, [])
  useFrame((state) => {
    if (points.current) points.current.rotation.y = state.clock.elapsedTime * 0.04
  })
  return (
    <points ref={points} geometry={geo}>
      <pointsMaterial size={0.05} color="#a5b4fc" transparent opacity={0.6} />
    </points>
  )
}

// ── Main 3D Scene ──────────────────────────────────────────
const Scene = () => {
  return (
    <Canvas camera={{ position: [0, 0, 10], fov: 50 }} className="h-full w-full">
      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 8, 5]} intensity={1.2} color="#ffffff" />
      <pointLight position={[-6, -4, -4]} intensity={4} color="#6366f1" />
      <pointLight position={[6,  4,  6]} intensity={3} color="#ec4899" />
      <pointLight position={[0,  6, -6]} intensity={3} color="#06b6d4" />

      {/* Stars background */}
      <Stars radius={120} depth={60} count={3000} factor={4} saturation={0.5} fade speed={0.3} />

      {/* Central distorted sphere */}
      <Float speed={2} rotationIntensity={0.6} floatIntensity={1.5}>
        <Sphere args={[2, 128, 256]} scale={1}>
          <MeshDistortMaterial
            color="#6366f1"
            attach="material"
            distort={0.55}
            speed={2}
            roughness={0.05}
            metalness={0.9}
            emissive="#3730a3"
            emissiveIntensity={0.4}
          />
        </Sphere>
      </Float>

      {/* Accent wobble sphere */}
      <Float speed={1.5} rotationIntensity={1} floatIntensity={1} position={[5, 1, -3]}>
        <Sphere args={[0.8, 64, 64]}>
          <MeshWobbleMaterial
            color="#ec4899"
            factor={0.6}
            speed={1.5}
            metalness={0.8}
            roughness={0.1}
            emissive="#9d174d"
            emissiveIntensity={0.5}
          />
        </Sphere>
      </Float>

      {/* Cyan wobble sphere */}
      <Float speed={2.5} rotationIntensity={0.8} floatIntensity={2} position={[-5, -1, -2]}>
        <Sphere args={[0.6, 64, 64]}>
          <MeshWobbleMaterial
            color="#06b6d4"
            factor={0.8}
            speed={2}
            metalness={0.9}
            roughness={0.05}
            emissive="#0e7490"
            emissiveIntensity={0.6}
          />
        </Sphere>
      </Float>

      {/* Multi-ring chromatic tori */}
      <ChromaticTorus args={[3.8, 0.06, 16, 120]} position={[0, 0, 0]}  color="#6366f1" rx={0.15} ry={0.25} speed={1.2} />
      <ChromaticTorus args={[4.6, 0.04, 16, 120]} position={[0, 0, 0]}  color="#a855f7" rx={-0.2} ry={0.15} speed={0.8} />
      <ChromaticTorus args={[5.4, 0.03, 16, 120]} position={[0, 0, 0]}  color="#ec4899" rx={0.1}  ry={-0.3} speed={0.5} />

      {/* Floating gems */}
      <FloatingGem position={[ 3.5, 2.5, -1]} color="#a855f7" />
      <FloatingGem position={[-3.5,-2,  -2]} color="#06b6d4" />
      <FloatingGem position={[ 2, -3, -1]}   color="#ec4899" />

      {/* Particle cloud */}
      <ParticleField />

      <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.4} enablePan={false} />
    </Canvas>
  )
}

// ── Hero Component ─────────────────────────────────────────
const Hero = () => {
  const { openHireMe } = useModal()

  const words = ['CREATIVE', 'DESIGNER']

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-black">

      {/* ── Animated Gradient Orbs ── */}
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
        {/* Grid mesh overlay */}
        <div className="grid-mesh absolute inset-0" />
      </div>

      {/* ── 3D WebGL Scene ── */}
      <div className="absolute inset-0 z-0 opacity-70">
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </div>

      {/* ── Radial vignette to keep text readable ── */}
      <div
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 70% 70% at 50% 50%, transparent 30%, rgba(0,0,0,0.8) 100%)'
        }}
      />

      {/* ── Hero Content ── */}
      <div className="relative z-20 container mx-auto px-6 flex flex-col items-center text-center">

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="section-badge mb-10 shimmer"
        >
          <Sparkles size={12} />
          Available for freelance projects
        </motion.div>

        {/* Headline */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-6xl"
        >
          <h1 className="text-7xl md:text-9xl lg:text-[11rem] font-black leading-[0.82] tracking-tighter mb-6">
            <motion.span
              className="text-gradient block"
              animate={{ filter: ['drop-shadow(0 0 20px rgba(165,180,252,0.3))', 'drop-shadow(0 0 60px rgba(165,180,252,0.7))', 'drop-shadow(0 0 20px rgba(165,180,252,0.3))'] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            >
              CREATIVE
            </motion.span>
            <motion.span
              className="text-accent-gradient block"
              animate={{ filter: ['drop-shadow(0 0 20px rgba(99,102,241,0.5))', 'drop-shadow(0 0 80px rgba(236,72,153,0.8))', 'drop-shadow(0 0 20px rgba(99,102,241,0.5))'] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
            >
              DESIGNER
            </motion.span>
          </h1>

          {/* Sub-headline */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 1 }}
            className="text-lg md:text-2xl text-muted max-w-2xl mx-auto mb-14 leading-relaxed"
          >
            Crafting high-end digital experiences and visual identities.{' '}
            <span className="text-white font-semibold">Minimal aesthetics, maximum impact.</span>
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-5"
          >
            <a
              href="#projects"
              className="btn-pill btn-primary text-base flex items-center gap-3 px-10 group"
              data-cursor="project"
            >
              View My Work
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <button
              onClick={openHireMe}
              className="btn-pill btn-outline text-base px-10"
              data-cursor="hire"
            >
              Get in Touch
            </button>
          </motion.div>
        </motion.div>

        {/* Floating stat pills */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.8 }}
          className="flex flex-wrap items-center justify-center gap-4 mt-20"
        >
          {[
            { val: '5+', label: 'Yrs Exp', color: '#6366f1' },
            { val: '120+', label: 'Projects', color: '#a855f7' },
            { val: '80+', label: 'Clients', color: '#ec4899' },
          ].map((s, i) => (
            <motion.div
              key={i}
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3, delay: i * 0.4, repeat: Infinity, ease: 'easeInOut' }}
              className="glass px-6 py-3 rounded-2xl flex items-center gap-3 border"
              style={{ borderColor: `${s.color}30` }}
            >
              <span className="text-2xl font-black" style={{ color: s.color, filter: `drop-shadow(0 0 10px ${s.color})` }}>{s.val}</span>
              <span className="text-xs text-muted uppercase tracking-widest font-bold">{s.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* ── Scroll Indicator ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20"
      >
        <span className="text-[9px] uppercase tracking-[0.4em] text-muted font-bold">Scroll</span>
        <div className="w-px h-14 bg-gradient-to-b from-transparent via-accent to-transparent relative overflow-hidden">
          <motion.div
            animate={{ y: [0, 56, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-0 left-0 w-full h-1/3"
            style={{ background: 'linear-gradient(to bottom, transparent, #6366f1, #ec4899)' }}
          />
        </div>
      </motion.div>
    </section>
  )
}

export default Hero
