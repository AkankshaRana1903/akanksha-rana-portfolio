import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Stage } from './Scene'

const V = '#8b5cf6', B = '#3b82f6', P = '#c084fc', W = '#ede9fe'
const Mat = ({ c = V, ...p }) => <meshStandardMaterial color={c} emissive={c} emissiveIntensity={.3} metalness={.55} roughness={.25} {...p} />

function Spin({ children, speed = .5, tilt = .35 }) {
  const ref = useRef()
  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    ref.current.rotation.set(tilt + Math.sin(t * .6) * .12, t * speed, 0)
    ref.current.position.y = Math.sin(t * 1.3) * .12
  })
  return <group ref={ref}>{children}</group>
}

const Ring = ({ r, c, rot }) => <mesh rotation={rot}><torusGeometry args={[r, .025, 8, 80]} /><Mat c={c} /></mesh>

const models = {
  atom: () => (
    <Spin>
      <mesh><icosahedronGeometry args={[.6, 0]} /><Mat flatShading /></mesh>
      {[[1.57, 0, 0], [.5, .9, 0], [-.5, -.9, 0]].map((rot, i) => (
        <group key={i} rotation={rot}><Ring r={1.4} c={[B, P, V][i]} /><mesh position={[Math.cos(i * 2) * 1.4, Math.sin(i * 2) * 1.4, 0]}><sphereGeometry args={[.11, 12, 12]} /><Mat c={W} /></mesh></group>
      ))}
    </Spin>
  ),
  // order tickets circling a kitchen screen, after the KDS project
  tickets: () => (
    <Spin speed={.6} tilt={.25}>
      <mesh><boxGeometry args={[1, .7, .1]} /><Mat c={B} /></mesh>
      {[0, 1, 2, 3, 4].map((i) => {
        const a = (i / 5) * Math.PI * 2
        return (
          <group key={i} position={[Math.sin(a) * 1.45, (i % 2) * .3 - .15, Math.cos(a) * 1.45]} rotation={[0, a, 0]}>
            <mesh><boxGeometry args={[.6, .85, .05]} /><Mat c={i % 2 ? V : P} /></mesh>
            {[.22, .04, -.14].map((y) => <mesh key={y} position={[0, y, .04]}><boxGeometry args={[.4, .06, .02]} /><Mat c={W} /></mesh>)}
          </group>
        )
      })}
    </Spin>
  ),
  cubes: () => (
    <Spin speed={.45} tilt={.55}>
      {[-1, 1].flatMap((x) => [-1, 1].flatMap((y) => [-1, 1].map((z) => (
        <mesh key={`${x}${y}${z}`} position={[x * .5, y * .5, z * .5]}><boxGeometry args={[.62, .62, .62]} /><Mat c={x * y * z > 0 ? V : B} transparent opacity={.85} /></mesh>
      ))))}
    </Spin>
  ),
  medal: () => (
    <Spin speed={1} tilt={.1}>
      <group position={[0, .25, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[.85, .85, .18, 40]} /><Mat /></mesh>
        <mesh><torusGeometry args={[.9, .11, 12, 48]} /><Mat c={P} /></mesh>
        {[.12, -.12].map((z) => <mesh key={z} position={[0, 0, z]} rotation={[0, 0, Math.PI / 4]}><octahedronGeometry args={[.42, 0]} /><Mat c={W} /></mesh>)}
      </group>
      {[-1, 1].map((s) => <mesh key={s} position={[s * .35, -.9, -.05]} rotation={[0, 0, s * .35]}><boxGeometry args={[.36, 1, .06]} /><Mat c={B} /></mesh>)}
    </Spin>
  ),
  cap: () => (
    <Spin speed={.6} tilt={.5}>
      <mesh position={[0, .35, 0]} rotation={[0, Math.PI / 4, 0]}><boxGeometry args={[1.9, .12, 1.9]} /><Mat /></mesh>
      <mesh position={[0, -.1, 0]}><cylinderGeometry args={[.68, .78, .7, 32]} /><Mat c={B} /></mesh>
      <mesh position={[1.25, -.1, 0]}><cylinderGeometry args={[.03, .03, .9, 8]} /><Mat c={P} /></mesh>
      <mesh position={[1.25, -.65, 0]}><coneGeometry args={[.16, .35, 12]} /><Mat c={P} /></mesh>
      <mesh position={[0, .45, 0]}><sphereGeometry args={[.12, 12, 12]} /><Mat c={W} /></mesh>
    </Spin>
  ),
  frames: () => (
    <Spin speed={.7} tilt={.15}>
      {[0, 1, 2].map((i) => <group key={i} rotation={[0, (i * Math.PI) / 3, 0]}><mesh><torusGeometry args={[1.15 - i * .18, .06, 4, 4]} /><Mat c={[V, B, P][i]} /></mesh></group>)}
      <mesh><sphereGeometry args={[.32, 24, 24]} /><Mat c={W} /></mesh>
    </Spin>
  ),
}

// paper plane: hovers, then loops away when a message has been sent
function Plane({ fire }) {
  const ref = useRef(), start = useRef(null)
  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry()
    const n = [1.6, 0, 0], l = [-1, .15, 1], r = [-1, .15, -1], k = [-.7, -.45, 0], m = [-.7, .05, 0]
    g.setAttribute('position', new THREE.Float32BufferAttribute([...n, ...l, ...m, ...n, ...m, ...r, ...n, ...m, ...k], 3))
    g.computeVertexNormals(); return g
  }, [])
  useFrame(({ clock }) => {
    const t = clock.elapsedTime, o = ref.current
    if (fire && start.current === null) start.current = t
    if (!fire) start.current = null
    const p = start.current === null ? 0 : (t - start.current) % 2.6 / 2.6
    o.position.set(p * p * 7, Math.sin(t * 1.5) * .15 + p * 2.5, -p * 3)
    o.rotation.set(.5 + p * Math.PI * 2, -.5 + Math.sin(t * .7) * .2, .25 + p * .4)
  })
  return <mesh ref={ref} geometry={geo}><Mat c={P} side={THREE.DoubleSide} flatShading /></mesh>
}

export default function Models({ kind, fire }) {
  const Shape = models[kind]
  return (
    <Stage className="h-full w-full" camera={{ position: [0, 0, 5], fov: 42 }}>
      <ambientLight intensity={.7} />
      <pointLight position={[3, 3, 4]} intensity={45} />
      <pointLight position={[-4, -2, 2]} intensity={30} color={B} />
      {kind === 'plane' ? <Plane fire={fire} /> : <Shape />}
    </Stage>
  )
}
