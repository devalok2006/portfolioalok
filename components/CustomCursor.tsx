'use client'

import React, { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

const CustomCursor = () => {
  const [cursorType, setCursorType] = useState('')
  const [isVisible, setIsVisible] = useState(false)

  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)

  const ringX = useSpring(cursorX, { damping: 18, stiffness: 200 })
  const ringY = useSpring(cursorY, { damping: 18, stiffness: 200 })

  useEffect(() => {
    const move = (e: MouseEvent) => {
      cursorX.set(e.clientX)
      cursorY.set(e.clientY)
      const target = e.target as HTMLElement
      setCursorType(target.closest('[data-cursor]')?.getAttribute('data-cursor') ?? '')
      setIsVisible(true)
    }
    const leave = () => setIsVisible(false)
    const enter = () => setIsVisible(true)

    window.addEventListener('mousemove', move)
    document.addEventListener('mouseleave', leave)
    document.addEventListener('mouseenter', enter)
    return () => {
      window.removeEventListener('mousemove', move)
      document.removeEventListener('mouseleave', leave)
      document.removeEventListener('mouseenter', enter)
    }
  }, [cursorX, cursorY])

  const ringSize = cursorType ? 90 : 44

  return (
    <div
      className={`pointer-events-none fixed inset-0 z-[9999] transition-opacity duration-300 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
    >
      {/* Main dot */}
      <motion.div
        className="fixed top-0 left-0 rounded-full mix-blend-difference"
        style={{
          width: 8, height: 8,
          x: cursorX, y: cursorY,
          translateX: '-50%', translateY: '-50%',
          background: 'white',
        }}
      />

      {/* Outer chromatic ring */}
      <motion.div
        className="fixed top-0 left-0 rounded-full flex items-center justify-center"
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
          width: ringSize,
          height: ringSize,
          border: cursorType
            ? '1.5px solid rgba(99,102,241,0.7)'
            : '1px solid rgba(255,255,255,0.25)',
          background: cursorType
            ? 'linear-gradient(135deg, rgba(99,102,241,0.15), rgba(236,72,153,0.1))'
            : 'transparent',
          backdropFilter: cursorType ? 'blur(4px)' : 'none',
          boxShadow: cursorType
            ? '0 0 20px rgba(99,102,241,0.4), 0 0 40px rgba(99,102,241,0.15)'
            : 'none',
          transition: 'width 0.3s ease, height 0.3s ease, border 0.3s ease, box-shadow 0.3s ease',
        }}
      >
        {cursorType && (
          <motion.span
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-[9px] font-black uppercase tracking-widest"
            style={{
              background: 'linear-gradient(135deg, #818cf8, #ec4899)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            {cursorType === 'hire' ? 'HIRE ME' : cursorType === 'project' ? 'VIEW' : ''}
          </motion.span>
        )}
      </motion.div>
    </div>
  )
}

export default CustomCursor
