import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Certifications from './components/Certifications'
import Experience from './components/Experience'
import Contact from './components/Contact'
import Footer from './components/Footer'
import BackToTop from './components/BackToTop'
import { useReveal } from './hooks/useReveal'

function App() {
  useReveal()

  return (
    <div className='min-h-screen bg-[var(--color-bg)] text-[var(--color-fg)]'>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Certifications />
        <Experience />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </div>
  )
}

export default App
