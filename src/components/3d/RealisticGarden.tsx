import { Suspense, useState, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows, Html } from '@react-three/drei';
import * as THREE from 'three';
import { Plant } from '@/lib/types';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Leaf, Droplets, Sun, ThermometerSun, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { RealisticPlant } from './RealisticPlant';

// Natural circular garden bed
const GardenBed = () => {
  return (
    <group>
      {/* Main garden soil - circular bed */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, 0]} receiveShadow>
        <circleGeometry args={[2.5, 64]} />
        <meshStandardMaterial color="#2a1a0a" roughness={0.98} />
      </mesh>
      
      {/* Decorative stone border */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.03, 0]}>
        <ringGeometry args={[2.4, 2.6, 48]} />
        <meshStandardMaterial color="#6a5a4a" roughness={0.9} />
      </mesh>
      
      {/* Inner decorative ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]}>
        <ringGeometry args={[1.2, 1.35, 48]} />
        <meshStandardMaterial color="#4a3a2a" roughness={0.92} />
      </mesh>
      
      {/* Center decorative element */}
      <mesh position={[0, 0.02, 0]}>
        <cylinderGeometry args={[0.15, 0.18, 0.08, 12]} />
        <meshStandardMaterial color="#5a4a3a" roughness={0.85} />
      </mesh>
      
      {/* Mulch/wood chips texture around plants */}
      {[...Array(24)].map((_, i) => {
        const angle = (i / 24) * Math.PI * 2;
        const radius = 1.8 + Math.random() * 0.4;
        return (
          <mesh
            key={i}
            position={[Math.sin(angle) * radius, -0.02, Math.cos(angle) * radius]}
            rotation={[0, Math.random() * Math.PI, 0]}
          >
            <boxGeometry args={[0.08, 0.02, 0.03]} />
            <meshStandardMaterial color={i % 2 === 0 ? "#3a2a1a" : "#2a1a0a"} roughness={0.95} />
          </mesh>
        );
      })}
    </group>
  );
};

// Ambient garden elements
const GardenAmbience = () => {
  return (
    <group>
      {/* Grass around the garden */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.08, 0]} receiveShadow>
        <planeGeometry args={[12, 12]} />
        <meshStandardMaterial color="#2d4a20" roughness={0.9} />
      </mesh>
      
      {/* Small pebbles */}
      {[...Array(20)].map((_, i) => {
        const angle = Math.random() * Math.PI * 2;
        const radius = 2.7 + Math.random() * 0.5;
        return (
          <mesh
            key={i}
            position={[Math.sin(angle) * radius, -0.04, Math.cos(angle) * radius]}
            scale={[0.8 + Math.random() * 0.4, 0.5, 0.8 + Math.random() * 0.4]}
          >
            <sphereGeometry args={[0.04, 6, 6]} />
            <meshStandardMaterial color="#7a7a7a" roughness={0.85} />
          </mesh>
        );
      })}
    </group>
  );
};

// Plant label that appears on hover
const PlantLabel = ({ name, position }: { name: string; position: [number, number, number] }) => {
  return (
    <Html position={[position[0], position[1] + 0.6, position[2]]} center>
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
        {/* AYUSH Badge */}
        <div className="flex items-center gap-2">
          <div className="px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium">
            {plant.ayushSystem}
          </div>
          <div className="px-3 py-1.5 rounded-full bg-leaf/10 text-leaf text-sm font-medium">
            Medicinal Herb
          </div>
        </div>

        {/* Description */}
        <p className="text-sm text-muted-foreground leading-relaxed">{plant.description}</p>

        {/* Medicinal Uses */}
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

        {/* Cultivation Info Grid */}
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

        {/* pH Range */}
        <div className="p-3 rounded-xl bg-leaf/5 border border-leaf/20">
          <p className="text-xs text-muted-foreground">
            <strong className="text-foreground">pH Range:</strong> {plant.cultivationInfo.phRange}
          </p>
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

  // Map plant names to types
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

  // Arrange plants in a circle
  const getPlantPosition = (index: number, total: number): [number, number, number] => {
    const radius = 1.6;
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
          camera={{ position: [4, 3, 4], fov: 40 }}
          style={{ background: 'linear-gradient(180deg, #87CEEB 0%, #E0F4FF 50%, #F5F5DC 100%)' }}
        >
          {/* Lighting - natural daylight */}
          <ambientLight intensity={0.4} />
          <directionalLight
            position={[10, 15, 10]}
            intensity={1.2}
            castShadow
            shadow-mapSize={[2048, 2048]}
            shadow-camera-far={50}
            shadow-camera-left={-10}
            shadow-camera-right={10}
            shadow-camera-top={10}
            shadow-camera-bottom={-10}
          />
          <directionalLight position={[-5, 8, -5]} intensity={0.3} color="#fff5e6" />
          <hemisphereLight intensity={0.4} color="#87CEEB" groundColor="#2d4a20" />

          {/* Garden elements */}
          <GardenAmbience />
          <GardenBed />

          {/* Plants arranged in circle */}
          {plants.slice(0, 9).map((plant, index) => {
            const position = getPlantPosition(index, 9);
            const plantType = plantTypeMap[plant.name] || 'aloe';
            
            return (
              <group key={plant.id}>
                <RealisticPlant
                  type={plantType}
                  position={position}
                  scale={1.8}
                  onClick={() => setSelectedPlant(selectedPlant?.id === plant.id ? null : plant)}
                  isSelected={selectedPlant?.id === plant.id}
                />
                {hoveredPlant?.id === plant.id && !selectedPlant && (
                  <PlantLabel name={plant.name} position={position} />
                )}
              </group>
            );
          })}

          {/* Contact shadows for realism */}
          <ContactShadows
            position={[0, -0.06, 0]}
            opacity={0.4}
            scale={10}
            blur={2}
            far={4}
          />

          {/* Environment */}
          <Environment preset="park" background={false} />

          {/* Controls */}
          <OrbitControls
            enablePan={false}
            enableZoom={true}
            minDistance={3}
            maxDistance={12}
            minPolarAngle={Math.PI / 6}
            maxPolarAngle={Math.PI / 2.3}
            autoRotate={!selectedPlant}
            autoRotateSpeed={0.3}
            target={[0, 0.2, 0]}
          />
        </Canvas>
      </Suspense>

      {/* Plant details panel */}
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

      {/* Instructions */}
      <div className="absolute bottom-4 left-4 px-4 py-2 rounded-xl bg-background/90 backdrop-blur-sm shadow-lg border border-border">
        <p className="text-xs text-muted-foreground">
          <span className="font-medium text-foreground">Controls:</span> Click plant to view details • Drag to rotate • Scroll to zoom
        </p>
      </div>

      {/* Plant count indicator */}
      <div className="absolute top-4 left-4 px-4 py-2 rounded-xl bg-background/90 backdrop-blur-sm shadow-lg border border-border">
        <p className="text-sm font-medium">{plants.length} Medicinal Plants</p>
      </div>
    </div>
  );
};
