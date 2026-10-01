// src/components/canvas/WorkshopLattice.tsx
import React, { useMemo, useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { relationshipData } from '@/data/relationships';
import { LatticeFallback } from './LatticeFallback';

interface LatticeSceneProps {
  isDark: boolean;
}

const LatticeScene: React.FC<LatticeSceneProps> = ({ isDark }) => {
  const groupRef = useRef<THREE.Group>(null);
  const targetRotation = useRef({ x: 0, y: 0 });

  // Compute 3D node coordinates deterministically in a dimensional cluster
  const { nodeMap, nodeArray, edgeLines } = useMemo(() => {
    const nodes = relationshipData.nodes;
    const map = new Map<string, THREE.Vector3>();

    // Golden spiral distribution on sphere with radius variation
    nodes.forEach((node, i) => {
      const phi = Math.acos(-1 + (2 * i) / nodes.length);
      const theta = Math.sqrt(nodes.length * Math.PI) * phi;
      const radius = 2.4 + (node.group % 3) * 0.4;

      const vec = new THREE.Vector3(
        radius * Math.cos(theta) * Math.sin(phi),
        radius * Math.sin(theta) * Math.sin(phi) * 0.8,
        radius * Math.cos(phi)
      );
      map.set(node.id, vec);
    });

    // Compute edge line geometry pairs
    const linePoints: THREE.Vector3[] = [];
    relationshipData.edges.forEach((edge) => {
      const p1 = map.get(edge.source);
      const p2 = map.get(edge.target);
      if (p1 && p2) {
        linePoints.push(p1, p2);
      }
    });

    const linesGeometry = new THREE.BufferGeometry().setFromPoints(linePoints);

    return {
      nodeMap: map,
      nodeArray: nodes,
      edgeLines: linesGeometry,
    };
  }, []);

  // Listen to mouse movement for gentle parallax
  useEffect(() => {
    const handlePointerMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 0.4;
      const y = (e.clientY / window.innerHeight - 0.5) * 0.4;
      targetRotation.current = { x: y, y: x };
    };

    window.addEventListener('mousemove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('mousemove', handlePointerMove);
  }, []);

  // Frame update: slow continuous rotation with smooth cursor dampening
  useFrame((state, delta) => {
    if (!groupRef.current) return;
    
    // Slow autonomous idle rotation
    groupRef.current.rotation.y += delta * 0.08;
    
    // Dampened cursor tilt
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetRotation.current.x,
      0.05
    );
    groupRef.current.rotation.z = THREE.MathUtils.lerp(
      groupRef.current.rotation.z,
      -targetRotation.current.y * 0.5,
      0.05
    );
  });

  const nodeColor = isDark ? '#818cf8' : '#4f46e5';
  const edgeColor = isDark ? '#4338ca' : '#a5b4fc';

  return (
    <group ref={groupRef}>
      {/* Structural Network Edges */}
      <lineSegments geometry={edgeLines}>
        <lineBasicMaterial
          color={edgeColor}
          transparent
          opacity={isDark ? 0.35 : 0.45}
          linewidth={1}
        />
      </lineSegments>

      {/* Relationship Entity Nodes */}
      {nodeArray.map((node) => {
        const pos = nodeMap.get(node.id) || new THREE.Vector3();
        const size = node.importance * 0.08;
        return (
          <mesh key={node.id} position={pos}>
            <sphereGeometry args={[size, 16, 16]} />
            <meshStandardMaterial
              color={nodeColor}
              emissive={nodeColor}
              emissiveIntensity={isDark ? 0.4 : 0.15}
              roughness={0.3}
              metalness={0.7}
            />
          </mesh>
        );
      })}
    </group>
  );
};

export const WorkshopLattice: React.FC<{ isDark: boolean; className?: string }> = ({
  isDark,
  className = '',
}) => {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  // Fallback for reduced motion preference or WebGL rendering failure
  if (prefersReducedMotion || hasError) {
    return <LatticeFallback className={className} />;
  }

  return (
    <div className={`relative w-full h-full ${className}`} aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 7], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0);
        }}
        onError={() => setHasError(true)}
      >
        <ambientLight intensity={isDark ? 0.6 : 0.8} />
        <directionalLight position={[5, 8, 5]} intensity={isDark ? 0.8 : 1.0} />
        <directionalLight position={[-5, -4, -2]} intensity={0.4} />
        <LatticeScene isDark={isDark} />
      </Canvas>
    </div>
  );
};
