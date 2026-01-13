import { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, Float, Text3D, Center } from '@react-three/drei';
import * as THREE from 'three';

// Simple procedural plant geometry
const Plant = ({ position, color, scale = 1 }: { position: [number, number, number]; color: string; scale?: number }) => {
  const meshRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5 + position[0]) * 0.1;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.2} floatIntensity={0.3}>
      <group ref={meshRef} position={position} scale={scale}>
        {/* Stem */}
        <mesh position={[0, 0.3, 0]}>
          <cylinderGeometry args={[0.02, 0.03, 0.6, 8]} />
          <meshStandardMaterial color="#2d5a27" />
        </mesh>
        {/* Leaves */}
        {[0, 1, 2, 3, 4].map((i) => (
          <mesh
            key={i}
            position={[
              Math.sin((i * Math.PI * 2) / 5) * 0.15,
              0.4 + i * 0.08,
              Math.cos((i * Math.PI * 2) / 5) * 0.15,
            ]}
            rotation={[Math.PI / 4, (i * Math.PI * 2) / 5, 0]}
          >
            <sphereGeometry args={[0.12, 8, 8]} />
            <meshStandardMaterial color={color} flatShading />
          </mesh>
        ))}
        {/* Flower/Top */}
        <mesh position={[0, 0.75, 0]}>
          <dodecahedronGeometry args={[0.1, 0]} />
          <meshStandardMaterial color="#e6a832" metalness={0.3} roughness={0.6} />
        </mesh>
      </group>
    </Float>
  );
};

// Ground plane
const Ground = () => {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.1, 0]} receiveShadow>
      <circleGeometry args={[4, 64]} />
      <meshStandardMaterial color="#3d2817" roughness={0.9} />
    </mesh>
  );
};

// Garden scene
const GardenScene = () => {
  const plants = [
    { position: [0, 0, 0] as [number, number, number], color: '#4a7c45', scale: 1.2 },
    { position: [-1.2, 0, 0.5] as [number, number, number], color: '#5a8c55', scale: 0.9 },
    { position: [1.2, 0, 0.3] as [number, number, number], color: '#3a6c35', scale: 1.0 },
    { position: [-0.6, 0, -0.8] as [number, number, number], color: '#4a8c40', scale: 0.8 },
    { position: [0.8, 0, -0.6] as [number, number, number], color: '#5a9c50', scale: 0.85 },
    { position: [0, 0, 1] as [number, number, number], color: '#3a7c30', scale: 0.95 },
  ];

  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 5, 5]} intensity={1} castShadow />
      <pointLight position={[-5, 3, -5]} intensity={0.5} color="#ffd700" />
      
      <Ground />
      
      {plants.map((plant, index) => (
        <Plant key={index} {...plant} />
      ))}
      
      <Environment preset="forest" background={false} />
      <OrbitControls
        enablePan={false}
        enableZoom={true}
        minDistance={2}
        maxDistance={8}
        minPolarAngle={Math.PI / 6}
        maxPolarAngle={Math.PI / 2.2}
        autoRotate
        autoRotateSpeed={0.5}
      />
    </>
  );
};

// Loading fallback
const LoadingFallback = () => (
  <div className="absolute inset-0 flex items-center justify-center bg-muted/50">
    <div className="flex flex-col items-center gap-3">
      <div className="w-12 h-12 rounded-full border-4 border-primary border-t-transparent animate-spin" />
      <p className="text-sm text-muted-foreground">Loading 3D Garden...</p>
    </div>
  </div>
);

interface Garden3DProps {
  className?: string;
}

export const Garden3D = ({ className = '' }: Garden3DProps) => {
  return (
    <div className={`relative w-full h-full min-h-[400px] rounded-2xl overflow-hidden ${className}`}>
      <Suspense fallback={<LoadingFallback />}>
        <Canvas
          shadows
          camera={{ position: [3, 2, 3], fov: 50 }}
          style={{ background: 'transparent' }}
        >
          <GardenScene />
        </Canvas>
      </Suspense>
      <div className="absolute bottom-4 left-4 glass rounded-lg px-3 py-2">
        <p className="text-xs text-muted-foreground">Drag to rotate • Scroll to zoom</p>
      </div>
    </div>
  );
};
