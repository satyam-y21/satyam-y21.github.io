import { ArrowUpRight } from 'lucide-react'
import { profile } from '../data/profile.js'

export function Footer() {
  return (
    <footer className="border-t border-border py-7">
      <div className="container-page flex flex-col gap-4 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <a className="font-display font-semibold text-foreground" href="#home">Satyam Yadav<span className="text-accent">.</span></a>
        <p>AI / ML Engineer / India</p>
        <div className="flex flex-wrap gap-x-4 gap-y-2">
          {profile.github && <a className="inline-flex items-center gap-1 hover:text-foreground" href={profile.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight aria-hidden="true" size={13} /></a>}
          {profile.linkedin && <a className="inline-flex items-center gap-1 hover:text-foreground" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight aria-hidden="true" size={13} /></a>}
          <a className="hover:text-foreground" href="#home">Back to top</a>
        </div>
      </div>
    </footer>
  )
}
