import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches

// Checked once: every test context counts against the browser's limit.
const hasWebGL = (() => { try { const x = document.createElement('canvas').getContext('webgl2'); x?.getExtension('WEBGL_lose_context')?.loseContext(); return !!x } catch { return false } })()

// Pauses a canvas when it is off screen; shows nothing (gradient behind stays) without WebGL.
export function Stage({ children, camera, className, label }) {
  const ref = useRef(null)
  const [near, setNear] = useState(false)
  const [seen, setSeen] = useState(false)
  const gl = hasWebGL
  useEffect(() => {
    // load the model well before it scrolls in, animate it only while on screen
    const load = new IntersectionObserver(([e]) => setNear(e.isIntersecting), { rootMargin: '700px' })
    const run = new IntersectionObserver(([e]) => setSeen(e.isIntersecting))
    load.observe(ref.current); run.observe(ref.current)
    return () => { load.disconnect(); run.disconnect() }
  }, [])
  return (
    <div ref={ref} className={className} role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      {gl && near && <Canvas camera={camera} dpr={[1, 1.25]} frameloop={still() || !seen ? 'demand' : 'always'} gl={{ alpha: true, antialias: true }}>{children}</Canvas>}
    </div>
  )
}

function Particles({ count }) {
  const ref = useRef()
  const positions = useMemo(() => Float32Array.from({ length: count * 3 }, (_, i) => (Math.random() - .5) * [26, 16, 12][i % 3]), [count])
  useFrame(({ clock }) => { ref.current.rotation.y = Math.sin(clock.elapsedTime * .05) * .3 })
  return (
    <points ref={ref}>
      <bufferGeometry><bufferAttribute attach="attributes-position" args={[positions, 3]} /></bufferGeometry>
      <pointsMaterial size={.035} color="#a78bfa" transparent opacity={.8} />
    </points>
  )
}

function Shape({ at, kind, color, size }) {
  const ref = useRef()
  useFrame(({ clock }) => {
    const t = clock.elapsedTime + at[0]
    ref.current.rotation.set(t * .18, t * .23, 0)
    ref.current.position.y = at[1] + Math.sin(t * .7) * .25
  })
  return (
    <mesh ref={ref} position={at}>
      {kind === 'ico' && <icosahedronGeometry args={[size, 0]} />}
      {kind === 'oct' && <octahedronGeometry args={[size, 0]} />}
      {kind === 'torus' && <torusGeometry args={[size, size * .28, 12, 40]} />}
      {kind === 'box' && <boxGeometry args={[size, size, size]} />}
      <meshStandardMaterial color={color} metalness={.7} roughness={.2} emissive={color} emissiveIntensity={.18} flatShading />
    </mesh>
  )
}

// Camera drifts with the pointer and with scroll, giving depth parallax.
function Rig() {
  const m = useRef({ x: 0, y: 0 })
  useEffect(() => {
    const f = (e) => { m.current = { x: e.clientX / innerWidth - .5, y: e.clientY / innerHeight - .5 } }
    addEventListener('pointermove', f); return () => removeEventListener('pointermove', f)
  }, [])
  useFrame(({ camera }) => {
    camera.position.x += (m.current.x * 1.6 - camera.position.x) * .04
    camera.position.y += (-m.current.y * 1.1 - scrollY * .004 - camera.position.y) * .06
    camera.lookAt(0, camera.position.y * .5, 0)
  })
  return null
}

export function HeroScene() {
  const small = innerWidth < 768
  return (
    <Stage className="absolute inset-0" camera={{ position: [0, 0, 9], fov: 50 }}>
      <ambientLight intensity={.5} />
      <pointLight position={[5, 4, 4]} intensity={90} color="#8b5cf6" />
      <pointLight position={[-6, -3, 3]} intensity={90} color="#3b82f6" />
      <Particles count={small ? 350 : 900} />
      <Shape kind="ico" at={[small ? -2.6 : -6.6, 2.7, -1]} size={.6} color="#7c3aed" />
      <Shape kind="torus" at={[small ? 2.6 : 2.2, 3.5, -3]} size={.55} color="#3b82f6" />
      <Shape kind="oct" at={[small ? 2.8 : 6.8, -2.2, -.5]} size={.6} color="#a855f7" />
      {!small && <Shape kind="box" at={[-1.2, -3.6, -2]} size={.75} color="#2563eb" />}
      {!small && <Shape kind="oct" at={[6, 3, -3]} size={.45} color="#60a5fa" />}
      <Rig />
    </Stage>
  )
}

