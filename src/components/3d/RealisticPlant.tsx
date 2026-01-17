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

// Premium realistic terracotta/ceramic pot
const RealisticPot = ({ scale = 1 }: { scale: number }) => {
  return (
    <group scale={scale}>
      {/* Main pot body - elegant tapered shape */}
      <mesh position={[0, 0.09, 0]}>
        <cylinderGeometry args={[0.14, 0.09, 0.18, 32]} />
        <meshStandardMaterial 
          color="#c2703b" 
          roughness={0.75} 
          metalness={0.02}
        />
      </mesh>
      
      {/* Pot rim - rounded edge */}
      <mesh position={[0, 0.19, 0]}>
        <torusGeometry args={[0.145, 0.018, 16, 32]} />
        <meshStandardMaterial color="#b86532" roughness={0.7} />
      </mesh>
      
      {/* Inner dark rim */}
      <mesh position={[0, 0.185, 0]}>
        <cylinderGeometry args={[0.13, 0.13, 0.015, 32]} />
        <meshStandardMaterial color="#1a0f06" roughness={0.95} />
      </mesh>
      
      {/* Soil surface - dark, uneven, moist look */}
      <mesh position={[0, 0.175, 0]}>
        <cylinderGeometry args={[0.12, 0.12, 0.02, 32]} />
        <meshStandardMaterial color="#1a0f08" roughness={0.98} />
      </mesh>
      
      {/* Soil granules for texture */}
      {[...Array(20)].map((_, i) => {
        const angle = (i / 20) * Math.PI * 2;
        const r = 0.03 + Math.random() * 0.07;
        return (
          <mesh key={i} position={[Math.sin(angle) * r, 0.185, Math.cos(angle) * r]}>
            <sphereGeometry args={[0.006 + Math.random() * 0.008, 6, 6]} />
            <meshStandardMaterial 
              color={Math.random() > 0.5 ? "#2a1810" : "#1a0f06"} 
              roughness={0.98} 
            />
          </mesh>
        );
      })}
      
      {/* Base shadow disk */}
      <mesh position={[0, 0.005, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.1, 32]} />
        <meshStandardMaterial color="#0a0503" roughness={1} transparent opacity={0.2} />
      </mesh>
    </group>
  );
};

// Garlic - slender green blade leaves with bulb hint
const GarlicPlant = ({ scale = 1 }: { scale: number }) => {
  return (
    <group scale={scale}>
      {/* Multiple blade-like leaves emerging */}
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
        const baseAngle = (i / 8) * Math.PI * 2 + Math.random() * 0.2;
        const curve = 0.12 + Math.random() * 0.08;
        const height = 0.38 + Math.random() * 0.12;
        const twist = (Math.random() - 0.5) * 0.15;
        
        return (
          <group key={i} position={[0, 0.17, 0]} rotation={[curve, baseAngle, twist]}>
            {/* Main leaf blade */}
            <mesh position={[0, height * 0.5, 0]}>
              <boxGeometry args={[0.028, height, 0.004]} />
              <meshStandardMaterial 
                color={i % 2 === 0 ? "#5a9a4d" : "#4a8a3d"} 
                roughness={0.45}
                side={THREE.DoubleSide}
              />
            </mesh>
            {/* Central vein - lighter */}
            <mesh position={[0, height * 0.5, 0.003]}>
              <boxGeometry args={[0.005, height * 0.92, 0.001]} />
              <meshStandardMaterial color="#7ab86a" roughness={0.5} />
            </mesh>
            {/* Leaf tip taper */}
            <mesh position={[0, height - 0.02, 0]} rotation={[0.3, 0, 0]}>
              <coneGeometry args={[0.01, 0.04, 3]} />
              <meshStandardMaterial color="#4a8a3d" roughness={0.5} />
            </mesh>
          </group>
        );
      })}
      
      {/* Bulb peek at soil */}
      <mesh position={[0, 0.16, 0]}>
        <sphereGeometry args={[0.04, 12, 12]} />
        <meshStandardMaterial color="#f5f0e0" roughness={0.8} />
      </mesh>
    </group>
  );
};

