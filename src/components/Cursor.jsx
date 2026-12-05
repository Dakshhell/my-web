import { useEffect, useRef } from 'react'

export default function Cursor() {
  const ringRef = useRef(null)

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    const ring = ringRef.current
    if (!ring) return

    let x = -100, y = -100, rx = -100, ry = -100
    let raf = 0
    let scale = 1

    const move = (e) => {
      x = e.clientX
      y = e.clientY
    }
    const down = () => (scale = 0.7)
    const up = () => (scale = 1)
    const over = (e) => {
      const t = e.target
      scale = t && (t.closest('a, button') ? 1.8 : 1)
    }

    const loop = () => {
      rx += (x - rx) * 0.18
      ry += (y - ry) * 0.18
      ring.style.transform = `translate(${rx - 18}px, ${ry - 18}px) scale(${scale})`
      raf = requestAnimationFrame(loop)
    }

    window.addEventListener('mousemove', move)
    window.addEventListener('mousedown', down)
    window.addEventListener('mouseup', up)
    window.addEventListener('mouseover', over)
    raf = requestAnimationFrame(loop)

    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mousedown', down)
      window.removeEventListener('mouseup', up)
      window.removeEventListener('mouseover', over)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      className="hidden md:block fixed top-0 left-0 w-9 h-9 rounded-full border border-gold/60 pointer-events-none z-[60]"
      style={{ willChange: 'transform', transition: 'width 0.2s, height 0.2s, background 0.2s' }}
    />
  )
}
