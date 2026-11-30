import {Suspense, useEffect, useMemo, useRef, useState} from 'react'
import {Canvas, useFrame, useThree} from '@react-three/fiber'
import {CameraControls, ContactShadows, Environment, Lightformer, Sparkles, useGLTF} from '@react-three/drei'
import {MathUtils, Vector3} from 'three'
import {prototypeUrls} from '../prototypeModel'
import {preparePresentation} from './productPresentation'
import Airflow from './Airflow'

function Studio({low}) {
  return <>
    <ambientLight intensity={0.4}/>
    <hemisphereLight args={['#f7f6f0', '#16200e', 0.7]}/>
    <directionalLight position={[-3, 5, 5]} intensity={3.8} color="#f7f6f0"/>
    <directionalLight position={[3, 2, -3]} intensity={2.3} color="#b8f36b"/>
    <pointLight position={[-2, 0, 2]} intensity={5} color="#f7f6f0"/>
    <Environment resolution={low ? 64 : 128} frames={1}>
      <Lightformer position={[-3, 3, 3]} rotation={[0, Math.PI / 4, 0]} scale={[2, 6, 1]} intensity={3.5}/>
      <Lightformer position={[3, 2, 0]} rotation={[0, -Math.PI / 2, 0]} scale={[2, 5, 1]} intensity={4}/>
      <Lightformer position={[0, 4, -2]} rotation={[Math.PI / 2, 0, 0]} scale={[5, 5, 1]} intensity={2.5} color="#b8f36b"/>
    </Environment>
  </>
}

function InteractiveCamera({command, reduced, size}) {
  const controls = useRef()
  const {width, height} = useThree(state => state.size)
  const radius = size.length() / 2
  const last = useRef(null)
  const fit = () => {
    const aspect = width / Math.max(height, 1)
    const distance = radius / Math.sin(Math.atan(Math.tan(33 * Math.PI / 360) * Math.min(1, aspect))) * 1.07
    const position = new Vector3(2.8, 1.1, 6).normalize().multiplyScalar(distance)
    controls.current?.setLookAt(...position.toArray(), 0, -0.05, 0, !reduced)
  }
  useEffect(fit, [width, height, radius, reduced])
  useEffect(() => {
    const control = controls.current
    if (!command || !control || last.current === command.id) return
    last.current = command.id
    const smooth = !reduced
    if (command.type === 'reset') fit()
    if (command.type === 'in') control.dolly(control.distance * 0.18, smooth)
    if (command.type === 'out') control.dolly(-control.distance * 0.22, smooth)
    if (command.type === 'left') control.rotate(-Math.PI / 6, 0, smooth)
    if (command.type === 'right') control.rotate(Math.PI / 6, 0, smooth)
  }, [command])
  return <CameraControls ref={controls} makeDefault minDistance={radius * 1.7} maxDistance={radius * 7}
    minPolarAngle={0.1} maxPolarAngle={Math.PI / 2 + 0.07} smoothTime={reduced ? 0 : 0.22}
    // One-finger vertical swipes remain available for scrolling the page.
    touches={{one: 32, two: 1024, three: 0}} mouseButtons={{left: 1, middle: 0, right: 2, wheel: 0}}/>
}

