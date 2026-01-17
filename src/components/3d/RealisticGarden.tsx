import { Suspense, useState, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows, Html } from '@react-three/drei';
import * as THREE from 'three';
import { Plant } from '@/lib/types';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Leaf, Droplets, Sun, ThermometerSun, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { RealisticPlant } from './RealisticPlant';

// Circular rotating platform for plants
const RotatingPlatform = ({ children, speed = 0.15 }: { children: React.ReactNode; speed?: number }) => {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (groupRef.current) {
      // Smooth circular rotation with slight variation
      groupRef.current.rotation.y += speed * 0.01 + Math.sin(state.clock.elapsedTime * 0.1) * 0.001;
    }
  });

  return <group ref={groupRef}>{children}</group>;
};

// Natural ground with soft gradient
const NaturalGround = () => {
  return (
    <group>
      {/* Main ground plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow>
        <circleGeometry args={[6, 64]} />
        <meshStandardMaterial color="#2d4a25" roughness={0.92} />
      </mesh>
      {/* Inner decorative circle */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <ringGeometry args={[1.8, 2.2, 48]} />
        <meshStandardMaterial color="#3a5a30" roughness={0.88} />
      </mesh>
    </group>
  );
};

// Plant name label
const PlantLabel = ({ name, position }: { name: string; position: [number, number, number] }) => {
  return (
    <Html position={[position[0], position[1] + 0.5, position[2]]} center>
      <div className="px-3 py-1.5 rounded-full bg-background/95 backdrop-blur-sm shadow-lg border border-border whitespace-nowrap">
        <span className="text-sm font-medium">{name}</span>
      </div>
    </Html>
  );
};

interface PlantDetailsPanelProps {
  plant: Plant;
  onClose: () => void;
  onSave: () => void;
  isSaved: boolean;
}

const PlantDetailsPanel = ({ plant, onClose, onSave, isSaved }: PlantDetailsPanelProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      className="absolute top-4 right-4 w-96 max-h-[calc(100%-2rem)] overflow-auto bg-background/95 backdrop-blur-md rounded-2xl p-6 shadow-2xl border border-border"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="font-display text-2xl font-bold text-foreground">{plant.name}</h3>
          <p className="text-sm text-muted-foreground italic">{plant.scientificName}</p>
        </div>
        <div className="flex gap-2">
          <Button variant="ghost" size="icon" onClick={onSave}>
            <Heart className={`w-4 h-4 ${isSaved ? 'fill-red-500 text-red-500' : ''}`} />
          </Button>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <div className="space-y-5">
        <div className="flex items-center gap-2">
          <div className="px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium">
            {plant.ayushSystem}
          </div>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed">{plant.description}</p>
        <div>
          <h4 className="text-sm font-semibold mb-2 flex items-center gap-2">
            <Leaf className="w-4 h-4 text-leaf" />
            Medicinal Uses
          </h4>
          <ul className="space-y-1.5">
            {plant.medicinalUses.map((use, index) => (
              <li key={index} className="text-sm text-muted-foreground flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-leaf mt-1.5 flex-shrink-0" />
                {use}
              </li>
            ))}
          </ul>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="p-3 rounded-xl bg-muted/50">
            <div className="flex items-center gap-2 mb-1">
              <Sun className="w-4 h-4 text-gold" />
              <span className="text-xs font-medium">Season</span>
            </div>
            <p className="text-xs text-muted-foreground">{plant.cultivationInfo.season.split('(')[0]}</p>
          </div>
          <div className="p-3 rounded-xl bg-muted/50">
            <div className="flex items-center gap-2 mb-1">
              <ThermometerSun className="w-4 h-4 text-secondary" />
              <span className="text-xs font-medium">Climate</span>
            </div>
            <p className="text-xs text-muted-foreground">{plant.cultivationInfo.climate.split(',')[0]}</p>
          </div>
          <div className="p-3 rounded-xl bg-muted/50">
            <div className="flex items-center gap-2 mb-1">
              <Droplets className="w-4 h-4 text-blue-500" />
              <span className="text-xs font-medium">Watering</span>
            </div>
            <p className="text-xs text-muted-foreground">{plant.cultivationInfo.wateringSchedule.split(',')[0]}</p>
          </div>
          <div className="p-3 rounded-xl bg-muted/50">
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

interface RealisticGardenProps {
  plants: Plant[];
  className?: string;
}

export const RealisticGarden = ({ plants, className = '' }: RealisticGardenProps) => {
  const [selectedPlant, setSelectedPlant] = useState<Plant | null>(null);
  const [hoveredPlant, setHoveredPlant] = useState<Plant | null>(null);
  const [savedPlants, setSavedPlants] = useState<string[]>([]);

  const plantTypeMap: Record<string, 'garlic' | 'amla' | 'cannabis' | 'aloe' | 'hibiscus' | 'lupine' | 'neem' | 'turmeric' | 'rosemary'> = {
    'Garlic': 'garlic',
    'Amla Tree': 'amla',
    'Cannabis Plant': 'cannabis',
    'Aloe Vera': 'aloe',
    'Hibiscus': 'hibiscus',
    'Lupine': 'lupine',
    'Neem Tree': 'neem',
    'Turmeric Plant': 'turmeric',
    'Rosemary': 'rosemary',
  };

  // Circular arrangement
  const getPlantPosition = (index: number, total: number): [number, number, number] => {
    const radius = 2;
    const angle = (index / total) * Math.PI * 2 - Math.PI / 2;
    return [Math.cos(angle) * radius, 0, Math.sin(angle) * radius];
  };

  const toggleSavePlant = (plantId: string) => {
    setSavedPlants(prev => 
      prev.includes(plantId) ? prev.filter(id => id !== plantId) : [...prev, plantId]
    );
  };

  return (
    <div className={`relative w-full h-full min-h-[600px] rounded-2xl overflow-hidden ${className}`}>
      <Suspense fallback={
        <div className="absolute inset-0 flex items-center justify-center bg-muted">
          <div className="flex flex-col items-center gap-4">
            <div className="w-16 h-16 rounded-full border-4 border-primary border-t-transparent animate-spin" />
            <p className="text-sm text-muted-foreground">Loading Virtual Garden...</p>
          </div>
        </div>
      }>
        <Canvas
          shadows
          camera={{ position: [5, 4, 5], fov: 38 }}
          style={{ background: 'linear-gradient(180deg, #a8d4a8 0%, #d4e8d4 40%, #e8f0e8 100%)' }}
        >
          {/* Natural lighting */}
          <ambientLight intensity={0.5} />
          <directionalLight
            position={[8, 12, 8]}
            intensity={1.4}
            castShadow
            shadow-mapSize={[2048, 2048]}
          />
          <directionalLight position={[-6, 8, -6]} intensity={0.4} color="#fff8e6" />
          <hemisphereLight intensity={0.5} color="#87CEEB" groundColor="#3a5a30" />

          <NaturalGround />

          {/* Rotating platform with plants */}
          <RotatingPlatform speed={0.12}>
            {plants.slice(0, 9).map((plant, index) => {
              const position = getPlantPosition(index, 9);
              const plantType = plantTypeMap[plant.name] || 'aloe';
              
              return (
                <group key={plant.id}>
                  <RealisticPlant
                    type={plantType}
                    position={position}
                    scale={1.6}
                    onClick={() => setSelectedPlant(selectedPlant?.id === plant.id ? null : plant)}
                    isSelected={selectedPlant?.id === plant.id}
                  />
                  {hoveredPlant?.id === plant.id && !selectedPlant && (
                    <PlantLabel name={plant.name} position={position} />
                  )}
                </group>
              );
            })}
          </RotatingPlatform>

          <ContactShadows position={[0, -0.01, 0]} opacity={0.5} scale={12} blur={2.5} far={5} />
          <Environment preset="park" background={false} />

          <OrbitControls
            enablePan={true}
            enableZoom={true}
            minDistance={3}
            maxDistance={14}
            minPolarAngle={Math.PI / 6}
            maxPolarAngle={Math.PI / 2.2}
            target={[0, 0.3, 0]}
          />
        </Canvas>
      </Suspense>

      <AnimatePresence>
        {selectedPlant && (
          <PlantDetailsPanel
            plant={selectedPlant}
            onClose={() => setSelectedPlant(null)}
            onSave={() => toggleSavePlant(selectedPlant.id)}
            isSaved={savedPlants.includes(selectedPlant.id)}
          />
        )}
      </AnimatePresence>

      <div className="absolute bottom-4 left-4 px-4 py-2 rounded-xl bg-background/90 backdrop-blur-sm shadow-lg border border-border">
        <p className="text-xs text-muted-foreground">
          Click a plant to view details • Drag to rotate • Scroll to zoom
        </p>
      </div>

      <div className="absolute top-4 left-4 px-4 py-2 rounded-xl bg-background/90 backdrop-blur-sm shadow-lg border border-border">
        <p className="text-sm font-medium">{plants.length} Medicinal Plants</p>
      </div>
    </div>
  );
};
