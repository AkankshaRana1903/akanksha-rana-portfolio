import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { X } from 'lucide-react'
gsap.registerPlugin(ScrollTrigger)

export const asset = (p) => `${import.meta.env.BASE_URL}${p}`

// true / false once the browser knows whether a local file really exists
export function useImage(src) {
  const [ok, setOk] = useState(null)
  useEffect(() => {
    const i = new Image()
    i.onload = () => setOk(true); i.onerror = () => setOk(false); i.src = src
  }, [src])
  return ok
}

export function Heading({ children, sub }) {
  const ref = useRef(null)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.from('.w', { yPercent: 110, stagger: .06, duration: .8, ease: 'power3.out', force3D: true,
        scrollTrigger: { trigger: ref.current, start: 'top 92%', once: true } })
    }, ref)
    return () => ctx.revert()
  }, [])
  return (
    <header ref={ref} className="relative z-10 mb-12 max-w-2xl">
      <h2 className="text-4xl font-bold md:text-6xl" aria-label={children}>
        {children.split(' ').map((w, i) => (
          <span key={i} aria-hidden className="mr-[.25em] inline-block overflow-hidden pb-1 align-top"><span className="w inline-block will-change-transform">{w}</span></span>
        ))}
      </h2>
      {sub && <p className="mt-4 text-lg text-mist">{sub}</p>}
    </header>
  )
}

export function Magnetic({ children }) {
  const x = useSpring(useMotionValue(0), { stiffness: 200, damping: 14 })
  const y = useSpring(useMotionValue(0), { stiffness: 200, damping: 14 })
  const still = useReducedMotion()
  return (
    <motion.span className="inline-block" style={{ x, y }}
      onPointerMove={(e) => { if (still || e.pointerType !== 'mouse') return; const r = e.currentTarget.getBoundingClientRect(); x.set((e.clientX - r.left - r.width / 2) * .25); y.set((e.clientY - r.top - r.height / 2) * .35) }}
      onPointerLeave={() => { x.set(0); y.set(0) }}>{children}</motion.span>
  )
}

export function Tilt({ children, className = '', max = 9 }) {
  const rx = useSpring(useMotionValue(0), { stiffness: 180, damping: 18 })
  const ry = useSpring(useMotionValue(0), { stiffness: 180, damping: 18 })
  const still = useReducedMotion()
  return (
    <motion.div className={`spot ${className}`} style={{ rotateX: rx, rotateY: ry, transformPerspective: 900, transformStyle: 'preserve-3d' }}
      onPointerMove={(e) => {
        const el = e.currentTarget, r = el.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height
        el.style.setProperty('--mx', `${px * 100}%`); el.style.setProperty('--my', `${py * 100}%`)
        if (!still && e.pointerType === 'mouse') { ry.set((px - .5) * max); rx.set((.5 - py) * max) }
      }}
      onPointerLeave={() => { rx.set(0); ry.set(0) }}>{children}</motion.div>
  )
}

export function Reveal({ children, delay = 0, className }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 44, rotateX: -10 }} whileInView={{ opacity: 1, y: 0, rotateX: 0 }} style={{ transformPerspective: 1000 }}
      viewport={{ once: true, margin: '-60px' }} transition={{ duration: .65, delay, ease: [.2, .8, .2, 1] }}>{children}</motion.div>
  )
}

export function Modal({ onClose, label, children }) {
  const ref = useRef(null)
  useEffect(() => {
    const prev = document.activeElement
    document.body.style.overflow = 'hidden'; ref.current.focus()
    const key = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key !== 'Tab') return
      const f = ref.current.querySelectorAll('button, a[href]')
      const first = f[0], last = f[f.length - 1]
      if (e.shiftKey && (document.activeElement === first || document.activeElement === ref.current)) { e.preventDefault(); last.focus() }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
    }
    addEventListener('keydown', key)
    return () => { removeEventListener('keydown', key); document.body.style.overflow = ''; prev?.focus() }
  }, [])
  return (
    <motion.div className="fixed inset-0 z-[70] grid place-items-center bg-black/80 p-4 backdrop-blur-md" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div ref={ref} tabIndex={-1} role="dialog" aria-modal="true" aria-label={label} onClick={(e) => e.stopPropagation()}
        initial={{ scale: .92, y: 30 }} animate={{ scale: 1, y: 0 }} exit={{ scale: .95 }}
        className="relative max-h-[90vh] w-full max-w-2xl overflow-auto rounded-3xl border border-white/10 bg-coal">
        <button onClick={onClose} aria-label="Close" className="icon-btn absolute top-3 right-3 z-10 cursor-pointer bg-black/60"><X size={18} /></button>
        {children}
      </motion.div>
    </motion.div>
  )
}

export const Github = (p) => <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden {...p}><path d="M12 .5C5.6.5.5 5.6.5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.2.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.2c0 .3.2.7.8.6 4.6-1.5 7.9-5.8 7.9-10.9C23.5 5.6 18.4.5 12 .5z"/></svg>
export const Linkedin = (p) => <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden {...p}><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4V21H3zM9.5 9.75h3.8v1.55h.06c.53-.95 1.83-1.95 3.76-1.95 4.02 0 4.76 2.5 4.76 5.75V21h-4v-5.25c0-1.25-.02-2.86-1.86-2.86-1.86 0-2.14 1.36-2.14 2.77V21h-4z"/></svg>
