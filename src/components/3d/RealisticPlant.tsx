import { useRef, useMemo, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface PlantProps {
  type: 'tulsi' | 'turmeric' | 'aloe' | 'neem' | 'brahmi' | 'ashwagandha';
  position: [number, number, number];
  scale?: number;
  onClick?: () => void;
  isSelected?: boolean;
}

// Tulsi (Holy Basil) - small oval green leaves, serrated edges, thin stems
const TulsiPlant = ({ scale = 1 }: { scale: number }) => {
  const groupRef = useRef<THREE.Group>(null);
  
  const leaves = useMemo(() => {
    const leafPositions: { pos: [number, number, number]; rot: [number, number, number]; scale: number }[] = [];
    for (let layer = 0; layer < 4; layer++) {
      const count = 6 + layer * 2;
      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2 + layer * 0.3;
        const radius = 0.08 + layer * 0.04;
        const height = 0.15 + layer * 0.12;
        leafPositions.push({
          pos: [Math.sin(angle) * radius, height, Math.cos(angle) * radius],
          rot: [0.3 + Math.random() * 0.2, angle, 0],
          scale: 0.6 + Math.random() * 0.3,
        });
      }
    }
    return leafPositions;
  }, []);

  return (
    <group ref={groupRef} scale={scale}>
      {/* Main stem */}
      <mesh position={[0, 0.25, 0]}>
        <cylinderGeometry args={[0.008, 0.012, 0.5, 8]} />
        <meshStandardMaterial color="#3d6b35" roughness={0.8} />
      </mesh>
      
      {/* Branch stems */}
      {[0, 1, 2, 3].map((i) => (
        <mesh key={i} position={[Math.sin(i * 1.57) * 0.05, 0.2 + i * 0.08, Math.cos(i * 1.57) * 0.05]} rotation={[0.3, i * 1.57, 0]}>
          <cylinderGeometry args={[0.004, 0.006, 0.15, 6]} />
          <meshStandardMaterial color="#4a7a42" roughness={0.8} />
        </mesh>
      ))}
      
      {/* Oval serrated leaves */}
      {leaves.map((leaf, i) => (
        <mesh key={i} position={leaf.pos} rotation={leaf.rot} scale={leaf.scale}>
          <sphereGeometry args={[0.025, 8, 6]} />
          <meshStandardMaterial 
            color={i % 3 === 0 ? "#4a8a42" : i % 3 === 1 ? "#3d7535" : "#528f4a"} 
            roughness={0.6}
            metalness={0.1}
          />
        </mesh>
      ))}
      
      {/* Flower spikes at top */}
      <mesh position={[0, 0.52, 0]}>
        <coneGeometry args={[0.015, 0.08, 6]} />
        <meshStandardMaterial color="#9b6b9b" roughness={0.7} />
      </mesh>
    </group>
  );
};

