import { useEffect, useState } from 'react'

export default function Preloader({ onDone }) {
  const [count, setCount] = useState(0)
  const [phase, setPhase] = useState('counting')

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      onDone(true)
      return undefined
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    let raf = 0
    let timers = []
    const start = performance.now()

    const tick = (now) => {
      const progress = Math.min(1, (now - start) / 1500)
      setCount(Math.round(progress * 100))
      if (progress < 1) {
        raf = requestAnimationFrame(tick)
      } else {
        setPhase('fading')
        timers.push(setTimeout(() => setPhase('wiping'), 260))
        timers.push(
          setTimeout(() => {
            setPhase('done')
            document.body.style.overflow = previousOverflow
            onDone(true)
          }, 980),
        )
      }
    }

    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      timers.forEach(clearTimeout)
      document.body.style.overflow = previousOverflow
    }
  }, [onDone])

  return (
    <div
      className={`preloader ${phase === 'fading' ? 'is-fading' : ''} ${
        phase === 'wiping' ? 'is-wiping' : ''
      } ${phase === 'done' ? 'is-done' : ''}`}
      aria-hidden="true"
    >
      <div className="preloader__backdrop" />
      <div className="preloader__brand">BeastX Digitals</div>
      <div className="preloader__count">
        {String(count).padStart(3, '0')}
        <span>%</span>
      </div>
    </div>
  )
}
