import { useRef } from 'react'; import { Canvas, useFrame } from '@react-three/fiber'; import { Float, Environment, Lightformer } from '@react-three/drei'; import * as THREE from 'three';
function Shapes({ mobile, still }) {
  const g = useRef();
  useFrame((s, d) => { if (!g.current || still) return; g.current.rotation.y += d * .08;
    g.current.rotation.x = THREE.MathUtils.lerp(g.current.rotation.x, s.pointer.y * .25, .04);
    g.current.position.x = THREE.MathUtils.lerp(g.current.position.x, s.pointer.x * .3, .04); });
  const glass = <meshPhysicalMaterial transmission={1} roughness={.12} thickness={1.2} ior={1.4} color="#C4B5FD" attenuationColor="#A78BFA" attenuationDistance={2.5} />;
  return <Float speed={still ? 0 : 1.2} rotationIntensity={.3} floatIntensity={.6}><group ref={g}>
    <mesh rotation={[.6,.3,0]}><icosahedronGeometry args={[1.25, 0]} />{glass}</mesh>
    <mesh scale={1.75}><icosahedronGeometry args={[1, 1]} /><meshBasicMaterial wireframe color="#A78BFA" transparent opacity={.22} /></mesh>
    <mesh rotation={[1.2,0,.4]}><torusGeometry args={[2.1, .018, 16, 160]} /><meshStandardMaterial color="#C4B5FD" emissive="#A78BFA" emissiveIntensity={.6} /></mesh>
    {!mobile && <>
      <mesh rotation={[-.4,.9,1.1]}><torusGeometry args={[2.5, .01, 12, 160]} /><meshStandardMaterial color="#77727F" /></mesh>
      {[[1.9,1.1,.4],[-1.8,-.9,.6],[.6,-1.9,-.5]].map((p, i) => <mesh key={i} position={p} rotation={[i, i*.7, 0]} scale={.32}><octahedronGeometry />{glass}</mesh>)}
    </>}
  </group></Float>;
}
export default function Sculpture({ mobile, still }) {
  return <Canvas eventSource={document.documentElement} eventPrefix="client" dpr={mobile ? [1, 1.25] : [1, 1.75]} camera={{ position: [0, 0, 6.5], fov: 42 }} gl={{ antialias: !mobile, alpha: true }}>
    <ambientLight intensity={.3} /><directionalLight position={[4, 5, 3]} intensity={1.4} color="#C4B5FD" />
    <Shapes mobile={mobile} still={still} />
    <Environment resolution={mobile ? 64 : 256}><Lightformer intensity={3} color="#A78BFA" position={[0, 4, -4]} scale={[8, 2, 1]} />
      <Lightformer intensity={2} color="#F5F3FA" position={[-5, 0, 2]} scale={[2, 6, 1]} /><Lightformer intensity={1.5} color="#C4B5FD" position={[5, -2, 1]} scale={[2, 4, 1]} /></Environment>
  </Canvas>;
}