// Amla Tree - compound pinnate leaves with fruits
const AmlaPlant = ({ scale = 1 }: { scale: number }) => {
  return (
    <group scale={scale}>
      {/* Main trunk - woody texture */}
      <mesh position={[0, 0.28, 0]}>
        <cylinderGeometry args={[0.018, 0.028, 0.35, 12]} />
        <meshStandardMaterial color="#4a3a2a" roughness={0.9} />
      </mesh>
      
      {/* Bark texture */}
      {[0, 1, 2, 3, 4].map((ring) => (
        <mesh key={ring} position={[0, 0.12 + ring * 0.05, 0]}>
          <torusGeometry args={[0.022 - ring * 0.001, 0.002, 8, 20]} />
          <meshStandardMaterial color="#3a2a1a" roughness={0.95} />
        </mesh>
      ))}
      
      {/* Branches with compound leaves */}
      {[0, 1, 2, 3, 4, 5].map((branch) => {
        const angle = (branch / 6) * Math.PI * 2 + 0.2;
        const height = 0.3 + branch * 0.05;
        const tilt = 0.35 + Math.random() * 0.2;
        
        return (
          <group key={branch} position={[0, height, 0]} rotation={[tilt, angle, 0]}>
            {/* Branch */}
            <mesh position={[0, 0.09, 0]}>
              <cylinderGeometry args={[0.004, 0.007, 0.18, 8]} />
              <meshStandardMaterial color="#5a4a3a" roughness={0.85} />
            </mesh>
            
            {/* Pinnate leaflets */}
            {[...Array(13)].map((_, i) => {
              const side = i % 2 === 0 ? -1 : 1;
              const dist = 0.02 + Math.floor(i / 2) * 0.015;
              return (
                <mesh 
                  key={i} 
                  position={[side * 0.018, dist, 0]} 
                  rotation={[0, 0, side * 0.45]}
                  scale={[1, 0.5 + Math.random() * 0.3, 0.12]}
                >
                  <sphereGeometry args={[0.014, 10, 8]} />
                  <meshStandardMaterial 
                    color={i % 3 === 0 ? "#6aa85a" : i % 3 === 1 ? "#5a9a4a" : "#4a8a3a"} 
                    roughness={0.4} 
                  />
                </mesh>
              );
            })}
            
            {/* Amla fruits */}
            {branch % 2 === 0 && (
              <mesh position={[0, 0.15, 0]}>
                <sphereGeometry args={[0.028, 14, 14]} />
                <meshStandardMaterial color="#9ab84a" roughness={0.3} metalness={0.1} />
              </mesh>
            )}
          </group>
        );
      })}
    </group>
  );
};

