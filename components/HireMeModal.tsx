'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Check, Send, ArrowRight, ArrowLeft } from 'lucide-react'

interface HireMeModalProps {
  isOpen: boolean
  onClose: () => void
}

const HireMeModal = ({ isOpen, onClose }: HireMeModalProps) => {
  const [step, setStep] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: 'Brand Identity',
    budget: '$1k - $3k',
    message: ''
  })

  const services = ['Brand Identity', 'UI/UX Design', 'Illustration', 'Motion Graphics']
  const budgets = ['$1k - $3k', '$3k - $5k', '$10k+', 'Flexible']

  const handleNext = () => setStep(step + 1)
  const handleBack = () => setStep(step - 1)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000))
    setIsSubmitting(false)
    setIsSuccess(true)
  }

  const resetForm = () => {
    setStep(1)
    setIsSuccess(false)
    onClose()
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-[100]"
          />

          {/* Modal Container */}
          <div className="fixed inset-0 flex items-center justify-center pointer-events-none z-[101] p-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-card w-full max-w-xl rounded-[40px] border border-white/10 overflow-hidden pointer-events-auto relative shadow-2xl"
            >
              <button 
                onClick={onClose}
                className="absolute top-8 right-8 p-2 hover:bg-white/5 rounded-full transition-colors z-10"
              >
                <X size={24} />
              </button>

              <div className="p-10 md:p-14">
                {!isSuccess ? (
                  <form onSubmit={handleSubmit}>
                    {/* Header */}
                    <div className="mb-10">
                      <p className="text-accent text-xs font-black uppercase tracking-widest mb-4">Step {step} of 3</p>
                      <h2 className="text-4xl font-black tracking-tighter uppercase">
                        {step === 1 && "The Basics"}
                        {step === 2 && "The Vision"}
                        {step === 3 && "The Message"}
                      </h2>
                    </div>

                    {/* Step 1: Name & Email */}
                    {step === 1 && (
                      <motion.div 
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="space-y-6"
                      >
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-1">Your Name</label>
                          <input 
                            required
                            type="text" 
                            placeholder="John Doe"
                            className="w-full bg-white/5 border border-white/10 p-5 rounded-2xl focus:border-accent outline-none transition-all placeholder:text-white/20"
                            value={formData.name}
                            onChange={(e) => setFormData({...formData, name: e.target.value})}
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-1">Email Address</label>
                          <input 
                            required
                            type="email" 
                            placeholder="hello@example.com"
                            className="w-full bg-white/5 border border-white/10 p-5 rounded-2xl focus:border-accent outline-none transition-all placeholder:text-white/20"
                            value={formData.email}
                            onChange={(e) => setFormData({...formData, email: e.target.value})}
                          />
                        </div>
                      </motion.div>
                    )}

                    {/* Step 2: Service & Budget */}
                    {step === 2 && (
                      <motion.div 
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="space-y-8"
                      >
                        <div className="space-y-4">
                          <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-1">I need help with</label>
                          <div className="grid grid-cols-2 gap-3">
                            {services.map((s) => (
                              <button
                                key={s}
                                type="button"
                                onClick={() => setFormData({...formData, service: s})}
                                className={`p-4 rounded-xl text-xs font-bold transition-all border ${formData.service === s ? 'bg-accent border-accent text-white' : 'bg-white/5 border-white/10 hover:border-white/30'}`}
                              >
                                {s}
                              </button>
                            ))}
                          </div>
                        </div>
                        <div className="space-y-4">
                          <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-1">Estimated Budget</label>
                          <div className="grid grid-cols-2 gap-3">
                            {budgets.map((b) => (
                              <button
                                key={b}
                                type="button"
                                onClick={() => setFormData({...formData, budget: b})}
                                className={`p-4 rounded-xl text-xs font-bold transition-all border ${formData.budget === b ? 'bg-accent border-accent text-white' : 'bg-white/5 border-white/10 hover:border-white/30'}`}
                              >
                                {b}
                              </button>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {/* Step 3: Message */}
                    {step === 3 && (
                      <motion.div 
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="space-y-6"
                      >
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-1">About the project</label>
                          <textarea 
                            required
                            rows={4}
                            placeholder="Tell me more about your ideas..."
                            className="w-full bg-white/5 border border-white/10 p-5 rounded-2xl focus:border-accent outline-none transition-all placeholder:text-white/20 resize-none"
                            value={formData.message}
                            onChange={(e) => setFormData({...formData, message: e.target.value})}
                          />
                        </div>
                      </motion.div>
                    )}

                    {/* Actions */}
                    <div className="flex gap-4 mt-12">
                      {step > 1 && (
                        <button
                          type="button"
                          onClick={handleBack}
                          className="p-5 glass rounded-2xl border border-white/10 hover:bg-white/5 transition-colors"
                        >
                          <ArrowLeft size={24} />
                        </button>
                      )}
                      
                      {step < 3 ? (
                        <button
                          type="button"
                          onClick={handleNext}
                          className="flex-1 bg-white text-black font-black uppercase tracking-tighter py-5 rounded-2xl flex items-center justify-center gap-2 hover:bg-accent hover:text-white transition-all"
                        >
                          Continue <ArrowRight size={20} />
                        </button>
                      ) : (
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="flex-1 bg-accent text-white font-black uppercase tracking-tighter py-5 rounded-2xl flex items-center justify-center gap-2 hover:opacity-90 transition-all disabled:opacity-50"
                        >
                          {isSubmitting ? "Sending..." : "Send Request"} 
                          <Send size={20} />
                        </button>
                      )}
                    </div>
                  </form>
                ) : (
                  <motion.div 
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-center py-20"
                  >
                    <div className="w-24 h-24 bg-accent/20 text-accent rounded-full flex items-center justify-center mx-auto mb-8">
                      <Check size={48} strokeWidth={3} />
                    </div>
                    <h3 className="text-4xl font-black tracking-tighter uppercase mb-4">Request Sent!</h3>
                    <p className="text-muted mb-12">Thanks for reaching out! I'll get back to you within 24 hours.</p>
                    <button 
                      onClick={resetForm}
                      className="btn-pill btn-primary w-full"
                    >
                      Got it
                    </button>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  )
}

export default HireMeModal
