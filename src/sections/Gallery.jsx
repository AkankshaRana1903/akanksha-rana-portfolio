import Accent from '../components/Accent'
import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { photos } from '../data/content'
import { Heading, Modal, Tilt, asset } from '../components/ui'

export default function Gallery() {
  const [status, setStatus] = useState({})
  const [open, setOpen] = useState(null)
  useEffect(() => {
    photos.forEach((p) => {
      const i = new Image()
      i.onload = () => setStatus((s) => ({ ...s, [p.src]: true }))
      i.src = asset(p.src)
    })
  }, [])
  const real = photos.filter((p) => status[p.src])
  const step = useCallback((d) => setOpen((o) => (o + d + real.length) % real.length), [real.length])
  useEffect(() => {
    if (open === null) return
    const k = (e) => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1) }
    addEventListener('keydown', k); return () => removeEventListener('keydown', k)
  }, [open, step])
  return (
    <section id="gallery" className="bg-coal py-24">
      <div className="wrap relative">
        <Accent kind="frames" />
        <Heading sub="Life away from the editor. Select a photo to view it in full.">Beyond the Code</Heading>
        <div className={real.length < 3 ? 'mx-auto flex max-w-2xl justify-center gap-4' : 'columns-2 gap-4 md:columns-3'}>
          {real.map((p, i) => (
            <motion.div key={p.src} className="mb-4 w-full max-w-sm break-inside-avoid" initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .8, delay: (i % 3) * .1 }}>
              <Tilt max={20} className="rounded-2xl">
              <button onClick={() => setOpen(i)} aria-label={`Enlarge: ${p.alt}`} className="group relative block w-full cursor-zoom-in overflow-hidden rounded-2xl shadow-[0_0_60px_rgba(124,58,237,.3)]">
                <img loading="lazy" src={asset(p.src)} alt={p.alt} className="w-full transition duration-700 group-hover:scale-110" />
                <span className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent transition group-hover:opacity-30" />
              </button>
              </Tilt>
            </motion.div>
          ))}
        </div>
      </div>
      <AnimatePresence>
        {open !== null && real[open] && (
          <Modal key="l" label={real[open].alt} onClose={() => setOpen(null)}>
            <img src={asset(real[open].src)} alt={real[open].alt} className="max-h-[80vh] w-full object-contain" />
            {real.length > 1 && <div className="flex justify-center gap-4 p-3"><button className="icon-btn" onClick={() => step(-1)} aria-label="Previous photo"><ChevronLeft /></button><button className="icon-btn" onClick={() => step(1)} aria-label="Next photo"><ChevronRight /></button></div>}
          </Modal>
        )}
      </AnimatePresence>
    </section>
  )
}
