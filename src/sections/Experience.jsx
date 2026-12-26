import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import Accent from '../components/Accent'
import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { experience as x } from '../data/content'
import { Heading, Modal, Reveal, Tilt, asset } from '../components/ui'

export default function Experience() {
  const ref = useRef(null)
  const [open, setOpen] = useState(false)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 65%'] })
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 20 })
  return (
    <section id="experience" className="relative py-24">
      <div className="aurora" />
      <div className="wrap relative">
        <Accent kind="tickets" />
        <Heading>Professional Experience</Heading>
        <div className="mb-12 grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
          <Reveal>
          <div>
            <h3 className="text-3xl font-bold">{x.role}</h3>
            <p className="text-lg text-lilac">{x.company}</p>
            <p className="text-mist">{x.duration}</p>
            <p className="mt-3">Project: {x.project}</p>
            <ul className="mt-3 flex flex-wrap gap-2">{x.stack.map((s) => <li className="tag" key={s}>{s}</li>)}</ul>
          </div>
        </Reveal>
          <Reveal delay={.15}>
            <Tilt max={18} className="glass p-3 shadow-[0_30px_80px_rgba(124,58,237,.35)]">
              <button onClick={() => setOpen(true)} className="block w-full cursor-zoom-in" aria-label="Enlarge internship certificate" style={{ transform: 'translateZ(45px)' }}>
                <img loading="lazy" src={asset('certificate.jpg')} alt="TechRyde internship completion certificate, .NET Development, 2 months" className="w-full rounded-xl" />
              </button>
              <p className="pt-3 text-center text-sm text-mist">Internship completion certificate</p>
            </Tilt>
          </Reveal>
        </div>
        <div ref={ref} className="relative pl-10">
          <div className="absolute top-0 bottom-0 left-2 w-px bg-white/10" />
          <motion.div style={{ scaleY }} className="absolute top-0 bottom-0 left-[7px] w-[3px] origin-top rounded bg-gradient-to-b from-violet to-blue shadow-[0_0_18px_#8b5cf6]" />
          <div className="space-y-6">
            {x.areas.map((a) => (
              <Reveal key={a.title} className="relative">
                <motion.span initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} className="absolute top-7 -left-[39px] h-4 w-4 rounded-full bg-lilac shadow-[0_0_20px_6px_rgba(139,92,246,.7)]" />
                <Tilt max={4} className="glass max-w-3xl p-6">
                  <h4 className="mb-3 font-display text-xl font-semibold">{a.title}</h4>
                  <ul className="list-disc space-y-2 pl-5 text-mist marker:text-violet">{a.points.map((p) => <li key={p}>{p}</li>)}</ul>
                </Tilt>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
      <AnimatePresence>
        {open && <Modal key="c" label="Internship certificate" onClose={() => setOpen(false)}><img src={asset('certificate.jpg')} alt="TechRyde internship completion certificate" className="w-full" /></Modal>}
      </AnimatePresence>
    </section>
  )
}
