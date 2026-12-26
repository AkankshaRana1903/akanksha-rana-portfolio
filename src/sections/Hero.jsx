import { lazy, Suspense, useEffect, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, Download } from 'lucide-react'
import { profile, roles } from '../data/content'
import { VideoBg } from '../components/Background'
import { Magnetic, Tilt, asset, useImage } from '../components/ui'
import Socials from '../components/Socials'

const HeroScene = lazy(() => import('../components/Scene').then((m) => ({ default: m.HeroScene })))

function Typing() {
  const still = useReducedMotion()
  const [s, set] = useState({ i: 0, n: 0, del: false })
  useEffect(() => {
    if (still) return
    const word = roles[s.i]
    const t = setTimeout(() => {
      if (!s.del && s.n === word.length) set({ ...s, del: true })
      else if (s.del && s.n === 0) set({ i: (s.i + 1) % roles.length, n: 0, del: false })
      else set({ ...s, n: s.n + (s.del ? -1 : 1) })
    }, !s.del && s.n === word.length ? 1500 : s.del ? 35 : 75)
    return () => clearTimeout(t)
  }, [s, still])
  return (
    <p className="font-display text-xl text-lilac md:text-2xl">
      <span className="sr-only">{roles.join(', ')}</span>
      <span aria-hidden>{still ? roles[0] : roles[s.i].slice(0, s.n)}<span className="ml-1 inline-block h-[1em] w-0.5 animate-pulse bg-blue align-middle" /></span>
    </p>
  )
}

const chips = [['React', 'top-[6%] -left-2'], ['Node.js', 'top-[22%] -right-4'], ['Java', 'bottom-[24%] -left-6'], ['C#', 'bottom-[6%] right-2'], ['{ }', '-top-5 right-[24%]'], ['SQL', '-bottom-4 left-[20%]']]

function Portrait() {
  const src = asset(profile.photo)
  const has = useImage(src)
  return (
    <Tilt max={24} className="relative mx-auto aspect-square w-[min(340px,76vw)] rounded-full before:!hidden md:w-[400px]">
      <svg aria-hidden viewBox="0 0 120 120" className="pointer-events-none absolute -inset-[10%] h-[120%] w-[120%] overflow-visible" style={{ transform: 'translateZ(40px)' }} fill="none">
        {[[60, 92, 62, 15, -8], [60, 96, 54, 12, 9]].map(([cx, cy, rx, ry, r], k) => (
          <g key={k} transform={`rotate(${r} ${cx} ${cy})`}>
            <path d={`M ${cx - rx} ${cy} A ${rx} ${ry} 0 0 0 ${cx + rx} ${cy}`} stroke="#8b5cf6" strokeWidth=".5" opacity=".7" />
            <path d={`M ${cx - rx} ${cy} A ${rx} ${ry} 0 0 0 ${cx + rx} ${cy}`} stroke="#93c5fd" strokeWidth="1.2" strokeLinecap="round" pathLength="100" strokeDasharray="14 86" style={{ animation: `dash ${3 + k}s linear infinite` }} />
          </g>
        ))}
      </svg>
      <div className="ring absolute -inset-3 rounded-full opacity-70 blur-2xl" />
      <div className="ring absolute inset-0 rounded-full p-1">
        <div className="grid h-full w-full place-items-center overflow-hidden rounded-full bg-coal">
          {has ? <img src={src} alt="Akanksha Rana" className="h-full w-full object-cover" /> : <span className="grad font-display text-8xl font-bold" role="img" aria-label="Akanksha Rana monogram">AR</span>}
        </div>
      </div>
      {chips.map(([t, pos], i) => (
        <span key={t} aria-hidden className={`glass absolute ${pos} !rounded-full px-4 py-1.5 text-sm font-semibold`} style={{ animation: `float ${4 + (i % 3)}s ease-in-out ${-i}s infinite` }}>{t}</span>
      ))}
    </Tilt>
  )
}

export default function Hero({ onResume }) {
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 800], [0, 140])
  const fade = useTransform(scrollY, [0, 700], [1, .2])
  const line = (text, d, cls = '') => (
    <span className="block overflow-hidden pb-2"><motion.span className={`block ${cls}`} initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ delay: d, duration: .9, ease: [.2, .8, .2, 1] }}>{text}</motion.span></span>
  )
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16">
      <VideoBg opacity={.7} />
      <Suspense fallback={null}><HeroScene /></Suspense>
      <motion.div style={{ y, opacity: fade }} className="wrap relative grid items-center gap-14 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-3 text-lg"><strong>Akanksha Rana</strong>, Full Stack Developer</motion.p>
          <h1 className="text-[clamp(2.3rem,4.7vw,4.1rem)] font-extrabold" aria-label="Building Digital Experiences That Make an Impact.">
            <span aria-hidden>{line('Building Digital', .1)}{line('Experiences That', .22)}{line('Make an Impact.', .34, 'grad')}</span>
          </h1>
          <div className="mt-4"><Typing /></div>
          <p className="mt-4 max-w-xl text-mist">I'm a Full Stack Developer passionate about building responsive applications, scalable backend systems and interactive digital experiences.</p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Magnetic><a href="#projects" className="btn btn-main">Explore My Work <ArrowDown size={17} /></a></Magnetic>
            <Magnetic><button onClick={onResume} className="btn btn-ghost">Download Resume <Download size={17} /></button></Magnetic>
          </div>
          <div className="mt-8"><Socials /></div>
        </div>
        <Portrait />
      </motion.div>
    </section>
  )
}
