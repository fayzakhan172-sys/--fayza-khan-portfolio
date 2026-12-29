"use client";

import React, { Component, ReactNode, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, OrbitControls, Stars } from "@react-three/drei";
import * as THREE from "three";

interface ErrorBoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<
  { children: ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="absolute inset-0 bg-gradient-to-br from-purple-950/35 via-void to-cyan-950/30" />
      );
    }
    return this.props.children;
  }
}

function CyberGlobe() {
  const globeRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);

  const pointPositions = useMemo(() => {
    const count = 420;
    const positions = new Float32Array(count * 3);
    const phi = Math.PI * (3 - Math.sqrt(5));
    const radius = 1.88;

    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = phi * i;
      positions[i * 3] = Math.cos(theta) * r * radius;
      positions[i * 3 + 1] = y * radius;
      positions[i * 3 + 2] = Math.sin(theta) * r * radius;
    }
    return positions;
  }, []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (globeRef.current) {
      globeRef.current.rotation.y = t * 0.14;
      globeRef.current.rotation.x = Math.sin(t * 0.2) * 0.08;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = t * 0.22;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z = -t * 0.18;
    }
  });

  return (
    <group ref={globeRef}>
      <mesh>
        <icosahedronGeometry args={[1.82, 3]} />
        <meshBasicMaterial
          color="#6366f1"
          wireframe
          transparent
          opacity={0.18}
        />
      </mesh>

      <mesh>
        <sphereGeometry args={[1.35, 32, 32]} />
        <meshStandardMaterial
          color="#0f172a"
          emissive="#4c1d95"
          emissiveIntensity={0.45}
          roughness={0.4}
          metalness={0.7}
          transparent
          opacity={0.65}
        />
      </mesh>

      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[pointPositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.045}
          color="#22d3ee"
          transparent
          opacity={0.9}
          sizeAttenuation
        />
      </points>

      <mesh ref={ring1Ref} rotation={[Math.PI / 3, 0.3, 0]}>
        <torusGeometry args={[2.35, 0.012, 16, 120]} />
        <meshBasicMaterial color="#a855f7" transparent opacity={0.55} />
      </mesh>

      <mesh ref={ring2Ref} rotation={[-Math.PI / 4, -0.4, 0]}>
        <torusGeometry args={[2.65, 0.01, 16, 120]} />
        <meshBasicMaterial color="#06b6d4" transparent opacity={0.4} />
      </mesh>
    </group>
  );
}

function FloatingNodes() {
  const nodes = [
    { pos: [-3.4, 1.4, -1.2] as [number, number, number], color: "#a855f7", size: 0.22 },
    { pos: [3.2, -1.3, -0.8] as [number, number, number], color: "#22d3ee", size: 0.2 },
    { pos: [-2.8, -1.7, 0.6] as [number, number, number], color: "#3b82f6", size: 0.18 },
    { pos: [3.5, 1.6, -1.6] as [number, number, number], color: "#c084fc", size: 0.16 },
  ];

  return (
    <>
      {nodes.map((node, idx) => (
        <Float key={idx} speed={1.8 + idx * 0.3} rotationIntensity={1.2} floatIntensity={1.4}>
          <mesh position={node.pos}>
            <octahedronGeometry args={[node.size, 0]} />
            <meshStandardMaterial
              color={node.color}
              emissive={node.color}
              emissiveIntensity={0.65}
              wireframe
            />
          </mesh>
        </Float>
      ))}
    </>
  );
}

export default function HeroScene3D() {
  return (
    <WebGLErrorBoundary>
      <div className="absolute inset-0 pointer-events-auto">
        <Canvas
          camera={{ position: [0, 0, 6.2], fov: 46 }}
          dpr={[1, 1.75]}
          gl={{ antialias: true, alpha: true }}
        >
          <ambientLight intensity={0.65} />
          <pointLight position={[6, 6, 6]} intensity={2.2} color="#22d3ee" />
          <pointLight position={[-6, -4, 4]} intensity={2.0} color="#a855f7" />
          <Stars radius={45} depth={30} count={1400} factor={2.6} saturation={0.3} fade speed={0.8} />
          <CyberGlobe />
          <FloatingNodes />
          <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.35} />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
