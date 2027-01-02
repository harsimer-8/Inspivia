"use client";
import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

type V = [number, number, number];
const BODY = "#4a2016", ORANGE = "#E86C34";

function Limb({ a, b, r = 0.11, c = BODY }: { a: V; b: V; r?: number; c?: string }) {
  const A = new THREE.Vector3(...a), d = new THREE.Vector3(...b).sub(A), len = d.length();
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize());
  return (
    <mesh position={A.addScaledVector(d, 0.5)} quaternion={q}>
      <capsuleGeometry args={[r, len, 6, 14]} />
      <meshStandardMaterial color={c} roughness={0.35} metalness={0.4} />
    </mesh>
  );
}

function Archer() {
  const g = useRef<THREE.Group>(null), ring = useRef<THREE.Mesh>(null), star = useRef<THREE.Mesh>(null);
  const mouse = useRef({ x: 0, y: 0 });
  useFrame(({ clock, size }) => {
    const t = clock.elapsedTime;
    if (!g.current) return;
    const wide = size.width > 900;
    g.current.position.set(wide ? size.width / size.height * 1.3 : 0, Math.sin(t) * 0.08 - 0.2, 0);
    g.current.scale.setScalar(wide ? 1 : 0.65);
    g.current.rotation.y = THREE.MathUtils.lerp(g.current.rotation.y, mouse.current.x * 0.6 - 0.15, 0.05);
    g.current.rotation.x = THREE.MathUtils.lerp(g.current.rotation.x, mouse.current.y * 0.15, 0.05);
    if (ring.current) ring.current.rotation.z = t * 0.7;
    if (star.current) star.current.scale.setScalar(1 + Math.sin(t * 3) * 0.15);
  });
  useFrame(({ pointer }) => { mouse.current = { x: pointer.x, y: -pointer.y }; });
  return (
    <group ref={g}>
      <mesh position={[0, 1.05, 0]}><sphereGeometry args={[0.23, 32, 32]} /><meshStandardMaterial color={BODY} metalness={0.4} roughness={0.35} /></mesh>
      <Limb a={[-0.02, 0.7, 0]} b={[-0.12, 0.05, 0]} r={0.19} />
      <Limb a={[-0.12, 0, 0]} b={[-0.45, -0.55, 0.1]} /><Limb a={[-0.45, -0.55, 0.1]} b={[-0.7, -1.2, 0.1]} r={0.09} />
      <Limb a={[-0.1, 0, 0]} b={[0.45, -0.1, -0.1]} /><Limb a={[0.45, -0.1, -0.1]} b={[0.35, -0.65, -0.1]} r={0.09} />
      <Limb a={[0, 0.7, 0]} b={[0.85, 1.15, 0.1]} r={0.08} />
      <Limb a={[0, 0.65, 0]} b={[-0.5, 0.45, 0.2]} r={0.08} /><Limb a={[-0.5, 0.45, 0.2]} b={[0, 0.72, 0.2]} r={0.07} />
      <mesh position={[0.45, 1, 0.1]} rotation={[0, 0, -0.75]}><torusGeometry args={[0.75, 0.035, 10, 48, Math.PI]} /><meshStandardMaterial color="#2c1e1a" /></mesh>
      <Limb a={[-0.05, 0.7, 0.2]} b={[1.35, 1.45, 0.15]} r={0.018} c="#2c1e1a" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <Limb key={i} a={[-0.2, 0.6 - i * 0.05, -0.15]} b={[-1.55 + i * 0.17, 1.55 - i * 0.28, -0.5]} r={0.075 - i * 0.004} c={i % 2 ? "#C83E0A" : ORANGE} />
      ))}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <mesh key={i} position={[-1.25 + i * 0.4, -1.75 + i * 0.16, 0]}>
          <boxGeometry args={[0.42, 0.16 + i * 0.32, 0.8]} />
          <meshStandardMaterial color={i % 2 ? "#8f3520" : "#6b2a1b"} />
        </mesh>
      ))}
      <group position={[0, -0.1, 0]} rotation={[1.3, -0.35, 0]}>
        <mesh ref={ring}><torusGeometry args={[1.5, 0.03, 10, 100, 5.4]} /><meshStandardMaterial color={ORANGE} emissive={ORANGE} emissiveIntensity={1.4} /></mesh>
      </group>
      <mesh ref={star} position={[1.55, 1.65, 0.15]}>
        <octahedronGeometry args={[0.26]} />
        <meshStandardMaterial color="#ffb060" emissive="#ff7a20" emissiveIntensity={1.8} />
        <pointLight color="#ff9b45" intensity={6} />
      </mesh>
    </group>
  );
}

export default function HeroCanvas() {
  return (
    <div className="absolute inset-0 opacity-30 lg:opacity-100">
      <Canvas camera={{ position: [0, 0, 6], fov: 45 }} dpr={[1, 1.6]} eventSource={typeof document !== "undefined" ? document.body : undefined} eventPrefix="client">
        <ambientLight intensity={1.1} />
        <directionalLight position={[3, 4, 5]} intensity={2.2} color="#ffe0c4" />
        <directionalLight position={[-4, 1, -2]} intensity={1.5} color="#E86C34" />
        <Archer />
      </Canvas>
    </div>
  );
}