function Product({variant, mode, reduced, running, deployed, details, airflow, progress, low, command, onReady}) {
  const {scene} = useGLTF(prototypeUrls[variant], false, false)
  const prepared = useMemo(() => preparePresentation(scene, variant), [scene, variant])
  const group = useRef()
  const intro = useRef(reduced ? 1 : 0)
  const tech = useRef(0)
  const {camera, pointer, invalidate} = useThree()
  const origin = useRef(new Vector3())
  const [flow, setFlow] = useState(false)
  useEffect(() => { onReady(); invalidate() }, [prepared, onReady, invalidate, deployed, details, airflow, command])
  useEffect(() => () => {
    prepared.materials.forEach(material => material.dispose())
    prepared.geometries.forEach(geometry => geometry.dispose())
  }, [prepared])

  useFrame(({clock}, delta) => {
    const dt = Math.min(delta, 0.05)
    const p = progress?.current || 0
    const cinematic = mode !== 'viewer'
    const damping = reduced ? 1 : 1 - Math.exp(-dt * 6)
    const animate = (obj, key, target) => { obj[key] = MathUtils.lerp(obj[key], target, damping) }
    intro.current = Math.min(1, intro.current + dt * 0.85)
    if (group.current) {
      const turn = mode === 'hero' ? -0.43 + p * 0.95 : mode === 'technology' ? -0.25 + p * 0.62 : 0
      animate(group.current.rotation, 'y', turn + (cinematic && !reduced ? Math.sin(clock.elapsedTime * 0.17) * 0.025 : 0))
      animate(group.current.position, 'y', (1 - intro.current) * -0.5)
      group.current.scale.setScalar(0.92 + intro.current * 0.08)
    }
    if (cinematic) {
      const distance = mode === 'hero' ? 6.4 : 6.7
      const widthRatio = camera.aspect < 0.9 ? 1.15 : 1
      const cameraX = reduced ? 0.5 : pointer.x * 0.18 + (mode === 'hero' ? p * 0.7 : 0.25)
      const cameraY = reduced ? 0.6 : 0.55 + pointer.y * 0.1 + p * 0.4
      camera.position.lerp(origin.current.set(cameraX, cameraY, distance * widthRatio - p * 0.65), damping)
      camera.lookAt(0, -0.05, 0)
    }
    if (running && !reduced) prepared.rotors.forEach(rotor => { rotor.rotation.z -= dt * 10 })
    const open = mode === 'hero' ? p * 0.25 : mode === 'technology' ? MathUtils.smoothstep(p, 0.1, 0.35) * 0.8 : deployed ? 1 : 0
    const a = prepared.articulation
    if (a.left) { animate(a.left.rotation, 'z', -open * 1.1); animate(a.right.rotation, 'z', open * 1.1) }
    if (a.flap) {
      animate(a.flap.rotation, 'x', -(1 - open) * Math.PI / 2)
      animate(a.structure.scale, 'z', 0.06 + open * 0.94)
      animate(a.structure.scale, 'y', 0.08 + open * 0.92)
    }
    if (a.front) {
      animate(a.front.rotation, 'x', (1 - open) * -0.4)
      animate(a.rear.rotation, 'x', (1 - open) * 0.4)
      animate(a.rack.scale, 'y', 0.08 + open * 0.92)
      a.rack.children.forEach(node => { if (/garment|hanger/.test(node.name)) node.visible = open > 0.65 })
    }
    const techTarget = mode === 'technology' ? MathUtils.smoothstep(p, 0.12, 0.4) : details ? 1 : 0
    tech.current = MathUtils.lerp(tech.current, techTarget, damping)
    prepared.module.position.z = tech.current * 0.2
    if (mode === 'technology' || details) {
      prepared.highlights.fans.forEach(material => { material.emissive.set('#b8f36b'); material.emissiveIntensity = tech.current * 0.23 })
      prepared.highlights.controls.forEach(material => { material.emissive.set('#b8f36b'); material.emissiveIntensity = (mode === 'technology' ? MathUtils.smoothstep(p, 0.7, 0.85) : 1) * 0.9 })
    }
    if (mode === 'technology' && flow !== (p > 0.32)) setFlow(p > 0.32)
  })
  return <>
    <group ref={group} dispose={null}>
      <primitive object={prepared.object} dispose={null}/>
      <Airflow enabled={airflow || flow} reduced={reduced} low={low}/>
    </group>
    <ContactShadows position={[0, -1.51, 0]} opacity={0.35} scale={8} blur={2.8} far={5} resolution={low ? 128 : 256} frames={1}/>
    {mode === 'viewer' && <InteractiveCamera command={command} reduced={reduced} size={prepared.size}/>}
  </>
}

function ContextMonitor({onLost, active, reduced, mode}) {
  const {gl, invalidate} = useThree()
  useEffect(() => {
    const lost = event => { event.preventDefault(); onLost() }
    gl.domElement.addEventListener('webglcontextlost', lost)
    return () => gl.domElement.removeEventListener('webglcontextlost', lost)
  }, [gl, onLost])
  useEffect(() => {
    if (!active || !reduced) return
    // During reduced motion, a small finite burst settles geometry after explicit UI changes.
    let frames = 0
    const draw = () => { invalidate(); if (++frames < 4) request = requestAnimationFrame(draw) }
    let request = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(request)
  }, [active, reduced, mode, invalidate])
  return null
}

export default function ProductCanvas(props) {
  const {low, active, reduced, mode, onLost} = props
  return <Canvas camera={{position: [0.5, 0.6, 6.7], fov: mode === 'hero' ? 34 : 33, near: 0.05, far: 60}}
    dpr={low ? 1 : [1, 1.65]} frameloop={!active ? 'never' : reduced ? 'demand' : 'always'}
    gl={{alpha: true, antialias: true, powerPreference: low ? 'low-power' : 'high-performance'}}>
    <ContextMonitor onLost={onLost} active={active} reduced={reduced} mode={mode}/>
    <Studio low={low}/>
    <Suspense fallback={null}><Product {...props}/></Suspense>
    {!low && !reduced && <Sparkles count={18} scale={[6, 4, 3]} size={1.1} speed={0.12} opacity={0.14} color="#f7f6f0"/>}
  </Canvas>
}