// Turmeric - long green leaves with visible veins and rhizome underground
const TurmericPlant = ({ scale = 1 }: { scale: number }) => {
  return (
    <group scale={scale}>
      {/* Underground rhizome (orange turmeric root) */}
      <mesh position={[0, -0.08, 0]} rotation={[0.2, 0, 0.1]}>
        <capsuleGeometry args={[0.03, 0.08, 8, 8]} />
        <meshStandardMaterial color="#d4740f" roughness={0.9} />
      </mesh>
      <mesh position={[0.04, -0.06, 0.02]} rotation={[0.1, 0.5, 0.2]}>
        <capsuleGeometry args={[0.02, 0.05, 6, 6]} />
        <meshStandardMaterial color="#c9680d" roughness={0.9} />
      </mesh>
      
      {/* Main stem/pseudostem */}
      <mesh position={[0, 0.12, 0]}>
        <cylinderGeometry args={[0.025, 0.03, 0.25, 8]} />
        <meshStandardMaterial color="#5a8a4a" roughness={0.7} />
      </mesh>
      
      {/* Long curved leaves */}
      {[0, 1, 2, 3, 4].map((i) => {
        const angle = (i / 5) * Math.PI * 2;
        const curve = 0.4 + Math.random() * 0.2;
        return (
          <group key={i} position={[0, 0.15, 0]} rotation={[curve, angle, 0]}>
            <mesh position={[0, 0.2, 0]} scale={[0.08, 0.4, 0.01]}>
              <boxGeometry args={[1, 1, 1]} />
              <meshStandardMaterial 
                color={i % 2 === 0 ? "#4a8a3d" : "#3d7530"} 
                roughness={0.5}
                side={THREE.DoubleSide}
              />
            </mesh>
            {/* Leaf vein */}
            <mesh position={[0, 0.2, 0.006]} scale={[0.005, 0.35, 0.002]}>
              <boxGeometry args={[1, 1, 1]} />
              <meshStandardMaterial color="#2d5520" roughness={0.6} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
};

// Aloe Vera - thick fleshy triangular leaves with pointed tips
const AloeVeraPlant = ({ scale = 1 }: { scale: number }) => {
  const leaves = useMemo(() => {
    const result: { angle: number; tilt: number; length: number }[] = [];
    for (let ring = 0; ring < 3; ring++) {
      const count = 5 + ring;
      for (let i = 0; i < count; i++) {
        result.push({
          angle: (i / count) * Math.PI * 2 + ring * 0.3,
          tilt: 0.3 + ring * 0.25,
          length: 0.25 - ring * 0.04,
        });
      }
    }
    return result;
  }, []);

  return (
    <group scale={scale}>
      {/* Base/rosette center */}
      <mesh position={[0, 0.02, 0]}>
        <cylinderGeometry args={[0.04, 0.05, 0.04, 12]} />
        <meshStandardMaterial color="#5a9a5a" roughness={0.7} />
      </mesh>
      
      {/* Thick triangular fleshy leaves */}
      {leaves.map((leaf, i) => (
        <group key={i} rotation={[leaf.tilt, leaf.angle, 0]}>
          <mesh position={[0, leaf.length * 0.5, 0]}>
            <coneGeometry args={[0.025, leaf.length, 3]} />
            <meshStandardMaterial 
              color={i % 3 === 0 ? "#6aa86a" : i % 3 === 1 ? "#5a9a5a" : "#4a8a4a"}
              roughness={0.4}
              metalness={0.05}
            />
          </mesh>
          {/* Lighter inner flesh visible */}
          <mesh position={[0, leaf.length * 0.5, 0.008]} scale={[0.6, 0.9, 0.3]}>
            <coneGeometry args={[0.02, leaf.length * 0.8, 3]} />
            <meshStandardMaterial color="#8ac88a" roughness={0.5} transparent opacity={0.7} />
          </mesh>
          {/* Spines on edges */}
          {[...Array(4)].map((_, j) => (
            <mesh key={j} position={[0.015, 0.05 + j * 0.05, 0]} rotation={[0, 0, 0.5]}>
              <coneGeometry args={[0.003, 0.015, 4]} />
              <meshStandardMaterial color="#3a6a3a" roughness={0.8} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
};

// Neem - compound pinnate leaves with multiple narrow serrated leaflets
const NeemPlant = ({ scale = 1 }: { scale: number }) => {
  return (
    <group scale={scale}>
      {/* Main trunk */}
      <mesh position={[0, 0.2, 0]}>
        <cylinderGeometry args={[0.02, 0.03, 0.4, 8]} />
        <meshStandardMaterial color="#5a4a3a" roughness={0.9} />
      </mesh>
      
      {/* Compound pinnate leaves - multiple branches with small leaflets */}
      {[0, 1, 2, 3, 4].map((branch) => {
        const branchAngle = (branch / 5) * Math.PI * 2;
        const branchHeight = 0.25 + branch * 0.08;
        return (
          <group key={branch} position={[0, branchHeight, 0]} rotation={[0.6, branchAngle, 0]}>
            {/* Branch stem */}
            <mesh position={[0, 0.1, 0]} rotation={[0.3, 0, 0]}>
              <cylinderGeometry args={[0.003, 0.005, 0.2, 6]} />
              <meshStandardMaterial color="#4a6a3a" roughness={0.8} />
            </mesh>
            
            {/* Pinnate leaflets along the branch */}
            {[...Array(7)].map((_, i) => (
              <group key={i} position={[0, 0.03 + i * 0.025, 0]}>
                {/* Left leaflet */}
                <mesh position={[-0.02, 0, 0]} rotation={[0, 0, 0.3]} scale={[1, 0.6 + Math.random() * 0.3, 0.1]}>
                  <sphereGeometry args={[0.012, 6, 4]} />
                  <meshStandardMaterial color={i % 2 === 0 ? "#4a7a3a" : "#3a6a2a"} roughness={0.5} />
                </mesh>
                {/* Right leaflet */}
                <mesh position={[0.02, 0, 0]} rotation={[0, 0, -0.3]} scale={[1, 0.6 + Math.random() * 0.3, 0.1]}>
                  <sphereGeometry args={[0.012, 6, 4]} />
                  <meshStandardMaterial color={i % 2 === 0 ? "#3a6a2a" : "#4a7a3a"} roughness={0.5} />
                </mesh>
              </group>
            ))}
          </group>
        );
      })}
    </group>
  );
};

// Brahmi - small rounded succulent-like leaves with creeping growth pattern
const BrahmiPlant = ({ scale = 1 }: { scale: number }) => {
  const stems = useMemo(() => {
    const result: { startAngle: number; length: number }[] = [];
    for (let i = 0; i < 8; i++) {
      result.push({
        startAngle: (i / 8) * Math.PI * 2,
        length: 0.15 + Math.random() * 0.1,
      });
    }
    return result;
  }, []);

  return (
    <group scale={scale}>
      {/* Central root cluster */}
      <mesh position={[0, 0.01, 0]}>
        <sphereGeometry args={[0.03, 8, 8]} />
        <meshStandardMaterial color="#4a6a3a" roughness={0.8} />
      </mesh>
      
      {/* Creeping stems with rounded leaves */}
      {stems.map((stem, i) => (
        <group key={i} rotation={[0.8, stem.startAngle, 0]}>
          {/* Creeping stem */}
          <mesh position={[0, stem.length * 0.5, 0]}>
            <cylinderGeometry args={[0.004, 0.005, stem.length, 6]} />
            <meshStandardMaterial color="#5a7a4a" roughness={0.7} />
          </mesh>
          
          {/* Small rounded succulent-like leaves along stem */}
          {[...Array(5)].map((_, j) => (
            <group key={j} position={[0, 0.02 + j * 0.03, 0]}>
              {/* Opposite leaves */}
              <mesh position={[-0.015, 0, 0]} scale={[1.2, 0.8, 0.4]}>
                <sphereGeometry args={[0.01, 6, 6]} />
                <meshStandardMaterial 
                  color={j % 2 === 0 ? "#6a9a5a" : "#5a8a4a"} 
                  roughness={0.4}
                  metalness={0.1}
                />
              </mesh>
              <mesh position={[0.015, 0, 0]} scale={[1.2, 0.8, 0.4]}>
                <sphereGeometry args={[0.01, 6, 6]} />
                <meshStandardMaterial 
                  color={j % 2 === 0 ? "#5a8a4a" : "#6a9a5a"} 
                  roughness={0.4}
                  metalness={0.1}
                />
              </mesh>
            </group>
          ))}
        </group>
      ))}
    </group>
  );
};

// Ashwagandha - thin branching stems, oval leaves, small berries, realistic root system
const AshwagandhaPlant = ({ scale = 1 }: { scale: number }) => {
  return (
    <group scale={scale}>
      {/* Root system (visible slightly above ground for educational purpose) */}
      <mesh position={[0, -0.05, 0]} rotation={[0.1, 0, 0]}>
        <cylinderGeometry args={[0.015, 0.025, 0.15, 8]} />
        <meshStandardMaterial color="#8a6a4a" roughness={0.95} />
      </mesh>
      <mesh position={[0.03, -0.08, 0.02]} rotation={[0.3, 0.5, 0]}>
        <cylinderGeometry args={[0.008, 0.012, 0.08, 6]} />
        <meshStandardMaterial color="#7a5a3a" roughness={0.95} />
      </mesh>
      
      {/* Main stem */}
      <mesh position={[0, 0.18, 0]}>
        <cylinderGeometry args={[0.008, 0.015, 0.35, 8]} />
        <meshStandardMaterial color="#5a7a4a" roughness={0.8} />
      </mesh>
      
      {/* Branching stems with oval leaves */}
      {[0, 1, 2, 3, 4].map((branch) => {
        const angle = (branch / 5) * Math.PI * 2;
        const height = 0.15 + branch * 0.06;
        return (
          <group key={branch} position={[0, height, 0]} rotation={[0.5, angle, 0]}>
            {/* Branch */}
            <mesh position={[0, 0.06, 0]}>
              <cylinderGeometry args={[0.003, 0.005, 0.12, 6]} />
              <meshStandardMaterial color="#4a6a3a" roughness={0.8} />
            </mesh>
            
            {/* Oval leaves */}
            {[...Array(3)].map((_, i) => (
              <mesh key={i} position={[(i - 1) * 0.025, 0.04 + i * 0.03, 0]} rotation={[0.2, 0, (i - 1) * 0.3]} scale={[1, 1.5, 0.2]}>
                <sphereGeometry args={[0.015, 6, 6]} />
                <meshStandardMaterial color={i % 2 === 0 ? "#5a8a4a" : "#4a7a3a"} roughness={0.5} />
              </mesh>
            ))}
            
            {/* Small berries (red-orange when ripe) */}
            {branch % 2 === 0 && (
              <mesh position={[0, 0.1, 0]}>
                <sphereGeometry args={[0.008, 8, 8]} />
                <meshStandardMaterial color="#c94a2a" roughness={0.6} metalness={0.2} />
              </mesh>
            )}
          </group>
        );
      })}
      
      {/* Calyx (papery covering around berries) */}
      <mesh position={[0, 0.35, 0]}>
        <dodecahedronGeometry args={[0.015, 0]} />
        <meshStandardMaterial color="#9a8a6a" roughness={0.7} transparent opacity={0.8} />
      </mesh>
    </group>
  );
};

export const RealisticPlant = ({ type, position, scale = 1, onClick, isSelected }: PlantProps) => {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (groupRef.current) {
      // Subtle natural sway
      groupRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.5 + position[0]) * 0.02;
      
      // Scale effect on hover/select
      const targetScale = (hovered || isSelected) ? scale * 1.1 : scale;
      groupRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
    }
  });

  const PlantComponent = {
    tulsi: TulsiPlant,
    turmeric: TurmericPlant,
    aloe: AloeVeraPlant,
    neem: NeemPlant,
    brahmi: BrahmiPlant,
    ashwagandha: AshwagandhaPlant,
  }[type];

  return (
    <group
      ref={groupRef}
      position={position}
      onClick={onClick}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      {/* Soil mound base */}
      <mesh position={[0, -0.02, 0]}>
        <cylinderGeometry args={[0.12, 0.15, 0.04, 16]} />
        <meshStandardMaterial color="#3d2817" roughness={0.95} />
      </mesh>
      
      {/* Plant */}
      <PlantComponent scale={1} />
      
      {/* Selection glow */}
      {(isSelected || hovered) && (
        <pointLight position={[0, 0.3, 0]} intensity={0.5} color="#90EE90" distance={0.5} />
      )}
    </group>
  );
};
