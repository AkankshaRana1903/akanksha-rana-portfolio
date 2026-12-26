import EmailButton from '../components/EmailButton'
import Accent from '../components/Accent'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, Send, ArrowUp, CircleCheck } from 'lucide-react'
import { profile } from '../data/content'
import { Heading, Linkedin, Magnetic, Reveal, Tilt } from '../components/ui'
import Socials from '../components/Socials'
import { links } from '../components/Nav'
import { VideoBg } from '../components/Background'

export default function Contact() {
  const [state, setState] = useState('idle')
  const [error, setError] = useState('')
  const [gmail, setGmail] = useState('')
  async function submit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const f = Object.fromEntries(new FormData(form))
    if (f._honey) return
    // prefilled Gmail draft, offered if sending fails
    setGmail(`https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}&su=${encodeURIComponent(f.subject)}&body=${encodeURIComponent(`${f.message}\n\n${f.name}\n${f.email}`)}`)
    setState('sending')
    form.reset()
    try {
      const key = profile.web3Key // if set, Web3Forms is used instead of FormSubmit
      const fields = { name: f.name, email: f.email, message: f.message }
      const title = `${f.name} sent you a message: ${f.subject}`
      const r = await fetch(key ? 'https://api.web3forms.com/submit' : profile.formEndpoint, {
        method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        signal: AbortSignal.timeout(90000),
        keepalive: true, // finishes even if the visitor leaves the page
        body: JSON.stringify(key
          ? { ...fields, access_key: key, subject: title, from_name: f.name, replyto: f.email }
          : { ...fields, subject: f.subject, _replyto: f.email, _subject: title, _template: 'table' }),
      })
      const data = await r.json()
      if (!r.ok || String(data.success) !== 'true') throw new Error(data.message)
      setState('sent')
    } catch (err) {
      // give the text back so nothing is lost, unless something new has been typed
      for (const [n, v] of Object.entries(f)) if (form.elements[n] && !form.elements[n].value) form.elements[n].value = v
      // a timeout or a dropped/blocked reply says nothing about whether the mail went out
      setError(err.name === 'TimeoutError' || err.name === 'TypeError' || err.name === 'SyntaxError' ? 'Delivery could not be confirmed. Your message may already have arrived.'
        : /activat/i.test(err.message) ? 'The form is waiting to be activated by its owner.' : 'Your message was not sent.')
      setState('error')
    }
  }
  return (
    <section id="contact" className="relative py-28">
      <VideoBg opacity={.35} />
      <div className="wrap relative">
        <Accent kind="plane" fire={state === 'sent'} />
        <Heading>Let's Build Something Amazing Together.</Heading>
        <div className="grid gap-8 lg:grid-cols-[1fr_1.3fr]">
          <Reveal>
            <Tilt max={5} className="glass h-full p-8 shadow-[0_0_60px_rgba(124,58,237,.3)]">
              <h3 className="text-2xl font-bold">{profile.name}</h3><p className="text-lilac">{profile.title}</p>
              <ul className="mt-8 space-y-4 break-all">
                <li><a className="flex items-center gap-3 hover:text-lilac" href={`mailto:${profile.email}`}><Mail size={18} className="shrink-0" />{profile.email}</a></li>
                <li><a className="flex items-center gap-3 hover:text-lilac" href={`tel:${profile.phone.replace(/\s/g, '')}`}><Phone size={18} className="shrink-0" />{profile.phone}</a></li>
                <li><a className="flex items-center gap-3 hover:text-lilac" href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin className="shrink-0" />linkedin.com/in/akanksha-rana-8132a831a</a></li>
              </ul>
              <EmailButton className="btn btn-main mt-8"><Mail size={17} />Email me</EmailButton>
              <div className="mt-8"><Socials /></div>
            </Tilt>
          </Reveal>
          <Reveal delay={.1}>
            <form onSubmit={submit} className="glass grid gap-4 p-8 sm:grid-cols-2">
              <label className="text-sm">Name<input className="field mt-1" name="name" required autoComplete="name" /></label>
              <label className="text-sm">Email<input className="field mt-1" name="email" type="email" required autoComplete="email" /></label>
              <label className="text-sm sm:col-span-2">Subject<input className="field mt-1" name="subject" required /></label>
              <label className="text-sm sm:col-span-2">Message<textarea className="field mt-1" name="message" rows="5" required /></label>
              <div className="sm:col-span-2">
                <Magnetic><button className="btn btn-main group" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Send message'} <Send size={17} className="transition group-hover:translate-x-1 group-hover:-translate-y-1" /></button></Magnetic>
                <div role="status" className="mt-4">
                  {state === 'sending' && (<>
                    <p className="font-semibold text-lilac">Thanks! Your message is being delivered. You can keep browsing.</p>
                    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10"><motion.div className="h-full w-1/3 rounded-full bg-gradient-to-r from-violet to-blue" initial={{ x: '-100%' }} animate={{ x: '300%' }} transition={{ repeat: Infinity, duration: 1.1, ease: 'easeInOut' }} /></div>
                  </>)}
                  {state === 'sent' && (
                    <motion.p initial={{ rotateX: -90, opacity: 0 }} animate={{ rotateX: 0, opacity: 1 }} transition={{ type: 'spring', stiffness: 160 }} className="flex items-center gap-3 rounded-xl border border-emerald-400/40 bg-emerald-400/10 p-4 font-semibold text-emerald-300">
                      <CircleCheck className="shrink-0" />Message sent. Thank you, I will reply soon.
                    </motion.p>
                  )}
                  {state === 'error' && <p className="text-rose-300">{error} <a className="underline" href={gmail} target="_blank" rel="noreferrer">Send it with Gmail</a> or write to {profile.email}.</p>}
                </div>
                <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-white/10 py-10">
      <div className="wrap flex flex-col items-center gap-6 text-center">
        <ul className="flex flex-wrap justify-center gap-5 text-sm text-mist">{links.map(([id, l]) => <li key={id}><a className="hover:text-snow" href={`#${id}`}>{l}</a></li>)}</ul>
        <Socials />
        <p>Designed &amp; Developed by Akanksha Rana</p>
        <motion.a href="#home" aria-label="Scroll to top" className="icon-btn" whileHover={{ y: -5 }}><ArrowUp size={18} /></motion.a>
      </div>
    </footer>
  )
}
