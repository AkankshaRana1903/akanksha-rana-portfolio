import { useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Mail, AtSign, Inbox, Copy, Check } from 'lucide-react'
import { profile } from '../data/content'
import { Modal } from './ui'

const to = encodeURIComponent(profile.email)
const subject = encodeURIComponent('Hello Akanksha')

// Lets the visitor choose how to email, so it works even without a mail app.
export default function EmailButton({ className, children, label }) {
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const options = [
    [Mail, 'Open in Gmail', `https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${subject}`],
    [Inbox, 'Open in Outlook', `https://outlook.live.com/mail/0/deeplink/compose?to=${to}&subject=${subject}`],
    [AtSign, 'Use my mail app', `mailto:${profile.email}?subject=${subject}`],
  ]
  const row = 'flex w-full cursor-pointer items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-left font-semibold hover:border-violet hover:bg-violet/20'
  async function copy() {
    try { await navigator.clipboard.writeText(profile.email); setCopied(true) } catch { setCopied(false) }
  }
  return (<>
    <button type="button" className={`cursor-pointer ${className}`} aria-label={label} onClick={() => { setCopied(false); setOpen(true) }}>{children}</button>
    {createPortal(
      <AnimatePresence>
        {open && (
          <Modal key="e" label="Email Akanksha" onClose={() => setOpen(false)}>
            <div className="p-7 [perspective:800px]">
              <h3 className="text-2xl font-bold">Email Akanksha</h3>
              <p className="mt-1 mb-5 break-all text-mist">{profile.email}</p>
              {options.map(([I, text, href], i) => (
                <motion.a key={text} href={href} target="_blank" rel="noreferrer" className={`${row} mb-3`} initial={{ rotateX: -80, opacity: 0 }} animate={{ rotateX: 0, opacity: 1 }} transition={{ delay: .1 + i * .08 }}><I size={18} className="text-lilac" />{text}</motion.a>
              ))}
              <button type="button" className={row} onClick={copy}>{copied ? <Check size={18} className="text-emerald-300" /> : <Copy size={18} className="text-lilac" />}{copied ? 'Address copied' : 'Copy email address'}</button>
            </div>
          </Modal>
        )}
      </AnimatePresence>, document.body)}
  </>)
}
