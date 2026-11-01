import { useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { Navbar } from './components/Navbar.jsx'
import { Footer } from './components/Footer.jsx'
import { ProjectCaseStudy } from './pages/ProjectCaseStudy.jsx'
import { projects } from './data/projects.js'
import { profile } from './data/profile.js'
import { About } from './sections/About.jsx'
import { AdditionalProjects } from './sections/AdditionalProjects.jsx'
import { Contact } from './sections/Contact.jsx'
import { EngineeringFocus } from './sections/EngineeringFocus.jsx'
import { EngineeringNotes } from './sections/EngineeringNotes.jsx'
import { Experience } from './sections/Experience.jsx'
import { FeaturedProjects } from './sections/FeaturedProjects.jsx'
import { Hero } from './sections/Hero.jsx'
import { Skills } from './sections/Skills.jsx'

function getProjectSlug() {
  const match = window.location.hash.match(/^#\/projects\/([^/]+)$/)
  if (!match) return null
  try {
    return decodeURIComponent(match[1])
  } catch {
    return match[1]
  }
}

function App() {
  const [projectSlug, setProjectSlug] = useState(getProjectSlug)

  useEffect(() => {
    const handleHashChange = () => setProjectSlug(getProjectSlug())
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  const selectedProject = projects.find((project) => project.slug === projectSlug)

  useEffect(() => {
    if (projectSlug) {
      window.scrollTo({ top: 0, behavior: 'auto' })
      return
    }
    const targetId = window.location.hash.slice(1)
    if (targetId && !targetId.startsWith('/')) {
      requestAnimationFrame(() => document.getElementById(targetId)?.scrollIntoView())
    }
  }, [projectSlug])

  useEffect(() => {
    const title = selectedProject ? `${selectedProject.name} | ${profile.name}` : `${profile.name} | ${profile.title}`
    const description = selectedProject ? selectedProject.summary : 'AI and machine learning engineer building practical applications with RAG, generative AI, and agentic systems.'
    document.title = title
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', title)
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', description)
    document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', title)
    document.querySelector('meta[name="twitter:description"]')?.setAttribute('content', description)
  }, [selectedProject])

  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      {projectSlug ? (
        selectedProject ? <ProjectCaseStudy project={selectedProject} /> : (
          <main id="main-content" className="container-page min-h-[60vh] py-16 sm:py-24">
            <h1 className="font-display text-3xl font-semibold tracking-tight">Project not found</h1>
            <a className="mt-5 inline-block text-accent underline underline-offset-4" href="#projects">Back to projects</a>
          </main>
        )
      ) : (
        <main id="main-content">
          <Hero />
          <FeaturedProjects />
          <EngineeringFocus />
          <Experience />
          <EngineeringNotes />
          <AdditionalProjects />
          <Skills />
          <About />
          <Contact />
        </main>
      )}
      <Footer />
    </MotionConfig>
  )
}

export default App
