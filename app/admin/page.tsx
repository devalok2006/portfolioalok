'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Plus, 
  Trash2, 
  Edit, 
  LogOut, 
  ExternalLink,
  PlusCircle, 
  LayoutDashboard,
  Save,
  Image as ImageIcon,
  Tag as TagIcon,
  X,
  Upload,
  ArrowRight
} from 'lucide-react'
import Image from 'next/image'

interface Project {
  id: string
  title: string
  description: string
  image: string
  tags: string[]
  link?: string | null
}

export default function AdminPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [password, setPassword] = useState('')
  const [projects, setProjects] = useState<Project[]>([])
  const [isEditing, setIsEditing] = useState(false)
  const [currentProject, setCurrentProject] = useState<Partial<Project>>({
    title: '',
    description: '',
    image: '',
    tags: [],
    link: ''
  })
  const [isUploading, setIsUploading] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const auth = localStorage.getItem('portfolio_auth')
    if (auth === 'true') {
      setIsLoggedIn(true)
      fetchProjects()
    } else {
        setIsLoading(false)
    }
  }, [])

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (password === 'admin123') {
      setIsLoggedIn(true)
      localStorage.setItem('portfolio_auth', 'true')
      fetchProjects()
    } else {
      alert('Invalid password')
    }
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    localStorage.removeItem('portfolio_auth')
  }

  const fetchProjects = async () => {
    setIsLoading(true)
    try {
      const res = await fetch('/api/projects')
      const data = await res.json()
      setProjects(data)
    } catch (err) {
      console.error(err)
    } finally {
      setIsLoading(false)
    }
  }

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setIsUploading(true)
    const formData = new FormData()
    formData.append('file', file)

    try {
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData
      })
      const data = await res.json()
      setCurrentProject({ ...currentProject, image: data.url })
    } catch (err) {
      console.error(err)
      alert('Upload failed')
    } finally {
      setIsUploading(false)
    }
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    const method = currentProject.id ? 'PUT' : 'POST'
    const url = currentProject.id ? `/api/projects/${currentProject.id}` : '/api/projects'

    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(currentProject)
      })
      
      if (res.ok) {
        setIsEditing(false)
        setCurrentProject({
          title: '',
          description: '',
          image: '',
          tags: [],
          link: ''
        })
        fetchProjects()
      }
    } catch (err) {
      console.error(err)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this project?')) return
    try {
      await fetch(`/api/projects/${id}`, { method: 'DELETE' })
      fetchProjects()
    } catch (err) {
      console.error(err)
    }
  }

  const editProject = (project: Project) => {
    setCurrentProject(project)
    setIsEditing(true)
  }

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black px-6">
        <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass max-w-md w-full p-10 rounded-[40px] border border-white/5 shadow-2xl"
        >
            <div className="flex items-center gap-4 mb-8">
                <div className="bg-accent/20 p-3 rounded-2xl text-accent">
                    <LayoutDashboard size={28} />
                </div>
                <div>
                   <h1 className="text-2xl font-black text-gradient">Admin Panel</h1>
                   <p className="text-muted text-sm">Welcome back, creative leader.</p>
                </div>
            </div>
            
            <form onSubmit={handleLogin} className="flex flex-col gap-6">
                <div>
                    <label className="block text-sm font-bold opacity-60 mb-2 px-1">Access Key</label>
                    <input 
                        type="password"
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full glass py-4 px-6 rounded-2xl outline-none focus:border-accent/50 transition-all border border-white/5"
                    />
                </div>
                <button 
                    type="submit"
                    className="w-full py-5 bg-accent text-accent-foreground font-black rounded-2xl flex items-center justify-center gap-3 hover:glow transition-all"
                >
                    Login to Dashboard <ArrowRight size={20} />
                </button>
            </form>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen pt-10 pb-20 px-6 md:px-20 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-12">
        <div>
          <h1 className="text-4xl font-black text-gradient leading-tight">Project Dashboard</h1>
          <p className="text-muted">Currently managing {projects.length} works.</p>
        </div>
        <div className="flex gap-4">
            <button 
                onClick={() => { setIsEditing(true); setCurrentProject({ title: '', description: '', image: '', tags: [], link: '' }) }}
                className="flex items-center gap-2 bg-accent text-accent-foreground px-6 py-3 rounded-full font-bold hover:glow transition-all"
            >
                <Plus size={20} /> New Project
            </button>
            <button 
                onClick={handleLogout}
                className="glass px-6 py-3 rounded-full font-bold hover:bg-white/10 transition-all text-sm"
            >
                <LogOut size={16} />
            </button>
        </div>
      </div>

      <AnimatePresence>
        {isEditing && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md flex items-center justify-center p-6"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="glass max-w-2xl w-full p-10 rounded-[40px] relative max-h-[90vh] overflow-y-auto"
            >
              <button 
                onClick={() => setIsEditing(false)}
                className="absolute top-6 right-6 text-muted hover:text-white transition-colors"
                aria-label="Close"
              >
                <X size={24} />
              </button>
              
              <h2 className="text-3xl font-black mb-8 px-1">{currentProject.id ? 'Edit Project' : 'Add New Project'}</h2>
              
              <form onSubmit={handleSave} className="flex flex-col gap-6">
                <div>
                    <label className="block text-sm font-bold opacity-60 mb-2 px-1 text-muted">Title</label>
                    <input 
                    required
                    placeholder="E.g. 3D Web Application"
                    value={currentProject.title}
                    onChange={(e) => setCurrentProject({ ...currentProject, title: e.target.value })}
                    className="w-full glass py-4 px-6 rounded-2xl outline-none focus:border-accent/50 border border-white/5"
                    />
                </div>
                
                <div>
                     <label className="block text-sm font-bold opacity-60 mb-2 px-1 text-muted">Description</label>
                    <textarea 
                    required
                    rows={4}
                    placeholder="Tell us about the project..."
                    value={currentProject.description}
                    onChange={(e) => setCurrentProject({ ...currentProject, description: e.target.value })}
                    className="w-full glass py-4 px-6 rounded-2xl outline-none focus:border-accent/50 border border-white/5 resize-none"
                    ></textarea>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-bold opacity-60 mb-2 px-1 text-muted">Tags (Comma separated)</label>
                        <input 
                        placeholder="Next.js, Three Fiber..."
                        value={currentProject.tags?.join(', ')}
                        onChange={(e) => setCurrentProject({ ...currentProject, tags: e.target.value.split(',').map(s => s.trim()) })}
                        className="w-full glass py-4 px-6 rounded-2xl outline-none focus:border-accent/50 border border-white/5"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-bold opacity-60 mb-2 px-1 text-muted">Project Link (Optional)</label>
                        <input 
                        placeholder="https://github.com/..."
                        value={currentProject.link || ''}
                        onChange={(e) => setCurrentProject({ ...currentProject, link: e.target.value })}
                        className="w-full glass py-4 px-6 rounded-2xl outline-none focus:border-accent/50 border border-white/5"
                        />
                    </div>
                </div>

                <div className="flex flex-col gap-4">
                  <label className="block text-sm font-bold opacity-60 mb-2 px-1 text-muted">Image Cover</label>
                  <label className="cursor-pointer border-2 border-dashed border-white/10 p-10 rounded-3xl flex flex-col items-center gap-4 hover:border-accent/40 transition-all bg-white/5 hover:bg-white/[0.08]">
                    <Upload size={32} className="text-accent" />
                    <div className="text-center">
                        <p className="text-sm font-bold">Click to upload project cover</p>
                        <p className="text-xs text-muted mt-1">Accepts PNG, JPG, WebP</p>
                    </div>
                    <input type="file" className="hidden" onChange={handleFileUpload} />
                    {isUploading && <p className="text-accent text-sm animate-pulse">Uploading...</p>}
                  </label>
                  
                  {currentProject.image && (
                    <div className="relative aspect-video w-full rounded-2xl overflow-hidden mt-4">
                       <Image src={currentProject.image} alt="Preview" fill sizes="(min-width: 768px) 672px, 100vw" className="object-cover" />
                       <button 
                        type="button"
                        onClick={() => setCurrentProject({ ...currentProject, image: '' })}
                        className="absolute top-2 right-2 bg-red-500 p-2 rounded-full text-white hover:scale-110 transition-transform"
                       >
                         <Trash2 size={16} />
                       </button>
                    </div>
                  )}
                </div>

                <button 
                  type="submit"
                  className="w-full py-5 bg-accent text-accent-foreground font-black rounded-2xl flex items-center justify-center gap-3 hover:glow transition-all"
                >
                  <Save size={20} /> Save Project
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {isLoading ? (
          <div className="col-span-full py-20 text-center">
              <div className="w-10 h-10 border-4 border-accent border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-muted">Bringing your masterpieces into view...</p>
          </div>
        ) : projects.map((project) => (
          <motion.div 
            layout
            key={project.id} 
            className="glass rounded-3xl overflow-hidden group hover:border-accent/20 transition-all"
          >
            <div className="relative aspect-video">
               <Image src={project.image} alt={project.title} fill sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className="object-cover opacity-60 group-hover:opacity-100 transition-opacity" />
            </div>
            <div className="p-8">
               <h3 className="text-xl font-bold mb-2">{project.title}</h3>
               <p className="text-sm text-muted line-clamp-2 mb-6 leading-relaxed">{project.description}</p>
               <div className="flex gap-3">
                 <button onClick={() => editProject(project)} className="p-3 glass rounded-xl hover:bg-yellow-500/10 hover:text-yellow-500 transition-all"><Edit size={18} /></button>
                 <button onClick={() => handleDelete(project.id)} className="p-3 glass rounded-xl hover:bg-red-500/10 hover:text-red-500 transition-all"><Trash2 size={18} /></button>
                 {project.link && (
                    <a href={project.link} target="_blank" className="p-3 glass rounded-xl hover:bg-accent/10 hover:text-accent transition-all ml-auto"><ExternalLink size={18} /></a>
                 )}
               </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
