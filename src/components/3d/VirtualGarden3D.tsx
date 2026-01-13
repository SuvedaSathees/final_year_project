import { Suspense, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, Float, Html } from '@react-three/drei';
import * as THREE from 'three';
import { Plant } from '@/lib/types';
import { motion } from 'framer-motion';
import { X, Leaf, Droplets, Sun, ThermometerSun } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface PlantModelProps {
  plant: Plant;
  position: [number, number, number];
  onClick: () => void;
  isSelected: boolean;
}

const PlantModel = ({ plant, position, onClick, isSelected }: PlantModelProps) => {
  const meshRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3 + position[0]) * 0.05;
      if (hovered || isSelected) {
        meshRef.current.scale.lerp(new THREE.Vector3(1.1, 1.1, 1.1), 0.1);
      } else {
        meshRef.current.scale.lerp(new THREE.Vector3(1, 1, 1), 0.1);
      }
    }
  });

  const plantColors: Record<string, string> = {
    'Tulsi (Holy Basil)': '#4a7c45',
    'Ashwagandha': '#6b8e6b',
    'Brahmi': '#5a9c50',
    'Neem': '#3a6c35',
    'Turmeric': '#c9a227',
    'Aloe Vera': '#7cb342',
  };

  const color = plantColors[plant.name] || '#4a7c45';

  return (
    <Float speed={1.5} rotationIntensity={0.1} floatIntensity={0.2}>
      <group
        ref={meshRef}
        position={position}
        onClick={onClick}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        {/* Pot */}
        <mesh position={[0, -0.15, 0]}>
          <cylinderGeometry args={[0.2, 0.15, 0.3, 16]} />
          <meshStandardMaterial color="#8B4513" roughness={0.8} />
        </mesh>
        
        {/* Soil */}
        <mesh position={[0, 0, 0]}>
          <cylinderGeometry args={[0.18, 0.18, 0.05, 16]} />
          <meshStandardMaterial color="#3d2817" roughness={1} />
        </mesh>

        {/* Main stem */}
        <mesh position={[0, 0.35, 0]}>
          <cylinderGeometry args={[0.02, 0.025, 0.7, 8]} />
          <meshStandardMaterial color="#2d5a27" />
        </mesh>

        {/* Leaves cluster */}
        {[...Array(8)].map((_, i) => {
          const angle = (i * Math.PI * 2) / 8;
          const height = 0.3 + (i % 3) * 0.15;
          const radius = 0.15 + (i % 2) * 0.05;
          return (
            <mesh
              key={i}
              position={[
                Math.sin(angle) * radius,
                height,
                Math.cos(angle) * radius,
              ]}
              rotation={[Math.PI / 4 + Math.random() * 0.2, angle, 0]}
            >
              <sphereGeometry args={[0.08 + Math.random() * 0.03, 8, 8]} />
              <meshStandardMaterial 
                color={color} 
                flatShading 
                emissive={isSelected || hovered ? color : '#000000'}
                emissiveIntensity={isSelected || hovered ? 0.2 : 0}
              />
            </mesh>
          );
        })}

        {/* Top/Flower */}
        <mesh position={[0, 0.7, 0]}>
          <icosahedronGeometry args={[0.08, 0]} />
          <meshStandardMaterial 
            color="#e6a832" 
            metalness={0.4} 
            roughness={0.5}
            emissive={isSelected || hovered ? '#e6a832' : '#000000'}
            emissiveIntensity={isSelected || hovered ? 0.3 : 0}
          />
        </mesh>

        {/* Hover label */}
        {hovered && !isSelected && (
          <Html position={[0, 1, 0]} center>
            <div className="glass px-3 py-1 rounded-full whitespace-nowrap">
              <span className="text-sm font-medium">{plant.name}</span>
            </div>
          </Html>
        )}
      </group>
    </Float>
  );
};

interface PlantDetailsPanelProps {
  plant: Plant;
  onClose: () => void;
}

