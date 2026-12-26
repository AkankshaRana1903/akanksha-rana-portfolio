import Accent from '../components/Accent'
import { Network, ShieldCheck, Box, Server, Database, Code2, Cloud, Flag, Award } from 'lucide-react'
import { certifications, education } from '../data/content'
import { Heading, Reveal, Tilt } from '../components/ui'

const icons = { network: Network, shield: ShieldCheck, box: Box, server: Server, db: Database, code: Code2, cloud: Cloud, flag: Flag, award: Award }

export function Certifications() {
  return (
    <section id="certifications" className="bg-coal py-24">
      <div className="wrap relative">
        <Accent kind="medal" />
        <Heading>Certifications and Activities</Heading>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {certifications.map((c, i) => {
            const I = icons[c.icon]
            return (
              <li key={c.name}><Reveal delay={(i % 4) * .08} className="h-full">
                <Tilt className="glass group h-full p-6">
                  <I size={32} className="mb-6 text-lilac transition duration-500 group-hover:-translate-y-1 group-hover:scale-125 group-hover:drop-shadow-[0_0_10px_#8b5cf6]" />
                  <h3 className="text-lg font-semibold">{c.name}</h3><p className="mt-1 text-sm text-mist">{c.by}</p>
                </Tilt>
              </Reveal></li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

export function Education() {
  return (
    <section id="education" className="relative py-24">
      <div className="aurora" />
      <div className="wrap relative">
        <Accent kind="cap" />
        <Heading>Education</Heading>
        <ol className="grid gap-8 md:grid-cols-3">
          {education.map((e, i) => (
            <li key={e.school}><Reveal delay={i * .15} className="h-full">
              <div className="relative mb-6 h-px bg-gradient-to-r from-violet to-blue/20"><span className="absolute -top-2 left-0 h-4 w-4 rounded-full bg-lilac shadow-[0_0_18px_5px_rgba(139,92,246,.7)]" /></div>
              <p className="text-mist">{e.when}</p>
              <h3 className="mt-2 text-2xl font-bold">{e.school}</h3>
              <p className="mt-2">{e.level}</p>
              <p className="grad mt-3 font-display text-3xl font-bold">{e.score}</p>
            </Reveal></li>
          ))}
        </ol>
      </div>
    </section>
  )
}
