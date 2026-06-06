"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sphere, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

const AnimatedBackdropMesh = () => {
  const meshRef = useRef<THREE.Mesh>(null);

  // Smooth cinematic motion loops inside the requestAnimationFrame thread
  useFrame(({ clock }) => {
    if (meshRef.current) {
      // Elegant multi-axis rotation to keep the background fluid and changing
      meshRef.current.rotation.y = clock.getElapsedTime() * 0.08;
      meshRef.current.rotation.x = clock.getElapsedTime() * 0.04;
    }
  });

  return (
    // Scale bumped up to 2.5 so the moving shape populates more background real estate layout dynamically
    <Sphere ref={meshRef} args={[1.5, 64, 64]} scale={2.5} position={[1.5, -0.5, 0]}>
      <MeshDistortMaterial
        // New, deep pearlescent green-teal optimized for a dark background theme
        color="#043D2A" 
        attach="material"
        distort={0.35}  // Balanced distortion so that fluid waves look natural
        speed={1.4}     // Eased transition frequency rates
        roughness={0.2} // Decreased slightly for a more gloss/pearly surface, matching your image
      />
    </Sphere>
  );
};

export default function InteractiveGlobe() {
  return (
    // Fixed container pinned completely to the layout backdrop grid coordinates
    <div className="fixed inset-0 w-screen h-screen z-0 overflow-hidden pointer-events-none select-none">
      <Canvas camera={{ position: [0, 0, 5] }}>
        <ambientLight intensity={0.7} />
        <directionalLight position={[10, 8, 5]} intensity={1.5} />
        <directionalLight position={[-10, -5, -2]} intensity={0.5} />
        <AnimatedBackdropMesh />
      </Canvas>
    </div>
  );
}