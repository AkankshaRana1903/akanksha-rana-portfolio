// Animated concept illustrations of each project (not screenshots).
// Replace one with a real screenshot by saving it as public/projects/<id>.jpg
import { motion } from 'framer-motion'
import { asset, useImage } from './ui'

const loop = (d = 0, duration = 3) => ({ repeat: Infinity, repeatType: 'mirror', duration, delay: d, ease: 'easeInOut' })
const panel = 'rgba(255,255,255,.07)'

const art = {
  crm: () => (<>
    {[0, 1, 2].map((r) => <g key={r}><rect x="30" y={45 + r * 45} width="190" height="34" rx="8" fill={panel} /><circle cx="50" cy={62 + r * 45} r="8" fill="#8b5cf6" /><rect x="68" y={57 + r * 45} width={110 - r * 20} height="9" rx="4" fill="#c4b5fd" opacity=".5" /></g>)}
    <path d="M225 108 C255 108 255 60 285 60 M225 108 C255 108 255 155 285 155" stroke="#3b82f6" fill="none" strokeDasharray="4 5" />
    {[60, 155].map((y, i) => <motion.circle key={y} r="5" fill="#f0abfc" initial={{ cx: 225, cy: 108 }} animate={{ cx: 285, cy: y }} transition={{ repeat: Infinity, duration: 1.6, delay: i * .5 }} />)}
    <rect x="285" y="40" width="85" height="40" rx="9" fill={panel} /><rect x="285" y="135" width="85" height="40" rx="9" fill={panel} />
  </>),
  finance: () => (<>
    {[60, 95, 72, 118, 90, 135].map((h, i) => <motion.rect key={i} x={40 + i * 36} width="22" rx="5" fill={i % 2 ? '#3b82f6' : '#8b5cf6'} initial={{ height: h * .5, y: 180 - h * .5 }} animate={{ height: h, y: 180 - h }} transition={loop(i * .15, 2)} />)}
    <circle cx="320" cy="75" r="36" fill="none" stroke={panel} strokeWidth="14" />
    <motion.circle cx="320" cy="75" r="36" fill="none" stroke="#c084fc" strokeWidth="14" initial={{ pathLength: .25 }} animate={{ pathLength: .75 }} transition={loop(0, 3)} />
  </>),
  jobs: () => (<>
    {[0, 1, 2].map((i) => <motion.g key={i} initial={{ y: 0 }} animate={{ y: -9 }} transition={loop(i * .4, 2)}><rect x={35 + i * 115} y="55" width="100" height="120" rx="14" fill={panel} stroke="rgba(167,139,250,.35)" /><rect x={50 + i * 115} y="72" width="28" height="28" rx="8" fill={['#8b5cf6', '#3b82f6', '#c084fc'][i]} /><rect x={50 + i * 115} y="112" width="68" height="8" rx="4" fill="#c4b5fd" opacity=".6" /><rect x={50 + i * 115} y="128" width="48" height="8" rx="4" fill="#c4b5fd" opacity=".3" /><rect x={50 + i * 115} y="148" width="68" height="14" rx="7" fill="#7c3aed" /></motion.g>)}
  </>),
  exam: () => (<>
    <rect x="30" y="35" width="215" height="150" rx="14" fill={panel} /><rect x="48" y="55" width="150" height="10" rx="5" fill="#c4b5fd" opacity=".7" />
    {[0, 1, 2].map((i) => <g key={i}><circle cx="58" cy={95 + i * 30} r="8" fill="none" stroke="#8b5cf6" strokeWidth="2" /><motion.circle cx="58" cy={95 + i * 30} r="4" fill="#60a5fa" initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 3, delay: i }} /><rect x="76" y={91 + i * 30} width={130 - i * 22} height="8" rx="4" fill="#c4b5fd" opacity=".35" /></g>)}
    <circle cx="320" cy="108" r="42" fill="none" stroke={panel} strokeWidth="8" />
    <motion.circle cx="320" cy="108" r="42" fill="none" stroke="#3b82f6" strokeWidth="8" strokeLinecap="round" initial={{ pathLength: 1 }} animate={{ pathLength: .05 }} transition={{ repeat: Infinity, duration: 8, ease: 'linear' }} />
    <motion.line x1="320" y1="108" x2="320" y2="80" stroke="#f0abfc" strokeWidth="3" strokeLinecap="round" style={{ originX: '50%', originY: '100%' }} animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 8, ease: 'linear' }} />
  </>),
}

export default function Preview({ id, name }) {
  const shot = asset(`projects/${id}.jpg`)
  const has = useImage(shot)
  const Art = art[id]
  return (
    <div className="relative aspect-[400/215] overflow-hidden bg-[radial-gradient(circle_at_30%_20%,#2e1a5e,#0d0c14_70%)]">
      {has ? <img src={shot} alt={`${name} screenshot`} loading="lazy" className="h-full w-full object-cover" /> : <svg viewBox="0 0 400 215" role="img" aria-label={`Illustration for ${name}`} className="h-full w-full"><Art /></svg>}
    </div>
  )
}
