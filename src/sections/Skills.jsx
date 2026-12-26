import { lazy, Suspense, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Code2, Monitor, Server, Database, Brain, Wrench } from 'lucide-react'
import { skills } from '../data/content'
import Sphere from '../components/Sphere'
import { Heading, Reveal, Tilt } from '../components/ui'

const StackScene = lazy(() => import('../components/Scene'))
const icons = { Frontend: Monitor, Backend: Server, Databases: Database, 'Programming languages': Code2, 'Core concepts': Brain, Tools: Wrench }
const layers = skills.filter((s) => s.layer !== undefined)

export default function Skills() {
  const [active, setActive] = useState(1)
  return (
    <section id="skills" className="relative overflow-hidden bg-coal py-24">
      <div className="wrap relative">
        <Heading sub="Pick a layer of the stack, on the model or with the buttons.">Technical Skills</Heading>
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <Suspense fallback={<div className="h-[380px]" />}><StackScene active={active} onPick={setActive} /></Suspense>
          <div>
            <div className="flex flex-wrap gap-3">
              {layers.map((l) => (
                <button key={l.group} aria-pressed={active === l.layer} onClick={() => setActive(l.layer)} className={`btn ${active === l.layer ? 'btn-main' : 'btn-ghost'}`}>{l.group}</button>
              ))}
            </div>
            <div className="mt-6 min-h-40">
              <AnimatePresence mode="wait">
                <motion.ul key={active} className="flex flex-wrap gap-3" initial="h" animate="s" exit={{ opacity: 0 }} variants={{ s: { transition: { staggerChildren: .06 } } }}>
                  {layers[active].items.map((s) => <motion.li key={s} variants={{ h: { opacity: 0, x: -20 }, s: { opacity: 1, x: 0 } }} className="glass !rounded-xl px-5 py-3 font-display text-lg">{s}</motion.li>)}
                </motion.ul>
              </AnimatePresence>
            </div>
          </div>
        </div>
        <Sphere />
        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skills.map((g, i) => {
            const I = icons[g.group]
            return (
              <Reveal key={g.group} delay={(i % 3) * .08}>
                <Tilt className="glass group h-full p-6">
                  <h3 className="mb-4 flex items-center gap-3 text-xl font-semibold"><I className="text-lilac transition-transform duration-500 group-hover:rotate-[360deg]" />{g.group}</h3>
                  <ul className="flex flex-wrap gap-2">{g.items.map((s) => <li key={s} className="tag transition hover:-translate-y-1 hover:shadow-[0_0_16px_#8b5cf6]">{s}</li>)}</ul>
                </Tilt>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