const PlantDetailsPanel = ({ plant, onClose }: PlantDetailsPanelProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      className="absolute top-4 right-4 w-80 max-h-[calc(100%-2rem)] overflow-auto glass rounded-2xl p-5 shadow-elevated"
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="font-display text-xl font-semibold text-foreground">{plant.name}</h3>
          <p className="text-sm text-muted-foreground italic">{plant.scientificName}</p>
        </div>
        <Button variant="ghost" size="icon" onClick={onClose}>
          <X className="w-4 h-4" />
        </Button>
      </div>

      <div className="space-y-4">
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-primary/10">
          <Leaf className="w-4 h-4 text-primary" />
          <span className="text-sm font-medium">{plant.ayushSystem}</span>
        </div>

        <div>
          <h4 className="text-sm font-semibold mb-2">Medicinal Uses</h4>
          <ul className="space-y-1">
            {plant.medicinalUses.map((use, index) => (
              <li key={index} className="text-sm text-muted-foreground flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-leaf" />
                {use}
              </li>
            ))}
          </ul>
        </div>

        <p className="text-sm text-muted-foreground leading-relaxed">{plant.description}</p>

        <div className="grid grid-cols-2 gap-2">
          <div className="p-3 rounded-lg bg-muted">
            <div className="flex items-center gap-2 mb-1">
              <Sun className="w-4 h-4 text-gold" />
              <span className="text-xs font-medium">Season</span>
            </div>
            <p className="text-xs text-muted-foreground">{plant.cultivationInfo.season.split(' ')[0]}</p>
          </div>
          <div className="p-3 rounded-lg bg-muted">
            <div className="flex items-center gap-2 mb-1">
              <ThermometerSun className="w-4 h-4 text-secondary" />
              <span className="text-xs font-medium">Climate</span>
            </div>
            <p className="text-xs text-muted-foreground">{plant.cultivationInfo.climate.split(',')[0]}</p>
          </div>
          <div className="p-3 rounded-lg bg-muted">
            <div className="flex items-center gap-2 mb-1">
              <Droplets className="w-4 h-4 text-blue-500" />
              <span className="text-xs font-medium">Watering</span>
            </div>
            <p className="text-xs text-muted-foreground">{plant.cultivationInfo.wateringSchedule.split(',')[0]}</p>
          </div>
          <div className="p-3 rounded-lg bg-muted">
            <div className="flex items-center gap-2 mb-1">
              <Leaf className="w-4 h-4 text-earth" />
              <span className="text-xs font-medium">Soil</span>
            </div>
            <p className="text-xs text-muted-foreground">{plant.cultivationInfo.soilType.split(',')[0]}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

interface VirtualGarden3DProps {
  plants: Plant[];
  className?: string;
}

export const VirtualGarden3D = ({ plants, className = '' }: VirtualGarden3DProps) => {
  const [selectedPlant, setSelectedPlant] = useState<Plant | null>(null);

  // Arrange plants in a circular pattern
  const getPlantPosition = (index: number, total: number): [number, number, number] => {
    const radius = 2;
    const angle = (index * Math.PI * 2) / total;
    return [Math.sin(angle) * radius, 0, Math.cos(angle) * radius];
  };

  return (
    <div className={`relative w-full h-full min-h-[500px] rounded-2xl overflow-hidden bg-gradient-to-b from-muted to-background ${className}`}>
      <Suspense fallback={
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex flex-col items-center gap-3">
            <div className="w-12 h-12 rounded-full border-4 border-primary border-t-transparent animate-spin" />
            <p className="text-sm text-muted-foreground">Loading Virtual Garden...</p>
          </div>
        </div>
      }>
        <Canvas
          shadows
          camera={{ position: [0, 3, 5], fov: 45 }}
        >
          <ambientLight intensity={0.6} />
          <directionalLight position={[10, 10, 5]} intensity={1} castShadow />
          <pointLight position={[-5, 5, -5]} intensity={0.4} color="#ffd700" />

          {/* Ground */}
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.3, 0]} receiveShadow>
            <circleGeometry args={[5, 64]} />
            <meshStandardMaterial color="#3d2817" roughness={0.95} />
          </mesh>

          {/* Decorative ring */}
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.28, 0]}>
            <ringGeometry args={[1.8, 2.2, 64]} />
            <meshStandardMaterial color="#5a3d2a" roughness={0.9} />
          </mesh>

          {/* Plants */}
          {plants.map((plant, index) => (
            <PlantModel
              key={plant.id}
              plant={plant}
              position={getPlantPosition(index, plants.length)}
              onClick={() => setSelectedPlant(selectedPlant?.id === plant.id ? null : plant)}
              isSelected={selectedPlant?.id === plant.id}
            />
          ))}

          <Environment preset="forest" background={false} />
          <OrbitControls
            enablePan={false}
            enableZoom={true}
            minDistance={3}
            maxDistance={10}
            minPolarAngle={Math.PI / 6}
            maxPolarAngle={Math.PI / 2.2}
            autoRotate={!selectedPlant}
            autoRotateSpeed={0.3}
          />
        </Canvas>
      </Suspense>

      {/* Plant details panel */}
      {selectedPlant && (
        <PlantDetailsPanel plant={selectedPlant} onClose={() => setSelectedPlant(null)} />
      )}

      {/* Instructions */}
      <div className="absolute bottom-4 left-4 glass rounded-lg px-4 py-2">
        <p className="text-xs text-muted-foreground">
          Click a plant to view details • Drag to rotate • Scroll to zoom
        </p>
      </div>
    </div>
  );
};
