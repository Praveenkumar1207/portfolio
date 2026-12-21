import { useEffect, useRef, useState } from 'react'
import styles from './ScrollReveal.module.css'

export default function ScrollReveal({ direction = 'left', children }) {
  const ref = useRef(null)
  const [revealed, setRevealed] = useState(() => {
    if (typeof window === 'undefined') return true
    return !window.matchMedia('(prefers-reduced-motion: no-preference)').matches
  })

  useEffect(() => {
    if (revealed) return
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            setRevealed(true)
            observer.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -32px 0px' }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [revealed])

  const dirClass = direction === 'right' ? styles.fromRight : styles.fromLeft

  return (
    <div
      ref={ref}
      className={`${styles.reveal} ${dirClass} ${revealed ? styles.isRevealed : ''}`}
    >
      {children}
    </div>
  )
}
