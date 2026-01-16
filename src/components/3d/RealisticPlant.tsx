import { useRef, useMemo, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface PlantProps {
  type: 'garlic' | 'amla' | 'cannabis' | 'aloe' | 'hibiscus' | 'lupine' | 'neem' | 'turmeric' | 'rosemary';
  position: [number, number, number];
  scale?: number;
  onClick?: () => void;
  isSelected?: boolean;
}

// Garlic - white bulb with green shoots
const GarlicPlant = ({ scale = 1 }: { scale: number }) => {
  return (
    <group scale={scale}>
      {/* Garlic bulb underground */}
      <mesh position={[0, -0.02, 0]}>
        <sphereGeometry args={[0.05, 12, 12]} />
        <meshStandardMaterial color="#f5f5dc" roughness={0.8} />
      </mesh>
      {/* Bulb segments */}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <mesh key={i} position={[Math.sin(i * 1.05) * 0.03, -0.02, Math.cos(i * 1.05) * 0.03]}>
          <sphereGeometry args={[0.025, 8, 8]} />
          <meshStandardMaterial color="#f0ead6" roughness={0.85} />
        </mesh>
      ))}
      {/* Green shoots */}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <mesh key={`shoot-${i}`} position={[Math.sin(i * 1.05) * 0.015, 0.2, Math.cos(i * 1.05) * 0.015]} rotation={[(Math.random() - 0.5) * 0.2, 0, (Math.random() - 0.5) * 0.2]}>
          <cylinderGeometry args={[0.004, 0.006, 0.4 + Math.random() * 0.1, 6]} />
          <meshStandardMaterial color="#4a8a3d" roughness={0.6} />
        </mesh>
      ))}
      {/* Roots */}
      {[0, 1, 2, 3].map((i) => (
        <mesh key={`root-${i}`} position={[Math.sin(i * 1.57) * 0.02, -0.08, Math.cos(i * 1.57) * 0.02]} rotation={[0.3, 0, i * 0.4]}>
          <cylinderGeometry args={[0.002, 0.001, 0.06, 4]} />
          <meshStandardMaterial color="#d4c4a8" roughness={0.9} />
        </mesh>
      ))}
    </group>
  );
};

// Amla Tree - compound leaves and round green fruits
const AmlaPlant = ({ scale = 1 }: { scale: number }) => {
  return (
    <group scale={scale}>
      {/* Trunk */}
      <mesh position={[0, 0.15, 0]}>
        <cylinderGeometry args={[0.015, 0.025, 0.3, 8]} />
        <meshStandardMaterial color="#5a4a3a" roughness={0.9} />
      </mesh>
      {/* Branches with compound leaves */}
      {[0, 1, 2, 3, 4].map((branch) => {
        const angle = (branch / 5) * Math.PI * 2;
        return (
          <group key={branch} position={[0, 0.25 + branch * 0.05, 0]} rotation={[0.5, angle, 0]}>
            <mesh position={[0, 0.08, 0]}>
              <cylinderGeometry args={[0.003, 0.005, 0.16, 6]} />
              <meshStandardMaterial color="#4a6a3a" roughness={0.8} />
            </mesh>
            {/* Pinnate leaflets */}
            {[...Array(9)].map((_, i) => (
              <mesh key={i} position={[(i % 2 === 0 ? -0.015 : 0.015), 0.02 + i * 0.015, 0]} rotation={[0, 0, (i % 2 === 0 ? 0.3 : -0.3)]} scale={[1, 0.5 + Math.random() * 0.3, 0.1]}>
                <sphereGeometry args={[0.008, 6, 4]} />
                <meshStandardMaterial color={i % 2 === 0 ? "#5a8a4a" : "#4a7a3a"} roughness={0.5} />
              </mesh>
            ))}
            {/* Amla fruits */}
            {branch % 2 === 0 && (
              <mesh position={[0, 0.12, 0]}>
                <sphereGeometry args={[0.02, 10, 10]} />
                <meshStandardMaterial color="#a8c45a" roughness={0.4} metalness={0.1} />
              </mesh>
            )}
          </group>
        );
      })}
    </group>
  );
};

