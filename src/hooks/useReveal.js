import { useEffect } from 'react'

const SELECTOR = '.animate-in, .stagger-in'

// Plays the CSS entrance animations only when an element scrolls into view.
// Without JS (or IntersectionObserver) the animations simply run on load as before.
export function useReveal() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            io.unobserve(entry.target)
          }
        })
      },
      { rootMargin: '0px 0px -8% 0px' }
    )

    const observe = (root) => {
      if (root.nodeType !== 1) return
      if (root.matches(SELECTOR)) io.observe(root)
      root.querySelectorAll(SELECTOR).forEach((el) => io.observe(el))
    }

    observe(document.body)
    document.documentElement.classList.add('reveal-ready')

    // Catch elements added later (e.g. "View all projects")
    const mo = new MutationObserver((mutations) => {
      mutations.forEach((m) => m.addedNodes.forEach(observe))
    })
    mo.observe(document.body, { childList: true, subtree: true })

    return () => {
      io.disconnect()
      mo.disconnect()
      document.documentElement.classList.remove('reveal-ready')
    }
  }, [])
}
