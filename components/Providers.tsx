'use client'

import React, { createContext, useContext, useState } from 'react'
import HireMeModal from './HireMeModal'

interface ModalContextType {
  isHireMeOpen: boolean
  openHireMe: () => void
  closeHireMe: () => void
}

const ModalContext = createContext<ModalContextType | undefined>(undefined)

export const ModalProvider = ({ children }: { children: React.ReactNode }) => {
  const [isHireMeOpen, setIsHireMeOpen] = useState(false)

  const openHireMe = () => setIsHireMeOpen(true)
  const closeHireMe = () => setIsHireMeOpen(false)

  return (
    <ModalContext.Provider value={{ isHireMeOpen, openHireMe, closeHireMe }}>
      {children}
      <HireMeModal isOpen={isHireMeOpen} onClose={closeHireMe} />
    </ModalContext.Provider>
  )
}

export const useModal = () => {
  const context = useContext(ModalContext)
  if (!context) throw new Error('useModal must be used within a ModalProvider')
  return context
}