// Cannabis - distinctive palmate leaves
const CannabisPlant = ({ scale = 1 }: { scale: number }) => {
  return (
    <group scale={scale}>
      {/* Main stem */}
      <mesh position={[0, 0.2, 0]}>
        <cylinderGeometry args={[0.008, 0.015, 0.4, 8]} />
        <meshStandardMaterial color="#4a7a3a" roughness={0.8} />
      </mesh>
      {/* Palmate leaves at different heights */}
      {[0, 1, 2, 3].map((layer) => {
        const height = 0.1 + layer * 0.1;
        return (
          <group key={layer} position={[0, height, 0]}>
            {[...Array(7)].map((_, finger) => {
              const angle = (finger / 7) * Math.PI * 2;
              const length = 0.08 + (3 - Math.abs(finger - 3)) * 0.02;
              return (
                <group key={finger} rotation={[0.4 + layer * 0.1, angle, 0]}>
                  <mesh position={[0, length * 0.5, 0]} scale={[0.015, length, 0.002]}>
                    <boxGeometry args={[1, 1, 1]} />
                    <meshStandardMaterial color={layer % 2 === 0 ? "#3a6a2a" : "#4a7a3a"} roughness={0.5} side={THREE.DoubleSide} />
                  </mesh>
                  {/* Serrated edges */}
                  {[...Array(5)].map((_, s) => (
                    <mesh key={s} position={[0.008, 0.02 + s * 0.015, 0]} rotation={[0, 0, 0.5]}>
                      <coneGeometry args={[0.003, 0.01, 3]} />
                      <meshStandardMaterial color="#3a6a2a" roughness={0.6} />
                    </mesh>
                  ))}
                </group>
              );
            })}
          </group>
        );
      })}
    </group>
  );
};

// Aloe Vera - thick fleshy triangular leaves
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
      <mesh position={[0, 0.02, 0]}>
        <cylinderGeometry args={[0.04, 0.05, 0.04, 12]} />
        <meshStandardMaterial color="#5a9a5a" roughness={0.7} />
      </mesh>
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
          <mesh position={[0, leaf.length * 0.5, 0.008]} scale={[0.6, 0.9, 0.3]}>
            <coneGeometry args={[0.02, leaf.length * 0.8, 3]} />
            <meshStandardMaterial color="#8ac88a" roughness={0.5} transparent opacity={0.7} />
          </mesh>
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

// Hibiscus - red flowers with prominent stamen
const HibiscusPlant = ({ scale = 1 }: { scale: number }) => {
  return (
    <group scale={scale}>
      {/* Main stem */}
      <mesh position={[0, 0.15, 0]}>
        <cylinderGeometry args={[0.01, 0.015, 0.3, 8]} />
        <meshStandardMaterial color="#5a4a3a" roughness={0.8} />
      </mesh>
      {/* Branches with leaves and flowers */}
      {[0, 1, 2, 3].map((branch) => {
        const angle = (branch / 4) * Math.PI * 2;
        return (
          <group key={branch} position={[0, 0.15 + branch * 0.08, 0]} rotation={[0.4, angle, 0]}>
            <mesh position={[0, 0.06, 0]}>
              <cylinderGeometry args={[0.004, 0.006, 0.12, 6]} />
              <meshStandardMaterial color="#4a6a3a" roughness={0.8} />
            </mesh>
            {/* Heart-shaped leaves */}
            <mesh position={[0.03, 0.05, 0]} rotation={[0, 0, 0.3]} scale={[1, 1.3, 0.1]}>
              <sphereGeometry args={[0.025, 8, 8]} />
              <meshStandardMaterial color="#3a6a2a" roughness={0.5} />
            </mesh>
            {/* Red hibiscus flower */}
            {branch % 2 === 0 && (
              <group position={[0, 0.1, 0]}>
                {/* Petals */}
                {[0, 1, 2, 3, 4].map((petal) => (
                  <mesh key={petal} position={[Math.sin(petal * 1.26) * 0.025, 0, Math.cos(petal * 1.26) * 0.025]} rotation={[0.3, petal * 1.26, 0]}>
                    <sphereGeometry args={[0.03, 8, 8]} />
                    <meshStandardMaterial color="#e63946" roughness={0.4} metalness={0.1} />
                  </mesh>
                ))}
                {/* Stamen */}
                <mesh position={[0, 0.04, 0]}>
                  <cylinderGeometry args={[0.003, 0.003, 0.08, 6]} />
                  <meshStandardMaterial color="#ffb703" roughness={0.5} />
                </mesh>
                <mesh position={[0, 0.08, 0]}>
                  <sphereGeometry args={[0.008, 8, 8]} />
                  <meshStandardMaterial color="#fb8500" roughness={0.4} />
                </mesh>
              </group>
            )}
          </group>
        );
      })}
    </group>
  );
};

