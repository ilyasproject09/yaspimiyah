import { useEffect } from 'react'

export default function ScrollAnimator() {
  useEffect(() => {
    const revealSelector = 'section, article'
    const inViewClass = 'in-view'
    const revealClass = 'reveal'

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(inViewClass)
            io.unobserve(entry.target)
          }
        })
      },
      { threshold: 0, rootMargin: '0px' }
    )

    const revealNowIfVisible = (el) => {
      const rect = el.getBoundingClientRect()
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        el.classList.add(inViewClass)
        io.unobserve(el)
      }
    }

    const applyReveal = (root = document) => {
      const els = root.querySelectorAll ? root.querySelectorAll(revealSelector) : []
      els.forEach((el) => {
        if (!el.classList.contains(revealClass)) {
          el.classList.add(revealClass)
          io.observe(el)
          revealNowIfVisible(el)
        }
      })
    }

    applyReveal()

    const revealVisible = () => {
      document.querySelectorAll('.reveal').forEach((el) => {
        if (!el.classList.contains(inViewClass)) {
          const rect = el.getBoundingClientRect()
          if (rect.top < window.innerHeight + 100 && rect.bottom > -100) {
            el.classList.add(inViewClass)
            io.unobserve(el)
          }
        }
      })
    }
    window.addEventListener('scroll', revealVisible, { passive: true })
    window.addEventListener('resize', revealVisible)
    revealVisible()

    const fallback = setTimeout(() => {
      document.querySelectorAll(revealSelector).forEach((el) => el.classList.add(inViewClass))
    }, 1000)

    const mo = new MutationObserver((mutations) => {
      mutations.forEach((m) => {
        m.addedNodes.forEach((node) => {
          if (node.nodeType === 1) {
            if (node.matches && node.matches(revealSelector)) {
              if (!node.classList.contains(revealClass)) {
                node.classList.add(revealClass)
                io.observe(node)
              }
            }
            applyReveal(node)
          }
        })
      })
    })
    mo.observe(document.body, { childList: true, subtree: true })

    return () => {
      clearTimeout(fallback)
      window.removeEventListener('scroll', revealVisible)
      window.removeEventListener('resize', revealVisible)
      io.disconnect()
      mo.disconnect()
    }
  }, [])
  return null
}