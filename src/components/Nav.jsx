import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { Tilt } from './ui'

export const links = [['about', 'About'], ['skills', 'Skills'], ['experience', 'Experience'], ['projects', 'Projects'], ['certifications', 'Certifications'], ['education', 'Education'], ['gallery', 'Gallery'], ['contact', 'Contact']]

const faces = ['rotateY(0deg)', 'rotateY(90deg)', 'rotateY(180deg)', 'rotateY(-90deg)', 'rotateX(90deg)', 'rotateX(-90deg)']

// spinning 3D monogram
const Cube = () => (
  <span aria-hidden className="cube">
    {faces.map((f) => <span key={f} style={{ transform: `${f} translateZ(17px)` }}>AR</span>)}
  </span>
)

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [current, setCurrent] = useState('')
  const { scrollYProgress } = useScroll()
  useEffect(() => {
    const onScroll = () => {
      let c = ''
      for (const [id] of links) if (document.getElementById(id)?.getBoundingClientRect().top < innerHeight * .4) c = id
      setCurrent(c)
    }
    addEventListener('scroll', onScroll, { passive: true }); onScroll()
    return () => removeEventListener('scroll', onScroll)
  }, [])
  return (
    <motion.nav aria-label="Main" className="fixed inset-x-0 top-3 z-50" initial={{ y: -90, rotateX: -70, opacity: 0 }} animate={{ y: 0, rotateX: 0, opacity: 1 }} transition={{ delay: .7, type: 'spring', stiffness: 90 }} style={{ transformPerspective: 900 }}>
      <Tilt max={4} className="nav-shell mx-auto w-[min(1200px,100%-1.25rem)]">
        <div className="flex h-16 items-center justify-between px-3 lg:px-4">
          <a href="#home" className="flex items-center gap-3 font-display text-lg font-bold xl:text-xl">
            <Cube /><span className="shine">Akanksha Rana</span>
          </a>
          <ul className="hidden text-[13px] font-medium lg:flex xl:gap-1 xl:text-sm">
            {links.map(([id, l]) => (
              <li key={id} className="relative">
                {current === id && <motion.span layoutId="nav" className="absolute inset-0 rounded-full bg-gradient-to-r from-violet to-blue shadow-[0_0_22px_rgba(139,92,246,.8)]" transition={{ type: 'spring', stiffness: 350, damping: 30 }} />}
                <a href={`#${id}`} aria-label={l} aria-current={current === id ? 'true' : undefined} className={`flip relative block px-2 py-2 xl:px-3 ${current === id ? 'text-white' : 'text-mist'}`}>
                  <span aria-hidden data-text={l}>{l}</span>
                </a>
              </li>
            ))}
          </ul>
          <button className="icon-btn cursor-pointer lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">{open ? <X size={18} /> : <Menu size={18} />}</button>
        </div>
        <AnimatePresence>
          {open && (
            <motion.ul initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden px-4 lg:hidden">
              {links.map(([id, l], i) => (
                <motion.li key={id} initial={{ rotateX: -90, opacity: 0 }} animate={{ rotateX: 0, opacity: 1 }} transition={{ delay: i * .04 }}>
                  <a className="block py-3" href={`#${id}`} onClick={() => setOpen(false)}>{l}</a>
                </motion.li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
        <motion.div style={{ scaleX: scrollYProgress }} className="mx-6 h-0.5 origin-left rounded bg-gradient-to-r from-[#c084fc] to-blue" />
      </Tilt>
    </motion.nav>
  )
}