// Lupine - tall spikes of purple/blue flowers
const LupinePlant = ({ scale = 1 }: { scale: number }) => {
  return (
    <group scale={scale}>
      {/* Main stem */}
      <mesh position={[0, 0.2, 0]}>
        <cylinderGeometry args={[0.008, 0.012, 0.4, 8]} />
        <meshStandardMaterial color="#4a7a4a" roughness={0.7} />
      </mesh>
      {/* Palmate leaves at base */}
      {[0, 1, 2, 3, 4, 5, 6, 7].map((leaf) => {
        const angle = (leaf / 8) * Math.PI * 2;
        return (
          <group key={leaf} position={[0, 0.05, 0]} rotation={[0.8, angle, 0]}>
            <mesh position={[0, 0.06, 0]} scale={[0.01, 0.12, 0.002]}>
              <boxGeometry args={[1, 1, 1]} />
              <meshStandardMaterial color="#4a8a4a" roughness={0.5} side={THREE.DoubleSide} />
            </mesh>
          </group>
        );
      })}
      {/* Flower spike */}
      {[...Array(15)].map((_, i) => {
        const height = 0.25 + i * 0.02;
        const flowerAngle = i * 0.5;
        return (
          <mesh key={i} position={[Math.sin(flowerAngle) * 0.015, height, Math.cos(flowerAngle) * 0.015]}>
            <sphereGeometry args={[0.012 - i * 0.0005, 8, 8]} />
            <meshStandardMaterial 
              color={i < 5 ? "#4a5a8a" : i < 10 ? "#6a7aaa" : "#8a9aca"} 
              roughness={0.4} 
              metalness={0.1}
            />
          </mesh>
        );
      })}
    </group>
  );
};

