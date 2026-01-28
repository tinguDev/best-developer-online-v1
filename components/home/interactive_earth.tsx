"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Sphere, useTexture } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function Earth() {
  const texture = useTexture("/assets/earth.jpg");
  const earthRef = useRef<THREE.Mesh>(null);

  // AUTO ROTATION
  useFrame((_, delta) => {
    if (earthRef.current) {
      earthRef.current.rotation.y += delta * 0.25; // speed
    }
  });

  return (
    <Sphere ref={earthRef} args={[1.5, 64, 64]}>
      <meshStandardMaterial map={texture} />
    </Sphere>
  );
}

export default function InteractiveEarth() {
  return (
    <div className="w-full h-full min-h-[320px] sm:min-h-[400px] lg:min-h-[500px] overflow-hidden">
      <Canvas camera={{ position: [0, 0, 4], fov: 45 }}>
        {/* LIGHTS */}
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 3, 5]} intensity={1.2} />

        {/* EARTH */}
        <Earth />

        {/* DRAG ROTATION */}
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          rotateSpeed={0.6}
          enableDamping
          dampingFactor={0.05}
        />
      </Canvas>
    </div>
  );
}
