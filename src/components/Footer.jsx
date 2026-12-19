import React from 'react'
import { socialLinks } from '../data/links'

function Footer() {
  return (
    <footer className='bg-[var(--color-bg-elevated)] border-t border-[var(--color-border)]' role='contentinfo'>
      <div className='section container flex flex-col md:flex-row items-center justify-between gap-4'>

        {/* Left - Copyright */}
        <div className='flex items-center gap-3'>
          <span className='font-mono text-label text-fg-disabled'>
            © {new Date().getFullYear()} Kismat Poudel
          </span>
          <span className='hidden sm:inline w-px h-4 bg-[var(--color-border)]' aria-hidden='true' />
          <p className='font-mono text-label text-fg-disabled'>
            Built with React, Vite & Tailwind
          </p>
        </div>

        {/* Right - Links */}
        <nav className='flex items-center gap-6' aria-label='Footer navigation'>
          {socialLinks.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className='flex items-center gap-2 font-mono text-label text-fg-subtle hover:text-accent transition-colors duration-fast focus-ring rounded-sm px-2 py-1 -mx-1 group'
              aria-label={label}
            >
              <Icon className='w-3.5 h-3.5' />
              <span>{label}</span>
            </a>
          ))}
        </nav>

      </div>

      {/* Bottom accent line */}
      <div className='border-t border-[var(--color-border)] px-[var(--space-container)]'>
        <div className='h-px bg-gradient-to-r from-transparent via-[var(--color-accent)] to-transparent max-w-[72rem] mx-auto' />
      </div>
    </footer>
  )
}

export default Footer