import { Mail } from 'lucide-react'
import { profile } from '../data/content'
import { Github, Linkedin } from './ui'
import EmailButton from './EmailButton'

export default function Socials() {
  return (
    <div className="flex gap-3">
      {profile.github && <a className="icon-btn" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a>}
      <a className="icon-btn" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a>
      <EmailButton className="icon-btn" label="Email"><Mail size={18} /></EmailButton>
    </div>
  )
}
