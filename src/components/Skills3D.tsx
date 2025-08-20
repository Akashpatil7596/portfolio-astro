import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Text, Box, Sphere, Float, MeshWobbleMaterial } from '@react-three/drei';
import * as THREE from 'three';
import { motion } from 'framer-motion';

interface SkillNodeProps {
  position: [number, number, number];
  name: string;
  level: number;
  color: string;
}

function SkillNode({ position, name, level, color }: SkillNodeProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.5;
      if (hovered) {
        meshRef.current.scale.x = meshRef.current.scale.y = meshRef.current.scale.z = 1.2;
      } else {
        meshRef.current.scale.x = meshRef.current.scale.y = meshRef.current.scale.z = 1;
      }
    }
  });

  const scale = (level / 100) * 0.8 + 0.4;

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <group position={position}>
        <Sphere
          ref={meshRef}
          args={[scale, 32, 32]}
          onPointerOver={() => setHovered(true)}
          onPointerOut={() => setHovered(false)}
        >
          <MeshWobbleMaterial
            attach="material"
            color={color}
            speed={1}
            factor={0.6}
            emissive={color}
            emissiveIntensity={hovered ? 0.5 : 0.2}
          />
        </Sphere>
        <Text
          position={[0, scale + 0.5, 0]}
          fontSize={0.3}
          color={hovered ? '#ffffff' : '#888888'}
          anchorX="center"
          anchorY="middle"
        >
          {name}
        </Text>
        <Text
          position={[0, -(scale + 0.3), 0]}
          fontSize={0.2}
          color="#666666"
          anchorX="center"
          anchorY="middle"
        >
          {level}%
        </Text>
      </group>
    </Float>
  );
}

function SkillsCloud() {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.1;
    }
  });

  const skills = [
    { name: 'Express.js', level: 95, color: '#68A063', position: [0, 0, 0] as [number, number, number] },
    { name: 'MongoDB', level: 95, color: '#4DB33D', position: [3, 0, 0] as [number, number, number] },
    { name: 'React', level: 75, color: '#61DAFB', position: [-3, 0, 0] as [number, number, number] },
    { name: 'Node.js', level: 92, color: '#339933', position: [0, 2, 0] as [number, number, number] },
    { name: 'TypeScript', level: 72, color: '#3178C6', position: [0, -2, 0] as [number, number, number] },
    { name: 'Stripe', level: 90, color: '#008CDD', position: [2, 2, -1] as [number, number, number] },
    { name: 'PostgreSQL', level: 70, color: '#336791', position: [-2, -2, -1] as [number, number, number] },
    { name: 'Redis', level: 70, color: '#DC382D', position: [2, -2, 1] as [number, number, number] },
    { name: 'NestJS', level: 75, color: '#E0234E', position: [-2, 2, 1] as [number, number, number] },
  ];

  return (
    <group ref={groupRef}>
      {skills.map((skill, index) => (
        <SkillNode
          key={index}
          position={skill.position}
          name={skill.name}
          level={skill.level}
          color={skill.color}
        />
      ))}
    </group>
  );
}

const Skills3D: React.FC = () => {
  return (
    <div className="w-full h-[600px] relative">
      <Canvas
        camera={{ position: [0, 0, 10], fov: 50 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <pointLight position={[-10, -10, -10]} intensity={0.5} />
        
        <SkillsCloud />
      </Canvas>
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-center"
      >
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Drag to rotate • Hover to highlight
        </p>
      </motion.div>
    </div>
  );
};

export default Skills3D;