// Neem - compound pinnate leaves
const NeemPlant = ({ scale = 1 }: { scale: number }) => {
  return (
    <group scale={scale}>
      <mesh position={[0, 0.2, 0]}>
        <cylinderGeometry args={[0.02, 0.03, 0.4, 8]} />
        <meshStandardMaterial color="#5a4a3a" roughness={0.9} />
      </mesh>
      {[0, 1, 2, 3, 4].map((branch) => {
        const branchAngle = (branch / 5) * Math.PI * 2;
        const branchHeight = 0.25 + branch * 0.08;
        return (
          <group key={branch} position={[0, branchHeight, 0]} rotation={[0.6, branchAngle, 0]}>
            <mesh position={[0, 0.1, 0]} rotation={[0.3, 0, 0]}>
              <cylinderGeometry args={[0.003, 0.005, 0.2, 6]} />
              <meshStandardMaterial color="#4a6a3a" roughness={0.8} />
            </mesh>
            {[...Array(7)].map((_, i) => (
              <group key={i} position={[0, 0.03 + i * 0.025, 0]}>
                <mesh position={[-0.02, 0, 0]} rotation={[0, 0, 0.3]} scale={[1, 0.6 + Math.random() * 0.3, 0.1]}>
                  <sphereGeometry args={[0.012, 6, 4]} />
                  <meshStandardMaterial color={i % 2 === 0 ? "#4a7a3a" : "#3a6a2a"} roughness={0.5} />
                </mesh>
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

// Turmeric - long green leaves with rhizome
const TurmericPlant = ({ scale = 1 }: { scale: number }) => {
  return (
    <group scale={scale}>
      {/* Underground rhizome */}
      <mesh position={[0, -0.08, 0]} rotation={[0.2, 0, 0.1]}>
        <capsuleGeometry args={[0.03, 0.08, 8, 8]} />
        <meshStandardMaterial color="#d4740f" roughness={0.9} />
      </mesh>
      <mesh position={[0.04, -0.06, 0.02]} rotation={[0.1, 0.5, 0.2]}>
        <capsuleGeometry args={[0.02, 0.05, 6, 6]} />
        <meshStandardMaterial color="#c9680d" roughness={0.9} />
      </mesh>
      {/* Pseudostem */}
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

// Rosemary - needle-like leaves with small blue flowers
const RosemaryPlant = ({ scale = 1 }: { scale: number }) => {
  return (
    <group scale={scale}>
      {/* Woody stems */}
      {[0, 1, 2].map((stem) => (
        <mesh key={stem} position={[Math.sin(stem * 2.1) * 0.02, 0.15, Math.cos(stem * 2.1) * 0.02]} rotation={[(stem - 1) * 0.15, 0, (stem - 1) * 0.1]}>
          <cylinderGeometry args={[0.006, 0.01, 0.3, 6]} />
          <meshStandardMaterial color="#6a5a4a" roughness={0.9} />
        </mesh>
      ))}
      {/* Needle-like leaves along stems */}
      {[0, 1, 2].map((stem) => (
        <group key={`leaves-${stem}`} position={[Math.sin(stem * 2.1) * 0.02, 0, Math.cos(stem * 2.1) * 0.02]}>
          {[...Array(20)].map((_, i) => {
            const height = 0.05 + i * 0.015;
            const rotAngle = i * 0.8;
            return (
              <group key={i} position={[0, height, 0]} rotation={[0, rotAngle, 0]}>
                <mesh position={[0.015, 0, 0]} rotation={[0, 0, 0.5]} scale={[0.003, 0.02, 0.002]}>
                  <boxGeometry args={[1, 1, 1]} />
                  <meshStandardMaterial color="#3a5a3a" roughness={0.6} />
                </mesh>
                <mesh position={[-0.015, 0, 0]} rotation={[0, 0, -0.5]} scale={[0.003, 0.02, 0.002]}>
                  <boxGeometry args={[1, 1, 1]} />
                  <meshStandardMaterial color="#4a6a4a" roughness={0.6} />
                </mesh>
              </group>
            );
          })}
          {/* Small blue flowers */}
          {stem === 1 && [...Array(4)].map((_, i) => (
            <mesh key={`flower-${i}`} position={[0.02, 0.2 + i * 0.03, 0]}>
              <sphereGeometry args={[0.008, 8, 8]} />
              <meshStandardMaterial color="#7a8aca" roughness={0.4} metalness={0.1} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
};

export const RealisticPlant = ({ type, position, scale = 1, onClick, isSelected }: PlantProps) => {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.5 + position[0]) * 0.02;
      const targetScale = (hovered || isSelected) ? scale * 1.1 : scale;
      groupRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
    }
  });

  const PlantComponent = {
    garlic: GarlicPlant,
    amla: AmlaPlant,
    cannabis: CannabisPlant,
    aloe: AloeVeraPlant,
    hibiscus: HibiscusPlant,
    lupine: LupinePlant,
    neem: NeemPlant,
    turmeric: TurmericPlant,
    rosemary: RosemaryPlant,
  }[type];

  if (!PlantComponent) return null;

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
      
      <PlantComponent scale={1} />
      
      {(isSelected || hovered) && (
        <pointLight position={[0, 0.3, 0]} intensity={0.5} color="#90EE90" distance={0.5} />
      )}
    </group>
  );
};
