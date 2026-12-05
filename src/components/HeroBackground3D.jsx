import { useRef, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const LensRing = ({ radius, color = 0xd4af37, opacity = 0.14, speed = 1, mouse, detail = 64, reduced = false }) => {
  const meshRef = useRef()

  useFrame((state) => {
    if (!meshRef.current || reduced) return
    const t = state.clock.getElapsedTime() * speed
    const m = mouse.current
    meshRef.current.rotation.x = 0.25 + Math.sin(t * 0.6) * 0.12 + m.y * 0.1
    meshRef.current.rotation.y = t * 0.12 + m.x * 0.15
    meshRef.current.rotation.z = Math.cos(t * 0.4) * 0.08
    meshRef.current.position.y = Math.sin(t * 0.5) * 0.35
    meshRef.current.position.x = m.x * 0.4
  })

  return (
    <mesh ref={meshRef}>
      <torusKnotGeometry args={[radius, radius * 0.3, detail, Math.max(8, Math.round(detail / 4))]} />
      <meshStandardMaterial color={color} wireframe transparent opacity={opacity} side={THREE.DoubleSide} />
    </mesh>
  )
}

export default function HeroBackground3D() {
  const mouse = useRef({ x: 0, y: 0 })

  const isSmall = typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches
  const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const detail = isSmall ? 32 : 64

  useEffect(() => {
    if (isSmall || reduced) return
    const onMove = (e) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1
      mouse.current.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [isSmall, reduced])

  return (
    <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden">
      <Canvas
        dpr={isSmall ? [1, 1.5] : [1, 2]}
        camera={{ position: [0, 0, 5.5], fov: 45 }}
        style={{ width: '100%', height: '100%', display: 'block' }}
        gl={{
          alpha: true,
          antialias: !isSmall,
          powerPreference: isSmall ? 'default' : 'high-performance',
        }}
      >
        <ambientLight intensity={0.3} />
        <pointLight position={[5, 5, 6]} intensity={1.3} color={0xd4af37} />
        <pointLight position={[-5, -3, 6]} intensity={0.7} color={0xffffff} />
        <LensRing radius={1.7} color={0xd4af37} opacity={0.13} speed={1} mouse={mouse} detail={detail} reduced={reduced} />
        <LensRing radius={1.1} color={0xffffff} opacity={0.09} speed={0.7} mouse={mouse} detail={detail} reduced={reduced} />
        <LensRing radius={0.55} color={0xd4af37} opacity={0.11} speed={1.3} mouse={mouse} detail={detail} reduced={reduced} />
      </Canvas>
    </div>
  )
}
