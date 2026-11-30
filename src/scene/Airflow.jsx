import {useMemo, useRef} from 'react'
import {useFrame} from '@react-three/fiber'
import {CatmullRomCurve3, Object3D, Vector3} from 'three'

export default function Airflow({enabled, reduced, low, progress}) {
  const particles = useRef()
  const paths = useMemo(() => Array.from({length: low ? 7 : 12}, (_, i) => {
    const x = (i % 4 - 1.5) * 0.36
    const depth = (Math.floor(i / 4) - 1) * 0.3 + 0.18
    return new CatmullRomCurve3([
      new Vector3(x, 1.05, depth), new Vector3(x * 1.07, 0.55, depth + 0.22),
      new Vector3(x + 0.13, -0.15, depth + 0.29), new Vector3(x * 1.28, -1.13, depth + 0.14),
      new Vector3(x * 1.4, -1.23, depth - 0.35), new Vector3(x, 0.65, depth - 0.54),
    ])
  }), [low])
  const dummy = useMemo(() => new Object3D(), [])
  const count = paths.length * 5
  useFrame(({clock}) => {
    if (!particles.current || !enabled) return
    for (let i = 0; i < count; i++) {
      const position = paths[i % paths.length].getPointAt(((reduced ? 1 : clock.elapsedTime * 0.15) + i / count) % 1)
      dummy.position.copy(position)
      dummy.scale.setScalar(0.55 + (i % 3) * 0.25)
      dummy.updateMatrix()
      particles.current.setMatrixAt(i, dummy.matrix)
    }
    particles.current.instanceMatrix.needsUpdate = true
  })
  return <group visible={enabled && (!progress || progress.current > 0.3)}>
    {paths.map((path, i) => <mesh key={i}>
      <tubeGeometry args={[path, low ? 20 : 40, 0.0035, 4, false]}/>
      <meshBasicMaterial color="#b8f36b" transparent opacity={0.22} depthWrite={false}/>
    </mesh>)}
    <instancedMesh ref={particles} args={[null, null, count]} frustumCulled={false}>
      <sphereGeometry args={[0.014, 5, 4]}/><meshBasicMaterial color="#b8f36b"/>
    </instancedMesh>
  </group>
}