/* The signature piece: the stack as three glass slabs with requests travelling between them. */
const COLORS = ['#c084fc', '#8b5cf6', '#3b82f6']

function Slab({ i, active, onPick }) {
  const ref = useRef()
  const on = active === i
  const edges = useMemo(() => new THREE.EdgesGeometry(new THREE.BoxGeometry(3.2, .28, 3.2)), [])
  useFrame(() => {
    const y = (1 - i) * 1.45 + (on ? .18 : 0)
    ref.current.position.y += (y - ref.current.position.y) * .1
  })
  return (
    <group ref={ref} position={[0, (1 - i) * 1.45, 0]}>
      <mesh onClick={(e) => { e.stopPropagation(); onPick(i) }} onPointerOver={() => (document.body.style.cursor = 'pointer')} onPointerOut={() => (document.body.style.cursor = '')}>
        <boxGeometry args={[3.2, .28, 3.2]} />
        <meshStandardMaterial color={COLORS[i]} transparent opacity={on ? .75 : .2} emissive={COLORS[i]} emissiveIntensity={on ? .6 : .15} />
      </mesh>
      <lineSegments geometry={edges}><lineBasicMaterial color={COLORS[i]} /></lineSegments>
      {/* a small motif per layer: UI panels, service cubes, data discs */}
      {[-.85, 0, .85].map((x, k) => (
        <mesh key={k} position={[x, .3, i === 0 ? 0 : (k - 1) * .55]}>
          {i === 0 && <boxGeometry args={[.65, .08, 1.5 - k * .25]} />}
          {i === 1 && <boxGeometry args={[.42, .3, .42]} />}
          {i === 2 && <cylinderGeometry args={[.3, .3, .3, 24]} />}
          <meshStandardMaterial color="#ede9fe" emissive={COLORS[i]} emissiveIntensity={.5} metalness={.4} roughness={.3} />
        </mesh>
      ))}
    </group>
  )
}

function Packets() {
  const ref = useRef()
  useFrame(({ clock }) => {
    ref.current.children.forEach((m, k) => {
      const t = (clock.elapsedTime * .35 + k / 6) % 1
      const down = k % 2 === 0
      m.position.set(((k % 3) - 1) * 1.15, down ? 1.45 - t * 2.9 : -1.45 + t * 2.9, k < 3 ? 1.2 : -1.2)
    })
  })
  return <group ref={ref}>{[...Array(6)].map((_, k) => <mesh key={k}><sphereGeometry args={[.09, 12, 12]} /><meshBasicMaterial color={k % 2 ? '#60a5fa' : '#f0abfc'} /></mesh>)}</group>
}

function Turntable({ children }) {
  const ref = useRef()
  useFrame(({ clock, pointer }) => { ref.current.rotation.y = .7 + Math.sin(clock.elapsedTime * .25) * .35 + pointer.x * .4 })
  return <group ref={ref} rotation={[0, .7, 0]}>{children}</group>
}

export default function StackScene({ active, onPick }) {
  // demand mode (reduced motion) repaints when the active layer changes
  return (
    <Stage className="h-[380px] w-full md:h-[480px]" camera={{ position: [0, 3.4, 7.4], fov: 40 }} label="3D model of a software stack: frontend, backend and database layers. Use the buttons beside it to choose a layer.">
      <ambientLight intensity={.8} />
      <pointLight position={[4, 5, 4]} intensity={60} />
      <Turntable>
        {[0, 1, 2].map((i) => <Slab key={i} i={i} active={active} onPick={onPick} />)}
        <Packets />
      </Turntable>
    </Stage>
  )
}
