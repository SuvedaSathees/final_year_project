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

// Realistic terracotta pot with textured appearance
const TerracottaPot = ({ scale = 1 }: { scale: number }) => {
  return (
    <group scale={scale}>
      {/* Pot body - tapered cylinder */}
      <mesh position={[0, 0.08, 0]}>
        <cylinderGeometry args={[0.12, 0.08, 0.16, 24]} />
        <meshStandardMaterial 
          color="#c2703b" 
          roughness={0.85} 
          metalness={0.02}
        />
      </mesh>
      {/* Pot rim */}
      <mesh position={[0, 0.17, 0]}>
        <torusGeometry args={[0.125, 0.015, 12, 24]} />
        <meshStandardMaterial color="#b86532" roughness={0.8} />
      </mesh>
      {/* Inner pot edge */}
      <mesh position={[0, 0.16, 0]}>
        <cylinderGeometry args={[0.11, 0.11, 0.02, 24]} />
        <meshStandardMaterial color="#2a1a0a" roughness={0.95} />
      </mesh>
      {/* Soil - dark, granular, uneven */}
      <mesh position={[0, 0.145, 0]}>
        <cylinderGeometry args={[0.1, 0.1, 0.02, 24]} />
        <meshStandardMaterial color="#1a0f06" roughness={0.98} />
      </mesh>
      {/* Soil texture bumps */}
      {[...Array(12)].map((_, i) => {
        const angle = (i / 12) * Math.PI * 2;
        const r = 0.05 + Math.random() * 0.04;
        return (
          <mesh key={i} position={[Math.sin(angle) * r, 0.155, Math.cos(angle) * r]}>
            <sphereGeometry args={[0.008 + Math.random() * 0.006, 6, 6]} />
            <meshStandardMaterial color={Math.random() > 0.5 ? "#2a1810" : "#1a0f06"} roughness={0.98} />
          </mesh>
        );
      })}
      {/* Pot drainage shadow */}
      <mesh position={[0, 0.005, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.09, 24]} />
        <meshStandardMaterial color="#0a0503" roughness={1} transparent opacity={0.3} />
      </mesh>
    </group>
  );
};

