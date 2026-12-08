import { useEffect, useRef } from 'react'

export default function Cursor() {
  const ringRef = useRef(null)

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return undefined
    const ring = ringRef.current
    if (!ring) return undefined

    let x = -100
    let y = -100
    let rx = -100
    let ry = -100
    let raf = 0
    let scale = 1

    const move = (event) => {
      x = event.clientX
      y = event.clientY
    }
    const down = () => {
      scale = 0.7
    }
    const up = () => {
      scale = 1
    }
    const over = (event) => {
      const target = event.target
      scale = target && target.closest('a, button') ? 1.9 : 1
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

  return <div ref={ringRef} aria-hidden="true" className="cursor-ring" />
}
