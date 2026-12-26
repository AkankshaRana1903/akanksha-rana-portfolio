import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Nav from './components/Nav'
import { Cursor } from './components/Background'
import { asset } from './components/ui'
import { profile } from './data/content'
import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Experience from './sections/Experience'
import Projects from './sections/Projects'
import { Certifications, Education } from './sections/Credentials'
import Gallery from './sections/Gallery'
import Contact, { Footer } from './sections/Contact'

export default function App() {
  const [toast, setToast] = useState('')
  // Downloads only a real PDF; says so plainly if none has been added yet.
  async function resume() {
    try {
      const r = await fetch(asset(profile.resume))
      const blob = await r.blob()
      if (!r.ok || (await blob.slice(0, 4).text()) !== '%PDF') throw new Error()
      const a = document.createElement('a')
      a.href = URL.createObjectURL(blob); a.download = 'Akanksha Rana Resume.pdf'; a.click()
      setTimeout(() => URL.revokeObjectURL(a.href), 1000)
    } catch {
      setToast(`The resume could not be downloaded here. Email ${profile.email} to request it.`)
      setTimeout(() => setToast(''), 6000)
    }
  }
  return (
    <>
      <motion.div aria-hidden className="pointer-events-none fixed inset-0 z-[80] bg-gradient-to-b from-violet to-ink" initial={{ y: 0 }} animate={{ y: '-100%' }} transition={{ duration: .9, ease: [.8, 0, .2, 1] }} />
      <a href="#about" className="sr-only focus:not-sr-only focus:fixed focus:z-[90] focus:bg-coal focus:p-3">Skip to content</a>
      <Cursor />
      <Nav />
      <main>
        <Hero onResume={resume} />
        <About /><Skills /><Experience /><Projects /><Certifications /><Education /><Gallery /><Contact />
      </main>
      <Footer />
      <AnimatePresence>
        {toast && <motion.div role="status" initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-x-4 bottom-4 z-[75] mx-auto max-w-md rounded-2xl border border-violet/50 bg-coal p-4 text-center">{toast}</motion.div>}
      </AnimatePresence>
    </>
  )
}
