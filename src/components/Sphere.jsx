import { useEffect, useRef } from 'react'
import { skills } from '../data/content'

const words = [...new Set(skills.flatMap((g) => g.items))].filter((w) => w.length < 18)

// Every skill on a rotating 3D globe; drag to spin it.
export default function Sphere() {
  const box = useRef(null)
  useEffect(() => {
    const el = box.current, nodes = [...el.children]
    const pts = nodes.map((_, i) => { const y = 1 - (2 * (i + .5)) / nodes.length, r = Math.sqrt(1 - y * y), a = i * 2.39996; return [Math.cos(a) * r, y, Math.sin(a) * r] })
    let ax = -.25, ay = 0, vx = 0, vy = .004, drag = null, id
    const draw = () => {
      const R = Math.min(el.clientWidth / 2 - 50, 190)
      pts.forEach(([x, y, z], i) => {
        const x1 = x * Math.cos(ay) + z * Math.sin(ay), z1 = z * Math.cos(ay) - x * Math.sin(ay)
        const y1 = y * Math.cos(ax) - z1 * Math.sin(ax), z2 = y * Math.sin(ax) + z1 * Math.cos(ax)
        const s = (z2 + 2) / 3
        nodes[i].style.transform = `translate(-50%,-50%) translate(${x1 * R}px, ${y1 * R}px) scale(${.55 + s * .6})`
        nodes[i].style.opacity = .2 + s * .8
        nodes[i].style.zIndex = Math.round(s * 100)
      })
    }
    const tick = () => { if (!drag) { ay += vy; ax += vx; vx *= .95; vy += (.004 - vy) * .03 } draw(); id = requestAnimationFrame(tick) }
    const down = (e) => { drag = [e.clientX, e.clientY]; el.setPointerCapture(e.pointerId) }
    const move = (e) => { if (!drag) return; vy = (e.clientX - drag[0]) * .005; vx = (drag[1] - e.clientY) * .003; ay += vy; ax += vx; drag = [e.clientX, e.clientY] }
    const up = () => { drag = null }
    el.addEventListener('pointerdown', down); el.addEventListener('pointermove', move); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up)
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) draw(); else tick()
    return () => { cancelAnimationFrame(id); el.removeEventListener('pointerdown', down); el.removeEventListener('pointermove', move); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up) }
  }, [])
  return (
    <div ref={box} aria-hidden className="relative mx-auto mt-10 h-[440px] w-full max-w-xl cursor-grab touch-pan-y select-none active:cursor-grabbing">
      {words.map((w) => <span key={w} className="glass absolute top-1/2 left-1/2 !rounded-full px-2.5 py-1 text-xs font-semibold md:px-4 md:py-1.5 md:text-sm whitespace-nowrap">{w}</span>)}
    </div>
  )
}
