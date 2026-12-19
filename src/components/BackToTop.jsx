import React, { useEffect, useState } from 'react'
import { ArrowUpIcon } from './icons'

function BackToTop() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <a
      href='#home'
      aria-label='Back to top'
      tabIndex={show ? 0 : -1}
      className={`fixed bottom-6 right-6 z-40 w-11 h-11 flex items-center justify-center rounded-full
        bg-[var(--color-bg-elevated)] border border-[var(--color-border)] text-fg-muted shadow-elevation-3
        hover:text-accent hover:border-[var(--color-accent)] transition-all duration-normal focus-ring
        ${show ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3 pointer-events-none'}`}
    >
      <ArrowUpIcon />
    </a>
  )
}

export default BackToTop
