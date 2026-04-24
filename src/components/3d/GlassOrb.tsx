"use client";

import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Mesh, MathUtils } from 'three';

export function GlassOrb() {
  const meshRef = useRef<Mesh>(null);
  const { viewport, mouse } = useThree();

  useFrame((state, delta) => {
    if (!meshRef.current) return;
    
    // Slow base rotation
    meshRef.current.rotation.y += delta * 0.1;
    meshRef.current.rotation.x += delta * 0.05;

    // Subtle parallax effect on mouse move
    const targetX = (mouse.x * viewport.width) / 20;
    const targetY = (mouse.y * viewport.height) / 20;
    
    // Smooth dampening
    meshRef.current.position.x = MathUtils.lerp(meshRef.current.position.x, targetX, 0.05);
    meshRef.current.position.y = MathUtils.lerp(meshRef.current.position.y, targetY, 0.05);
  });

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[1.5, 64, 64]} />
      {/* High-end glass material */}
      <meshPhysicalMaterial
        color="#ffffff"
        transmission={1} // glass effect
        opacity={1}
        metalness={0.1}
        roughness={0.05}
        ior={1.5}
        thickness={2}
        envMapIntensity={1}
        clearcoat={1}
        clearcoatRoughness={0.1}
      />
    </mesh>
  );
}