// Garlic - realistic with detailed bulb and natural shoots
const GarlicPlant = ({ scale = 1 }: { scale: number }) => {
  return (
    <group scale={scale}>
      {/* Main shoots - long, curved, blade-like */}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => {
        const baseAngle = (i / 7) * Math.PI * 2;
        const curve = 0.15 + Math.random() * 0.1;
        const height = 0.35 + Math.random() * 0.15;
        return (
          <group key={i} position={[0, 0.15, 0]} rotation={[curve, baseAngle, Math.random() * 0.1 - 0.05]}>
            {/* Main blade */}
            <mesh position={[0, height * 0.5, 0]}>
              <boxGeometry args={[0.025, height, 0.003]} />
              <meshStandardMaterial 
                color={i % 2 === 0 ? "#5a9a4d" : "#4a8a3d"} 
                roughness={0.5}
                side={THREE.DoubleSide}
              />
            </mesh>
            {/* Central vein */}
            <mesh position={[0, height * 0.5, 0.002]}>
              <boxGeometry args={[0.004, height * 0.9, 0.001]} />
              <meshStandardMaterial color="#3a7a2d" roughness={0.6} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
};

// Amla Tree - detailed compound pinnate leaves with fruits
const AmlaPlant = ({ scale = 1 }: { scale: number }) => {
  return (
    <group scale={scale}>
      {/* Main trunk */}
      <mesh position={[0, 0.2, 0]}>
        <cylinderGeometry args={[0.015, 0.025, 0.25, 12]} />
        <meshStandardMaterial color="#4a3a2a" roughness={0.9} />
      </mesh>
      {/* Branches with compound leaves */}
      {[0, 1, 2, 3, 4, 5].map((branch) => {
        const angle = (branch / 6) * Math.PI * 2;
        const height = 0.22 + branch * 0.04;
        return (
          <group key={branch} position={[0, height, 0]} rotation={[0.4 + Math.random() * 0.2, angle, 0]}>
            {/* Branch */}
            <mesh position={[0, 0.08, 0]}>
              <cylinderGeometry args={[0.003, 0.005, 0.16, 6]} />
              <meshStandardMaterial color="#5a4a3a" roughness={0.85} />
            </mesh>
            {/* Pinnate leaflets - paired arrangement */}
            {[...Array(11)].map((_, i) => {
              const side = i % 2 === 0 ? -1 : 1;
              const dist = Math.floor(i / 2) * 0.018 + 0.02;
              return (
                <mesh 
                  key={i} 
                  position={[side * 0.015, dist, 0]} 
                  rotation={[0, 0, side * 0.4]}
                  scale={[1, 0.6 + Math.random() * 0.2, 0.15]}
                >
                  <sphereGeometry args={[0.012, 8, 6]} />
                  <meshStandardMaterial 
                    color={i % 3 === 0 ? "#6a9a5a" : i % 3 === 1 ? "#5a8a4a" : "#4a7a3a"} 
                    roughness={0.45} 
                  />
                </mesh>
              );
            })}
            {/* Amla fruits on some branches */}
            {branch % 2 === 0 && (
              <mesh position={[0, 0.14, 0]}>
                <sphereGeometry args={[0.025, 12, 12]} />
                <meshStandardMaterial color="#9ab84a" roughness={0.35} metalness={0.08} />
              </mesh>
            )}
          </group>
        );
      })}
    </group>
  );
};

// Cannabis - highly detailed palmate leaves with serrated edges
const CannabisPlant = ({ scale = 1 }: { scale: number }) => {
  return (
    <group scale={scale}>
      {/* Main stem */}
      <mesh position={[0, 0.22, 0]}>
        <cylinderGeometry args={[0.008, 0.015, 0.35, 10]} />
        <meshStandardMaterial color="#5a8a4a" roughness={0.75} />
      </mesh>
      {/* Palmate leaf sets at different heights */}
      {[0, 1, 2, 3].map((layer) => {
        const height = 0.12 + layer * 0.1;
        const leafCount = 5 + (3 - layer);
        return (
          <group key={layer} position={[0, height, 0]}>
            {[...Array(leafCount)].map((_, finger) => {
              const angle = (finger / leafCount) * Math.PI * 2;
              const length = 0.08 + (Math.abs(finger - leafCount / 2) < leafCount / 4 ? 0.04 : 0);
              return (
                <group key={finger} rotation={[0.35 + layer * 0.08, angle, 0]}>
                  {/* Leaf blade */}
                  <mesh position={[0, length * 0.5, 0]}>
                    <boxGeometry args={[0.018, length, 0.0025]} />
                    <meshStandardMaterial 
                      color={layer % 2 === 0 ? "#4a7a3a" : "#3a6a2a"} 
                      roughness={0.45}
                      side={THREE.DoubleSide}
                    />
                  </mesh>
                  {/* Central vein */}
                  <mesh position={[0, length * 0.5, 0.0015]}>
                    <boxGeometry args={[0.002, length * 0.9, 0.001]} />
                    <meshStandardMaterial color="#2a5a1a" roughness={0.5} />
                  </mesh>
                  {/* Serrated edges */}
                  {[...Array(6)].map((_, s) => (
                    <group key={s}>
                      <mesh position={[0.01, 0.015 + s * 0.012, 0]} rotation={[0, 0, 0.6]}>
                        <coneGeometry args={[0.004, 0.012, 3]} />
                        <meshStandardMaterial color="#3a6a2a" roughness={0.5} />
                      </mesh>
                      <mesh position={[-0.01, 0.018 + s * 0.012, 0]} rotation={[0, 0, -0.6]}>
                        <coneGeometry args={[0.004, 0.012, 3]} />
                        <meshStandardMaterial color="#3a6a2a" roughness={0.5} />
                      </mesh>
                    </group>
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

// Aloe Vera - thick, fleshy, triangular leaves with proper thickness
const AloeVeraPlant = ({ scale = 1 }: { scale: number }) => {
  const leaves = useMemo(() => {
    const result: { angle: number; tilt: number; length: number; thickness: number }[] = [];
    for (let ring = 0; ring < 3; ring++) {
      const count = 5 + ring;
      for (let i = 0; i < count; i++) {
        result.push({
          angle: (i / count) * Math.PI * 2 + ring * 0.35,
          tilt: 0.25 + ring * 0.2,
          length: 0.28 - ring * 0.05,
          thickness: 0.035 - ring * 0.005,
        });
      }
    }
    return result;
  }, []);

  return (
    <group scale={scale}>
      {leaves.map((leaf, i) => (
        <group key={i} rotation={[leaf.tilt, leaf.angle, 0]}>
          {/* Main leaf body - triangular cross-section */}
          <mesh position={[0, leaf.length * 0.5, 0]}>
            <coneGeometry args={[leaf.thickness, leaf.length, 3]} />
            <meshStandardMaterial 
              color={i % 4 === 0 ? "#7ab87a" : i % 4 === 1 ? "#6aa86a" : i % 4 === 2 ? "#5a985a" : "#4a884a"}
              roughness={0.35}
              metalness={0.05}
            />
          </mesh>
          {/* Inner gel highlight */}
          <mesh position={[0, leaf.length * 0.5, 0.01]} scale={[0.7, 0.85, 0.5]}>
            <coneGeometry args={[leaf.thickness * 0.8, leaf.length * 0.8, 3]} />
            <meshStandardMaterial color="#8cc88c" roughness={0.4} transparent opacity={0.6} />
          </mesh>
          {/* Spines along edges */}
          {[...Array(5)].map((_, j) => (
            <group key={j}>
              <mesh position={[leaf.thickness * 0.8, 0.06 + j * 0.045, 0]} rotation={[0, 0, 0.6]}>
                <coneGeometry args={[0.004, 0.018, 4]} />
                <meshStandardMaterial color="#3a6a3a" roughness={0.7} />
              </mesh>
              <mesh position={[-leaf.thickness * 0.8, 0.08 + j * 0.045, 0]} rotation={[0, 0, -0.6]}>
                <coneGeometry args={[0.004, 0.018, 4]} />
                <meshStandardMaterial color="#3a6a3a" roughness={0.7} />
              </mesh>
            </group>
          ))}
        </group>
      ))}
    </group>
  );
};

// Hibiscus - detailed red flowers with visible stamen
const HibiscusPlant = ({ scale = 1 }: { scale: number }) => {
  return (
    <group scale={scale}>
      {/* Main stems */}
      <mesh position={[0, 0.18, 0]}>
        <cylinderGeometry args={[0.012, 0.018, 0.28, 10]} />
        <meshStandardMaterial color="#5a4a3a" roughness={0.85} />
      </mesh>
      {/* Branches with leaves and flowers */}
      {[0, 1, 2, 3, 4].map((branch) => {
        const angle = (branch / 5) * Math.PI * 2;
        return (
          <group key={branch} position={[0, 0.18 + branch * 0.06, 0]} rotation={[0.35, angle, 0]}>
            {/* Branch */}
            <mesh position={[0, 0.06, 0]}>
              <cylinderGeometry args={[0.004, 0.006, 0.12, 6]} />
              <meshStandardMaterial color="#4a6a3a" roughness={0.8} />
            </mesh>
            {/* Heart-shaped leaves */}
            <mesh position={[0.035, 0.05, 0]} rotation={[0, 0, 0.3]} scale={[1, 1.4, 0.12]}>
              <sphereGeometry args={[0.028, 10, 8]} />
              <meshStandardMaterial color="#3a6a2a" roughness={0.45} />
            </mesh>
            <mesh position={[-0.03, 0.07, 0]} rotation={[0, 0, -0.25]} scale={[1, 1.4, 0.12]}>
              <sphereGeometry args={[0.024, 10, 8]} />
              <meshStandardMaterial color="#4a7a3a" roughness={0.45} />
            </mesh>
            {/* Red hibiscus flower */}
            {branch % 2 === 0 && (
              <group position={[0, 0.12, 0]}>
                {/* 5 overlapping petals */}
                {[0, 1, 2, 3, 4].map((petal) => {
                  const petalAngle = (petal / 5) * Math.PI * 2;
                  return (
                    <mesh 
                      key={petal} 
                      position={[Math.sin(petalAngle) * 0.028, 0, Math.cos(petalAngle) * 0.028]} 
                      rotation={[0.25, petalAngle, 0]}
                      scale={[1, 1.2, 0.15]}
                    >
                      <sphereGeometry args={[0.035, 10, 10]} />
                      <meshStandardMaterial color="#dc2626" roughness={0.35} metalness={0.08} />
                    </mesh>
                  );
                })}
                {/* Central stamen column */}
                <mesh position={[0, 0.045, 0]}>
                  <cylinderGeometry args={[0.004, 0.004, 0.09, 8]} />
                  <meshStandardMaterial color="#fbbf24" roughness={0.45} />
                </mesh>
                {/* Anthers at top */}
                {[0, 1, 2, 3, 4].map((a) => (
                  <mesh key={a} position={[Math.sin(a * 1.26) * 0.008, 0.08, Math.cos(a * 1.26) * 0.008]}>
                    <sphereGeometry args={[0.006, 8, 8]} />
                    <meshStandardMaterial color="#f97316" roughness={0.4} />
                  </mesh>
                ))}
              </group>
            )}
          </group>
        );
      })}
    </group>
  );
};

// Lupine - tall flower spikes with palmate leaves
const LupinePlant = ({ scale = 1 }: { scale: number }) => {
  return (
    <group scale={scale}>
      {/* Main stem */}
      <mesh position={[0, 0.25, 0]}>
        <cylinderGeometry args={[0.008, 0.014, 0.4, 10]} />
        <meshStandardMaterial color="#5a8a5a" roughness={0.7} />
      </mesh>
      {/* Palmate leaves at base */}
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((leaf) => {
        const angle = (leaf / 9) * Math.PI * 2;
        return (
          <group key={leaf} position={[0, 0.06, 0]} rotation={[0.75, angle, 0]}>
            <mesh position={[0, 0.07, 0]}>
              <boxGeometry args={[0.012, 0.14, 0.002]} />
              <meshStandardMaterial color={leaf % 2 === 0 ? "#4a8a4a" : "#5a9a5a"} roughness={0.45} side={THREE.DoubleSide} />
            </mesh>
            {/* Leaf vein */}
            <mesh position={[0, 0.07, 0.0015]}>
              <boxGeometry args={[0.002, 0.12, 0.001]} />
              <meshStandardMaterial color="#3a6a3a" roughness={0.5} />
            </mesh>
          </group>
        );
      })}
      {/* Flower spike - dense arrangement */}
      {[...Array(20)].map((_, i) => {
        const height = 0.28 + i * 0.018;
        const flowerAngle = i * 0.65;
        const size = 0.014 - i * 0.0004;
        return (
          <mesh key={i} position={[Math.sin(flowerAngle) * 0.012, height, Math.cos(flowerAngle) * 0.012]}>
            <sphereGeometry args={[size, 10, 10]} />
            <meshStandardMaterial 
              color={i < 7 ? "#5a6a9a" : i < 14 ? "#7a8aba" : "#9aaadc"} 
              roughness={0.35} 
              metalness={0.08}
            />
          </mesh>
        );
      })}
    </group>
  );
};

// Neem - detailed compound pinnate leaves
const NeemPlant = ({ scale = 1 }: { scale: number }) => {
  return (
    <group scale={scale}>
      {/* Main trunk */}
      <mesh position={[0, 0.2, 0]}>
        <cylinderGeometry args={[0.018, 0.028, 0.32, 12]} />
        <meshStandardMaterial color="#4a3a2a" roughness={0.9} />
      </mesh>
      {/* Bark texture rings */}
      {[0, 1, 2, 3].map((ring) => (
        <mesh key={ring} position={[0, 0.08 + ring * 0.06, 0]}>
          <torusGeometry args={[0.02 + ring * 0.001, 0.003, 8, 16]} />
          <meshStandardMaterial color="#3a2a1a" roughness={0.95} />
        </mesh>
      ))}
      {/* Multiple branches with compound leaves */}
      {[0, 1, 2, 3, 4, 5].map((branch) => {
        const branchAngle = (branch / 6) * Math.PI * 2;
        const branchHeight = 0.26 + branch * 0.06;
        return (
          <group key={branch} position={[0, branchHeight, 0]} rotation={[0.5, branchAngle, 0]}>
            {/* Branch stem */}
            <mesh position={[0, 0.1, 0]} rotation={[0.2, 0, 0]}>
              <cylinderGeometry args={[0.003, 0.006, 0.2, 6]} />
              <meshStandardMaterial color="#5a6a4a" roughness={0.8} />
            </mesh>
            {/* Pinnate leaflets - alternate arrangement */}
            {[...Array(9)].map((_, i) => {
              const side = i % 2 === 0 ? -1 : 1;
              const dist = 0.025 + Math.floor(i / 2) * 0.022;
              return (
                <group key={i} position={[0, dist, 0]}>
                  <mesh 
                    position={[side * 0.022, 0, 0]} 
                    rotation={[0, 0, side * 0.35]}
                    scale={[1, 0.7 + Math.random() * 0.2, 0.12]}
                  >
                    <sphereGeometry args={[0.014, 8, 6]} />
                    <meshStandardMaterial 
                      color={i % 3 === 0 ? "#5a8a4a" : i % 3 === 1 ? "#4a7a3a" : "#3a6a2a"} 
                      roughness={0.4} 
                    />
                  </mesh>
                </group>
              );
            })}
          </group>
        );
      })}
    </group>
  );
};

// Turmeric - long curved leaves with underground rhizome
const TurmericPlant = ({ scale = 1 }: { scale: number }) => {
  return (
    <group scale={scale}>
      {/* Pseudostem base */}
      <mesh position={[0, 0.14, 0]}>
        <cylinderGeometry args={[0.028, 0.035, 0.2, 12]} />
        <meshStandardMaterial color="#6a9a5a" roughness={0.65} />
      </mesh>
      {/* Long curved leaves - characteristic of turmeric */}
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const angle = (i / 6) * Math.PI * 2;
        const curve = 0.35 + Math.random() * 0.15;
        const height = 0.4 + Math.random() * 0.1;
        return (
          <group key={i} position={[0, 0.16, 0]} rotation={[curve, angle, 0]}>
            {/* Main leaf blade */}
            <mesh position={[0, height * 0.5, 0]}>
              <boxGeometry args={[0.085, height, 0.008]} />
              <meshStandardMaterial 
                color={i % 2 === 0 ? "#5a9a4d" : "#4a8a3d"} 
                roughness={0.45}
                side={THREE.DoubleSide}
              />
            </mesh>
            {/* Central midrib */}
            <mesh position={[0, height * 0.5, 0.005]}>
              <boxGeometry args={[0.006, height * 0.92, 0.003]} />
              <meshStandardMaterial color="#3a7a2d" roughness={0.55} />
            </mesh>
            {/* Parallel veins */}
            {[-0.025, -0.015, 0.015, 0.025].map((x, j) => (
              <mesh key={j} position={[x, height * 0.5, 0.004]}>
                <boxGeometry args={[0.001, height * 0.85, 0.001]} />
                <meshStandardMaterial color="#4a8a3d" roughness={0.5} transparent opacity={0.7} />
              </mesh>
            ))}
          </group>
        );
      })}
    </group>
  );
};

// Rosemary - needle-like aromatic leaves with blue flowers
const RosemaryPlant = ({ scale = 1 }: { scale: number }) => {
  return (
    <group scale={scale}>
      {/* Multiple woody stems */}
      {[0, 1, 2, 3].map((stem) => {
        const offsetX = Math.sin(stem * 1.57) * 0.025;
        const offsetZ = Math.cos(stem * 1.57) * 0.025;
        return (
          <group key={stem}>
            <mesh position={[offsetX, 0.18, offsetZ]} rotation={[(stem - 1.5) * 0.12, 0, (stem - 1.5) * 0.08]}>
              <cylinderGeometry args={[0.005, 0.01, 0.28, 8]} />
              <meshStandardMaterial color="#6a5a4a" roughness={0.9} />
            </mesh>
            {/* Needle-like leaves along stem */}
            {[...Array(22)].map((_, i) => {
              const height = 0.06 + i * 0.012;
              const rotAngle = i * 0.75;
              return (
                <group key={i} position={[offsetX, height, offsetZ]} rotation={[0, rotAngle, 0]}>
                  <mesh position={[0.016, 0, 0]} rotation={[0, 0, 0.55]}>
                    <boxGeometry args={[0.003, 0.022, 0.0015]} />
                    <meshStandardMaterial color="#4a6a4a" roughness={0.55} />
                  </mesh>
                  <mesh position={[-0.016, 0, 0]} rotation={[0, 0, -0.55]}>
                    <boxGeometry args={[0.003, 0.022, 0.0015]} />
                    <meshStandardMaterial color="#3a5a3a" roughness={0.55} />
                  </mesh>
                </group>
              );
            })}
            {/* Small blue flowers */}
            {stem === 1 && [...Array(5)].map((_, i) => (
              <mesh key={`flower-${i}`} position={[offsetX + 0.02, 0.22 + i * 0.025, offsetZ]}>
                <sphereGeometry args={[0.009, 10, 10]} />
                <meshStandardMaterial color="#7a8aca" roughness={0.35} metalness={0.1} />
              </mesh>
            ))}
          </group>
        );
      })}
    </group>
  );
};

export const RealisticPlant = ({ type, position, scale = 1, onClick, isSelected }: PlantProps) => {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (groupRef.current) {
      // Gentle natural sway
      groupRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.4 + position[0] * 2) * 0.015;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3 + position[2]) * 0.01;
      
      // Smooth scale on hover/select
      const targetScale = (hovered || isSelected) ? scale * 1.08 : scale;
      groupRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.08);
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
      {/* Realistic terracotta pot */}
      <TerracottaPot scale={1} />
      
      {/* Plant growing from pot */}
      <PlantComponent scale={1} />
      
      {/* Soft highlight glow when selected/hovered */}
      {(isSelected || hovered) && (
        <pointLight position={[0, 0.35, 0]} intensity={0.4} color="#90EE90" distance={0.6} decay={2} />
      )}
    </group>
  );
};
