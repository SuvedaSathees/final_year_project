import { Suspense, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, Float, Html } from '@react-three/drei';
import * as THREE from 'three';
import { Plant } from '@/lib/types';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Leaf, Droplets, Sun, ThermometerSun } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface PlantModelProps {
  plant: Plant;
  position: [number, number, number];
  onClick: () => void;
  isSelected: boolean;
}

const PlantModel = ({ plant, position, onClick, isSelected }: PlantModelProps) => {
  const plantColors: Record<string, string> = {
    'Tulsi (Holy Basil)': '#4a7c45',
    'Ashwagandha': '#6b8e6b',
    'Brahmi': '#5a9c50',
    'Neem': '#3a6c35',
    'Turmeric': '#c9a227',
    'Aloe Vera': '#7cb342',
    'Garlic': '#8fb384',
    'Amla Tree': '#4a7c45',
    'Cannabis Plant': '#2d5a27',
    'Hibiscus': '#e57373',
    'Lupine': '#7986cb',
    'Turmeric Plant': '#c9a227',
  };

  const color = plantColors[plant.name] || '#4a7c45';

  return (
    <group
      position={position}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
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
      <mesh position={[0, 0.3, 0]}>
        <cylinderGeometry args={[0.02, 0.02, 0.6, 8]} />
        <meshStandardMaterial color="#2d5a27" />
      </mesh>

      {/* Leaves cluster (Stylized) */}
      {[...Array(6)].map((_, i) => {
        const angle = (i * Math.PI * 2) / 6;
        const height = 0.2 + (i % 3) * 0.15;
        const radius = 0.12 + (i % 2) * 0.05;
        return (
          <mesh
            key={i}
            position={[
              Math.sin(angle) * radius,
              height,
              Math.cos(angle) * radius,
            ]}
            rotation={[Math.PI / 4, angle, 0]}
          >
            <sphereGeometry args={[0.07, 8, 8]} />
            <meshStandardMaterial
              color={color}
              flatShading
            />
          </mesh>
        );
      })}

      {/* Top/Flower */}
      <mesh position={[0, 0.6, 0]}>
        <icosahedronGeometry args={[0.08, 0]} />
        <meshStandardMaterial color="#e6a832" />
      </mesh>

      {/* Selection Glow */}
      {isSelected && (
        <mesh position={[0, -0.28, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.25, 0.3, 32]} />
          <meshStandardMaterial
            color="#e6a832"
            emissive="#e6a832"
            emissiveIntensity={2}
            transparent
            opacity={0.8}
          />
        </mesh>
      )}
    </group>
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
      className="absolute top-4 right-4 w-80 max-h-[calc(100%-2rem)] overflow-auto glass rounded-2xl p-5 shadow-elevated z-10"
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
    const radius = 2.5;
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
          camera={{ position: [0, 5, 8], fov: 35 }}
        >
          <ambientLight intensity={0.7} />
          <directionalLight position={[10, 10, 5]} intensity={1.2} castShadow />
          <pointLight position={[-5, 5, -5]} intensity={0.5} color="#ffd700" />

          {/* Ground */}
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.31, 0]} receiveShadow>
            <circleGeometry args={[5, 64]} />
            <meshStandardMaterial color="#4a3b2a" roughness={0.9} />
          </mesh>

          {/* Decorative rings - Lighter Brown/Gold */}
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.3, 0]}>
            <ringGeometry args={[2.4, 2.5, 64]} />
            <meshStandardMaterial color="#6b5a4a" roughness={0.8} />
          </mesh>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.3, 0]}>
            <ringGeometry args={[2.6, 2.7, 64]} />
            <meshStandardMaterial color="#8b7b6b" roughness={0.7} />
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

          <Environment preset="forest" />
        </Canvas>
      </Suspense>

      {/* Plant details panel - non-animated */}
      {selectedPlant && (
        <PlantDetailsPanel
          key={selectedPlant.id}
          plant={selectedPlant}
          onClose={() => setSelectedPlant(null)}
        />
      )}
    </div>
  );
};
