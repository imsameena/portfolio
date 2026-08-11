import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import * as THREE from "three";

function CoreShape() {
  const groupRef = useRef<THREE.Group>(null);
  const pointer = useRef({ x: 0, y: 0 });

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.15;
    groupRef.current.rotation.x += delta * 0.03;

    // Gentle parallax toward the pointer, without hijacking scroll/drag.
    pointer.current.x = THREE.MathUtils.lerp(
      pointer.current.x,
      state.pointer.x,
      0.03
    );
    pointer.current.y = THREE.MathUtils.lerp(
      pointer.current.y,
      state.pointer.y,
      0.03
    );
    groupRef.current.rotation.y += pointer.current.x * 0.0008;
    groupRef.current.rotation.x -= pointer.current.y * 0.0008;
  });

  return (
    <group ref={groupRef}>
      <mesh>
        <icosahedronGeometry args={[1.6, 1]} />
        <meshBasicMaterial color="#7c5cff" wireframe transparent opacity={0.55} />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[1.6, 1]} />
        <meshBasicMaterial color="#22d3ee" wireframe opacity={0.12} transparent />
      </mesh>

      <Float speed={1.8} rotationIntensity={1.1} floatIntensity={1.6}>
        <mesh position={[2.6, 1.1, -1]}>
          <torusGeometry args={[0.42, 0.12, 16, 48]} />
          <meshBasicMaterial color="#22d3ee" wireframe transparent opacity={0.7} />
        </mesh>
      </Float>

      <Float speed={2.2} rotationIntensity={1.4} floatIntensity={2} >
        <mesh position={[-2.4, -0.8, -0.6]}>
          <octahedronGeometry args={[0.36, 0]} />
          <meshBasicMaterial color="#34e0a1" wireframe transparent opacity={0.7} />
        </mesh>
      </Float>

      <Float speed={1.4} rotationIntensity={0.8} floatIntensity={1.2}>
        <mesh position={[1.6, -1.6, 0.4]}>
          <boxGeometry args={[0.4, 0.4, 0.4]} />
          <meshBasicMaterial color="#7c5cff" wireframe transparent opacity={0.6} />
        </mesh>
      </Float>
    </group>
  );
}

export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 45 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
    >
      <Suspense fallback={null}>
        <Sparkles count={80} scale={7} size={1.6} speed={0.25} color="#8891a7" />
        <CoreShape />
      </Suspense>
    </Canvas>
  );
}
