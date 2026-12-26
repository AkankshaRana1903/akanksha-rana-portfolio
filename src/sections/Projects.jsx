import Accent from '../components/Accent'
import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import { projects } from '../data/content'
import { Github, Heading, Modal, Reveal, Tilt } from '../components/ui'
import Preview from '../components/Preview'
import { VideoBg } from '../components/Background'

const Links = ({ p }) => (<>
  {p.repo && <a className="btn btn-ghost" href={p.repo} target="_blank" rel="noreferrer"><Github />GitHub</a>}
  {p.demo && <a className="btn btn-ghost" href={p.demo} target="_blank" rel="noreferrer"><ExternalLink size={16} />Live Demo</a>}
</>)

export default function Projects() {
  const [open, setOpen] = useState(null)
  return (
    <section id="projects" className="relative py-28">
      <VideoBg opacity={.25} />
      <div className="wrap relative">
        <Accent kind="cubes" />
        <Heading sub="Four full-stack applications, each with authentication, APIs and a database behind it.">Featured Projects</Heading>
        <div className="grid gap-8 md:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.id} delay={(i % 2) * .1}>
              <Tilt className="glass flex h-full flex-col">
                <div className="overflow-hidden rounded-t-[22px]" style={{ transform: 'translateZ(20px)' }}><Preview id={p.id} name={p.name} /></div>
                <div className="flex flex-1 flex-col p-6" style={{ transform: 'translateZ(35px)' }}>
                  <h3 className="text-2xl font-bold">{p.name}</h3>
                  <p className="text-lilac">{p.kind}</p>
                  <p className="mt-3 text-mist">{p.summary}</p>
                  <ul className="mt-4 mb-6 flex flex-wrap gap-2">{p.stack.map((s) => <li className="tag" key={s}>{s}</li>)}</ul>
                  <div className="mt-auto flex flex-wrap gap-3"><button className="btn btn-main" onClick={() => setOpen(p)} aria-label={`View details of ${p.name}`}>View Details</button><Links p={p} /></div>
                </div>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <Modal key="m" label={open.name} onClose={() => setOpen(null)}>
            <Preview id={open.id} name={open.name} />
            <div className="p-7">
              <h3 className="text-3xl font-bold">{open.name}</h3><p className="text-lilac">{open.kind}</p>
              <ul className="mt-5 list-disc space-y-2 pl-5 text-mist marker:text-violet">{open.points.map((x) => <li key={x}>{x}</li>)}</ul>
              <ul className="mt-5 flex flex-wrap gap-2">{open.stack.map((s) => <li className="tag" key={s}>{s}</li>)}</ul>
              <div className="mt-6 flex gap-3"><Links p={open} /></div>
            </div>
          </Modal>
        )}
      </AnimatePresence>
    </section>
  )
}
