import Accent from '../components/Accent'
import { Briefcase, GraduationCap, Layers, Binary } from 'lucide-react'
import { about, softSkills } from '../data/content'
import { Heading, Reveal, Tilt, asset, useImage } from '../components/ui'

const cards = [
  [Briefcase, 'Internship', 'Completed .NET internship at TechRyde'],
  [GraduationCap, 'Studying', 'Chitkara University, CGPA 8.48'],
  [Layers, 'Building', 'Full-stack apps and REST APIs'],
  [Binary, 'Foundation', 'DSA and object-oriented programming'],
]

export default function About() {
  const src = asset('about.jpg')
  const has = useImage(src)
  return (
    <section id="about" className="relative py-24">
      <div className="aurora" />
      <div className="wrap relative">
        <Accent kind="atom" />
        <Heading>A Little About Me</Heading>
        <div className="grid gap-12 lg:grid-cols-[320px_1fr]">
          <Reveal>
            <Tilt className="glass aspect-[4/5] w-full max-w-xs p-3">
              <div className="grid h-full place-items-center overflow-hidden rounded-2xl bg-gradient-to-br from-violet/30 to-blue/20">
                {has ? <img loading="lazy" src={src} alt="Akanksha Rana" className="h-full w-full object-cover" /> : <span className="grad font-display text-6xl font-bold">AR</span>}
              </div>
            </Tilt>
          </Reveal>
          <div>
            <div className="max-w-2xl space-y-4 text-lg text-mist">{about.map((p, i) => <Reveal key={i} delay={i * .08}><p>{p}</p></Reveal>)}</div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {cards.map(([I, t, d], i) => (
                <Reveal key={t} delay={i * .07}>
                  <Tilt className="glass flex h-full items-center gap-4 p-5">
                    <I className="shrink-0 text-lilac" />
                    <div><h3 className="font-semibold">{t}</h3><p className="text-sm text-mist">{d}</p></div>
                  </Tilt>
                </Reveal>
              ))}
            </div>
            <ul aria-label="Soft skills" className="mt-6 flex flex-wrap gap-2">{softSkills.map((s) => <li key={s} className="tag">{s}</li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  )
}
