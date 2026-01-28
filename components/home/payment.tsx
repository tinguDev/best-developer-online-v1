"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Text, OrbitControls, Float } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function Currency({
  label,
  position,
  color,
}: {
  label: string;
  position: [number, number, number];
  color: string;
}) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.6;
    }
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <Text
        ref={ref}
        position={position}
        fontSize={0.6}
        color={color}
        anchorX="center"
        anchorY="middle"
      >
        {label}
      </Text>
    </Float>
  );
}

export default function Payment3D() {
  return (
    <div className="w-full h-[320px] sm:h-[380px]">
      <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
        <ambientLight intensity={0.8} />
        <directionalLight position={[5, 5, 5]} intensity={1.2} />

        {/* CURRENCIES */}
        <Currency label="₿ BTC" position={[-2, 0, 0]} color="#f7931a" />
        <Currency label="$ USD" position={[0, 1.2, 0]} color="#22c55e" />
        <Currency label="€ EUR" position={[2, 0, 0]} color="#3b82f6" />
        <Currency label="₹ INR" position={[0, -1.2, 0]} color="#a855f7" />

        {/* USER INTERACTION */}
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          rotateSpeed={0.6}
        />
      </Canvas>
    </div>
  );
}
