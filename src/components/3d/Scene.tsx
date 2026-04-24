"use client";

import { Canvas } from '@react-three/fiber';
import { Environment, Float, Sparkles } from '@react-three/drei';
import { GlassOrb } from './GlassOrb';

export function Scene() {
  // Shared glass material config for consistency but slight variety
  const glassMaterialProps = {
    transmission: 1,
    opacity: 1,
    metalness: 0.2,
    roughness: 0.1,
    ior: 1.5,
    thickness: 2,
    envMapIntensity: 1,
    clearcoat: 1,
    clearcoatRoughness: 0.1,
    color: "#ffffff"
  };

  return (
    <div className="absolute inset-0 -z-10 h-screen w-full pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 7], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 2]}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 10, 5]} intensity={1.5} />
        <spotLight position={[-5, 5, -5]} angle={0.2} penumbra={1} intensity={1} color="#e2e8f0" />
        
        {/* Main Central Orb */}
        <Float speed={2} rotationIntensity={0.5} floatIntensity={1} floatingRange={[-0.1, 0.1]}>
          <GlassOrb />
        </Float>

        {/* Dynamic Background Elements */}
        
        {/* Floating Ring / Torus */}
        <Float speed={1.5} rotationIntensity={2} floatIntensity={2} floatingRange={[-0.5, 0.5]}>
          <mesh position={[-3, 1.5, -4]} scale={0.6}>
            <torusGeometry args={[1, 0.3, 32, 64]} />
            <meshPhysicalMaterial {...glassMaterialProps} color="#f8fafc" />
          </mesh>
        </Float>

        {/* Floating Icosahedron (Geometric crystal) */}
        <Float speed={3} rotationIntensity={1.5} floatIntensity={1.5} floatingRange={[-0.3, 0.3]}>
          <mesh position={[3.5, -1, -3]} scale={0.7}>
            <icosahedronGeometry args={[1, 0]} />
            <meshPhysicalMaterial {...glassMaterialProps} color="#f1f5f9" roughness={0.2} />
          </mesh>
        </Float>

        {/* Tiny Floating Orbs */}
        <Float speed={2.5} rotationIntensity={1} floatIntensity={3}>
          <mesh position={[-2, -2, -2]} scale={0.3}>
            <sphereGeometry args={[1, 32, 32]} />
            <meshPhysicalMaterial {...glassMaterialProps} color="#e2e8f0" />
          </mesh>
        </Float>
        <Float speed={1.8} rotationIntensity={1} floatIntensity={2}>
          <mesh position={[2, 2, -5]} scale={0.4}>
            <sphereGeometry args={[1, 32, 32]} />
            <meshPhysicalMaterial {...glassMaterialProps} color="#cbd5e1" />
          </mesh>
        </Float>

        {/* Magical Sparkles/Dust for depth */}
        <Sparkles 
          count={200} 
          scale={15} 
          size={2} 
          speed={0.2} 
          opacity={0.3} 
          color="#000000" 
        />
        <Sparkles 
          count={50} 
          scale={10} 
          size={4} 
          speed={0.4} 
          opacity={0.15} 
          color="#64748b" 
        />
        
        <Environment preset="city" />
      </Canvas>
    </div>
  );
}
