import { useEffect, useState } from 'react'

/*
  True once the element comes within `margin` of the screen, and stays true. For sideways strips:
  the browser's own lazy loading waits until each card is swiped into view, so a card shows blank
  for a moment on slow connections (measured on kiranadate.com, 2026-12-02: 0.5 to 1.7 s per swipe
  at 1.6 Mbps). With this, a strip loads all its photos as the reader approaches it.
  It watches the nearest `.cv-auto` wrapper when there is one: content inside a section the browser
  has not rendered yet (content-visibility: auto) is not reported as near.
*/
export default function useNear(ref, margin = '200% 0px') {
  const [near, setNear] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || near) return
    if (typeof IntersectionObserver === 'undefined') return setNear(true)
    const target = el.closest('.cv-auto') || el
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true)
          io.disconnect()
        }
      },
      { rootMargin: margin },
    )
    io.observe(target)
    return () => io.disconnect()
  }, [ref, margin, near])
  return near
}
