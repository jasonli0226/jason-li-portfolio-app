import { Box, Github, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { useViewMode } from '../context/ViewModeContext'
import { profile } from '../data/profile'
import { useScrolled } from '../hooks/useScrolled'
import ThemeToggle from './ThemeToggle'

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#research', label: 'Research' },
  { href: '#awards', label: 'Awards' },
  { href: '#contact', label: 'Contact' },
].map((link, i) => ({
  ...link,
  number: String(i + 1).padStart(2, '0') + '.',
}))

export default function Header() {
  const [open, setOpen] = useState(false)
  const scrolled = useScrolled(40)
  const { setViewMode, webglSupported } = useViewMode()

  return (
    <header
      className={
        'sticky top-0 z-50 transition-colors duration-200 ' +
        (scrolled
          ? 'bg-[var(--header-bg)] backdrop-blur-lg border-b border-[var(--line)]'
          : 'bg-transparent border-b border-transparent')
      }
    >
      <nav className="page-wrap flex items-center justify-between gap-4 py-3 sm:py-4">
        <a
          href="#hero"
          className="flex items-center gap-2 text-base font-bold text-[var(--text)]"
        >
          <span className="inline-block h-2 w-2 rounded-full bg-[var(--accent)]" />
          {profile.shortName}
        </a>

        <div className="hidden lg:flex items-center gap-7 font-mono text-xs">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[var(--text-soft)] transition hover:text-[var(--text)]"
            >
              <span className="mr-1.5 text-[var(--accent)]">{link.number}</span>
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          {webglSupported && (
            <button
              type="button"
              onClick={() => setViewMode('3d')}
              aria-label="Switch to 3D Lab view"
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[var(--chip-line)] bg-[var(--chip-bg)] px-3 font-mono text-xs font-semibold text-[var(--accent)] transition hover:border-[var(--accent)] hover:bg-[var(--link-bg-hover)]"
            >
              <Box size={14} aria-hidden />
              <span>3D Lab</span>
            </button>
          )}
          <a
            href={profile.links.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--chip-line)] bg-[var(--chip-bg)] text-[var(--text)] transition hover:bg-[var(--link-bg-hover)]"
          >
            <Github size={16} />
          </a>
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--chip-line)] bg-[var(--chip-bg)] text-[var(--text)]"
          >
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="lg:hidden border-t border-[var(--line)] bg-[var(--header-bg)] backdrop-blur-lg">
          <div className="page-wrap flex flex-col py-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="py-3 font-mono text-sm text-[var(--text-soft)] hover:text-[var(--text)]"
              >
                <span className="mr-2 text-[var(--accent)]">{link.number}</span>
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
