import { useEffect, useRef, useState } from 'react'
import { asset } from './ui'

const mp4 = asset('media/loop.mp4'), webm = asset('media/loop.webm'), poster = asset('media/poster.jpg')

// Looping video with a gradient fallback underneath; only plays while on screen.
export function VideoBg({ opacity = .55 }) {
  const ref = useRef(null)
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    const v = ref.current
    if (!v || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    v.muted = true
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()))
    io.observe(v)
    return () => io.disconnect()
  }, [failed])
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="aurora" />
      {!failed && (
        <video ref={ref} muted loop playsInline preload="metadata" poster={poster} className="h-full w-full object-cover" style={{ opacity }}>
          <source src={webm} type="video/webm" />
          <source src={mp4} type="video/mp4" onError={() => setFailed(true)} />
        </video>
      )}
      <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/35 to-ink" />
    </div>
  )
}

export function Cursor() {
  const ref = useRef(null)
  useEffect(() => {
    if (!matchMedia('(pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let x = -500, y = -500, cx = x, cy = y, id
    const move = (e) => { x = e.clientX; y = e.clientY }
    const tick = () => { cx += (x - cx) * .14; cy += (y - cy) * .14; ref.current.style.transform = `translate(${cx - 200}px, ${cy - 200}px)`; id = requestAnimationFrame(tick) }
    addEventListener('pointermove', move); tick()
    return () => { removeEventListener('pointermove', move); cancelAnimationFrame(id) }
  }, [])
  return <div ref={ref} aria-hidden className="pointer-events-none fixed top-0 left-0 z-[60] h-[400px] w-[400px] -translate-x-[900px] rounded-full will-change-transform" style={{ background: 'radial-gradient(circle, rgba(139,92,246,.17), rgba(59,130,246,.07) 35%, transparent 65%)' }} />
}