// Cannabis - distinctive serrated palmate leaves
const CannabisPlant = ({ scale = 1 }: { scale: number }) => {
  return (
    <group scale={scale}>
      {/* Main stem */}
      <mesh position={[0, 0.26, 0]}>
        <cylinderGeometry args={[0.01, 0.018, 0.4, 12]} />
        <meshStandardMaterial color="#5a8a4a" roughness={0.7} />
      </mesh>
      
      {/* Palmate leaf clusters at different heights */}
      {[0, 1, 2, 3].map((layer) => {
        const height = 0.15 + layer * 0.11;
        const leafCount = 7 - layer;
        const layerRotation = layer * 0.4;
        
        return (
          <group key={layer} position={[0, height, 0]} rotation={[0, layerRotation, 0]}>
            {[...Array(leafCount)].map((_, finger) => {
              const fingerAngle = (finger / leafCount) * Math.PI * 2;
              const length = 0.1 + (Math.abs(finger - leafCount / 2) < leafCount / 3 ? 0.05 : 0);
              
              return (
                <group key={finger} rotation={[0.3 + layer * 0.1, fingerAngle, 0]}>
                  {/* Leaf blade */}
                  <mesh position={[0, length * 0.5, 0]}>
                    <boxGeometry args={[0.022, length, 0.003]} />
                    <meshStandardMaterial 
                      color={layer % 2 === 0 ? "#4a7a3a" : "#3a6a2a"} 
                      roughness={0.4}
                      side={THREE.DoubleSide}
                    />
                  </mesh>
                  
                  {/* Central vein */}
                  <mesh position={[0, length * 0.5, 0.002]}>
                    <boxGeometry args={[0.003, length * 0.9, 0.001]} />
                    <meshStandardMaterial color="#2a5a1a" roughness={0.5} />
                  </mesh>
                  
                  {/* Serrations */}
                  {[...Array(7)].map((_, s) => (
                    <group key={s}>
                      <mesh position={[0.012, 0.018 + s * 0.012, 0]} rotation={[0, 0, 0.7]}>
                        <coneGeometry args={[0.005, 0.015, 3]} />
                        <meshStandardMaterial color="#3a6a2a" roughness={0.45} />
                      </mesh>
                      <mesh position={[-0.012, 0.022 + s * 0.012, 0]} rotation={[0, 0, -0.7]}>
                        <coneGeometry args={[0.005, 0.015, 3]} />
                        <meshStandardMaterial color="#3a6a2a" roughness={0.45} />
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

// Aloe Vera - thick fleshy succulent leaves
const AloeVeraPlant = ({ scale = 1 }: { scale: number }) => {
  const leaves = useMemo(() => {
    const result: { angle: number; tilt: number; length: number; thickness: number }[] = [];
    for (let ring = 0; ring < 3; ring++) {
      const count = 5 + ring;
      for (let i = 0; i < count; i++) {
        result.push({
          angle: (i / count) * Math.PI * 2 + ring * 0.4,
          tilt: 0.2 + ring * 0.22,
          length: 0.3 - ring * 0.04,
          thickness: 0.04 - ring * 0.005,
        });
      }
    }
    return result;
  }, []);

  return (
    <group scale={scale}>
      {leaves.map((leaf, i) => (
        <group key={i} rotation={[leaf.tilt, leaf.angle, 0]} position={[0, 0.17, 0]}>
          {/* Fleshy leaf body */}
          <mesh position={[0, leaf.length * 0.5, 0]}>
            <coneGeometry args={[leaf.thickness, leaf.length, 3]} />
            <meshStandardMaterial 
              color={i % 4 === 0 ? "#7ab87a" : i % 4 === 1 ? "#6aaa6a" : i % 4 === 2 ? "#5a9a5a" : "#4a8a4a"}
              roughness={0.32}
              metalness={0.06}
            />
          </mesh>
          
          {/* Inner gel translucent layer */}
          <mesh position={[0, leaf.length * 0.5, 0.012]} scale={[0.65, 0.88, 0.4]}>
            <coneGeometry args={[leaf.thickness * 0.8, leaf.length * 0.85, 3]} />
            <meshStandardMaterial color="#9ad89a" roughness={0.35} transparent opacity={0.55} />
          </mesh>
          
          {/* Edge spines */}
          {[...Array(6)].map((_, j) => (
            <group key={j}>
              <mesh position={[leaf.thickness * 0.9, 0.05 + j * 0.04, 0]} rotation={[0, 0, 0.65]}>
                <coneGeometry args={[0.005, 0.02, 4]} />
                <meshStandardMaterial color="#3a7a3a" roughness={0.65} />
              </mesh>
              <mesh position={[-leaf.thickness * 0.9, 0.07 + j * 0.04, 0]} rotation={[0, 0, -0.65]}>
                <coneGeometry args={[0.005, 0.02, 4]} />
                <meshStandardMaterial color="#3a7a3a" roughness={0.65} />
              </mesh>
            </group>
          ))}
        </group>
      ))}
    </group>
  );
};

// Hibiscus - broad leaves and large red flower
const HibiscusPlant = ({ scale = 1 }: { scale: number }) => {
  return (
    <group scale={scale}>
      {/* Main stems */}
      <mesh position={[0, 0.22, 0]}>
        <cylinderGeometry args={[0.014, 0.022, 0.32, 12]} />
        <meshStandardMaterial color="#5a4a3a" roughness={0.85} />
      </mesh>
      
      {/* Branches with leaves and flowers */}
      {[0, 1, 2, 3, 4].map((branch) => {
        const angle = (branch / 5) * Math.PI * 2 + 0.3;
        const height = 0.2 + branch * 0.07;
        
        return (
          <group key={branch} position={[0, height, 0]} rotation={[0.4, angle, 0]}>
            {/* Branch */}
            <mesh position={[0, 0.07, 0]}>
              <cylinderGeometry args={[0.005, 0.008, 0.14, 8]} />
              <meshStandardMaterial color="#4a6a3a" roughness={0.8} />
            </mesh>
            
            {/* Broad heart-shaped leaves */}
            <mesh position={[0.04, 0.06, 0]} rotation={[0, 0, 0.35]} scale={[1, 1.5, 0.1]}>
              <sphereGeometry args={[0.032, 12, 10]} />
              <meshStandardMaterial color="#3a6a2a" roughness={0.42} />
            </mesh>
            <mesh position={[-0.035, 0.08, 0]} rotation={[0, 0, -0.3]} scale={[1, 1.5, 0.1]}>
              <sphereGeometry args={[0.028, 12, 10]} />
              <meshStandardMaterial color="#4a7a3a" roughness={0.42} />
            </mesh>
            
            {/* Large red hibiscus flower */}
            {branch % 2 === 0 && (
              <group position={[0, 0.14, 0]}>
                {/* 5 overlapping petals */}
                {[0, 1, 2, 3, 4].map((petal) => {
                  const petalAngle = (petal / 5) * Math.PI * 2;
                  return (
                    <mesh 
                      key={petal} 
                      position={[Math.sin(petalAngle) * 0.032, 0, Math.cos(petalAngle) * 0.032]} 
                      rotation={[0.3, petalAngle, 0]}
                      scale={[1, 1.3, 0.12]}
                    >
                      <sphereGeometry args={[0.042, 12, 12]} />
                      <meshStandardMaterial color="#dc2626" roughness={0.3} metalness={0.1} />
                    </mesh>
                  );
                })}
                
                {/* Stamen column */}
                <mesh position={[0, 0.055, 0]}>
                  <cylinderGeometry args={[0.005, 0.005, 0.11, 10]} />
                  <meshStandardMaterial color="#fbbf24" roughness={0.4} />
                </mesh>
                
                {/* Anthers */}
                {[0, 1, 2, 3, 4, 5].map((a) => (
                  <mesh key={a} position={[Math.sin(a * 1.05) * 0.01, 0.1, Math.cos(a * 1.05) * 0.01]}>
                    <sphereGeometry args={[0.007, 10, 10]} />
                    <meshStandardMaterial color="#f97316" roughness={0.35} />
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

// Lupine - tall flower spike with palmate leaves
const LupinePlant = ({ scale = 1 }: { scale: number }) => {
  return (
    <group scale={scale}>
      {/* Main stem */}
      <mesh position={[0, 0.28, 0]}>
        <cylinderGeometry args={[0.009, 0.016, 0.45, 12]} />
        <meshStandardMaterial color="#5a8a5a" roughness={0.65} />
      </mesh>
      
      {/* Palmate leaves at base */}
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((leaf) => {
        const angle = (leaf / 10) * Math.PI * 2;
        return (
          <group key={leaf} position={[0, 0.08, 0]} rotation={[0.75, angle, 0]}>
            <mesh position={[0, 0.08, 0]}>
              <boxGeometry args={[0.014, 0.16, 0.002]} />
              <meshStandardMaterial color={leaf % 2 === 0 ? "#4a8a4a" : "#5a9a5a"} roughness={0.42} side={THREE.DoubleSide} />
            </mesh>
            <mesh position={[0, 0.08, 0.002]}>
              <boxGeometry args={[0.002, 0.14, 0.001]} />
              <meshStandardMaterial color="#3a7a3a" roughness={0.5} />
            </mesh>
          </group>
        );
      })}
      
      {/* Dense flower spike */}
      {[...Array(25)].map((_, i) => {
        const height = 0.32 + i * 0.015;
        const flowerAngle = i * 0.6;
        const size = 0.016 - i * 0.0003;
        return (
          <mesh key={i} position={[Math.sin(flowerAngle) * 0.014, height, Math.cos(flowerAngle) * 0.014]}>
            <sphereGeometry args={[size, 12, 12]} />
            <meshStandardMaterial 
              color={i < 8 ? "#5a6a9a" : i < 16 ? "#7a8aba" : "#9aaadc"} 
              roughness={0.32} 
              metalness={0.1}
            />
          </mesh>
        );
      })}
    </group>
  );
};

// Neem Tree - compound pinnate leaves, woody stem
const NeemPlant = ({ scale = 1 }: { scale: number }) => {
  return (
    <group scale={scale}>
      {/* Main trunk */}
      <mesh position={[0, 0.24, 0]}>
        <cylinderGeometry args={[0.02, 0.032, 0.38, 14]} />
        <meshStandardMaterial color="#4a3a2a" roughness={0.9} />
      </mesh>
      
      {/* Bark texture */}
      {[0, 1, 2, 3, 4, 5].map((ring) => (
        <mesh key={ring} position={[0, 0.08 + ring * 0.05, 0]}>
          <torusGeometry args={[0.024 - ring * 0.001, 0.003, 10, 24]} />
          <meshStandardMaterial color="#3a2a1a" roughness={0.95} />
        </mesh>
      ))}
      
      {/* Branches with compound leaves */}
      {[0, 1, 2, 3, 4, 5, 6].map((branch) => {
        const branchAngle = (branch / 7) * Math.PI * 2 + 0.15;
        const branchHeight = 0.28 + branch * 0.05;
        
        return (
          <group key={branch} position={[0, branchHeight, 0]} rotation={[0.5, branchAngle, 0]}>
            <mesh position={[0, 0.1, 0]} rotation={[0.15, 0, 0]}>
              <cylinderGeometry args={[0.004, 0.007, 0.2, 8]} />
              <meshStandardMaterial color="#5a6a4a" roughness={0.8} />
            </mesh>
            
            {/* Pinnate leaflets */}
            {[...Array(11)].map((_, i) => {
              const side = i % 2 === 0 ? -1 : 1;
              const dist = 0.025 + Math.floor(i / 2) * 0.02;
              return (
                <mesh 
                  key={i}
                  position={[side * 0.024, dist, 0]} 
                  rotation={[0, 0, side * 0.38]}
                  scale={[1, 0.65 + Math.random() * 0.25, 0.1]}
                >
                  <sphereGeometry args={[0.016, 10, 8]} />
                  <meshStandardMaterial 
                    color={i % 3 === 0 ? "#5a8a4a" : i % 3 === 1 ? "#4a7a3a" : "#3a6a2a"} 
                    roughness={0.38} 
                  />
                </mesh>
              );
            })}
          </group>
        );
      })}
    </group>
  );
};

// Turmeric - broad curved leaves from thick base
const TurmericPlant = ({ scale = 1 }: { scale: number }) => {
  return (
    <group scale={scale}>
      {/* Pseudostem */}
      <mesh position={[0, 0.18, 0]}>
        <cylinderGeometry args={[0.032, 0.04, 0.24, 14]} />
        <meshStandardMaterial color="#6a9a5a" roughness={0.6} />
      </mesh>
      
      {/* Long curved banana-like leaves */}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => {
        const angle = (i / 7) * Math.PI * 2 + 0.1;
        const curve = 0.32 + Math.random() * 0.15;
        const height = 0.45 + Math.random() * 0.1;
        const twist = (Math.random() - 0.5) * 0.1;
        
        return (
          <group key={i} position={[0, 0.2, 0]} rotation={[curve, angle, twist]}>
            {/* Main leaf blade */}
            <mesh position={[0, height * 0.5, 0]}>
              <boxGeometry args={[0.095, height, 0.01]} />
              <meshStandardMaterial 
                color={i % 2 === 0 ? "#5a9a4d" : "#4a8a3d"} 
                roughness={0.42}
                side={THREE.DoubleSide}
              />
            </mesh>
            
            {/* Central midrib */}
            <mesh position={[0, height * 0.5, 0.006]}>
              <boxGeometry args={[0.008, height * 0.94, 0.004]} />
              <meshStandardMaterial color="#3a7a2d" roughness={0.52} />
            </mesh>
            
            {/* Parallel veins */}
            {[-0.03, -0.018, 0.018, 0.03].map((x, j) => (
              <mesh key={j} position={[x, height * 0.5, 0.005]}>
                <boxGeometry args={[0.001, height * 0.88, 0.001]} />
                <meshStandardMaterial color="#4a8a3d" roughness={0.5} transparent opacity={0.6} />
              </mesh>
            ))}
          </group>
        );
      })}
    </group>
  );
};

// Rosemary - needle-like aromatic leaves, bushy form
const RosemaryPlant = ({ scale = 1 }: { scale: number }) => {
  return (
    <group scale={scale}>
      {/* Multiple woody stems */}
      {[0, 1, 2, 3, 4].map((stem) => {
        const offsetX = Math.sin(stem * 1.26) * 0.028;
        const offsetZ = Math.cos(stem * 1.26) * 0.028;
        const tilt = (stem - 2) * 0.1;
        
        return (
          <group key={stem}>
            <mesh position={[offsetX, 0.2, offsetZ]} rotation={[tilt * 0.8, 0, tilt]}>
              <cylinderGeometry args={[0.006, 0.012, 0.32, 10]} />
              <meshStandardMaterial color="#6a5a4a" roughness={0.88} />
            </mesh>
            
            {/* Needle-like leaves */}
            {[...Array(26)].map((_, i) => {
              const height = 0.06 + i * 0.011;
              const rotAngle = i * 0.72;
              return (
                <group key={i} position={[offsetX, height, offsetZ]} rotation={[0, rotAngle, 0]}>
                  <mesh position={[0.018, 0, 0]} rotation={[0, 0, 0.58]}>
                    <boxGeometry args={[0.004, 0.024, 0.002]} />
                    <meshStandardMaterial color="#4a6a4a" roughness={0.52} />
                  </mesh>
                  <mesh position={[-0.018, 0, 0]} rotation={[0, 0, -0.58]}>
                    <boxGeometry args={[0.004, 0.024, 0.002]} />
                    <meshStandardMaterial color="#3a5a3a" roughness={0.52} />
                  </mesh>
                </group>
              );
            })}
            
            {/* Small blue flowers */}
            {stem === 2 && [...Array(6)].map((_, i) => (
              <mesh key={`flower-${i}`} position={[offsetX + 0.022, 0.24 + i * 0.022, offsetZ]}>
                <sphereGeometry args={[0.01, 12, 12]} />
                <meshStandardMaterial color="#7a8aca" roughness={0.32} metalness={0.12} />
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
      // Very subtle natural sway
      groupRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.35 + position[0] * 2) * 0.012;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.28 + position[2]) * 0.008;
      
      // Smooth scale on hover/select
      const targetScale = (hovered || isSelected) ? scale * 1.06 : scale;
      groupRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.06);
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
      {/* Realistic pot */}
      <RealisticPot scale={1} />
      
      {/* Plant */}
      <PlantComponent scale={1} />
      
      {/* Subtle glow on interaction */}
      {(isSelected || hovered) && (
        <pointLight position={[0, 0.4, 0]} intensity={0.35} color="#90EE90" distance={0.7} decay={2} />
      )}
    </group>
  );
};
