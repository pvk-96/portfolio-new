'use client';

import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, TorusKnot, Stars } from '@react-three/drei';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { createSeededRandom } from '@/lib/random';
import { useAllowHeavyMotion } from '@/hooks/use-allow-heavy-motion';

function PointerLight() {
  const lightRef = useRef<THREE.PointLight>(null);

  useFrame((state) => {
    if (lightRef.current) {
      const x = (state.pointer.x * state.viewport.width) / 2;
      const y = (state.pointer.y * state.viewport.height) / 2;
      lightRef.current.position.x += (x - lightRef.current.position.x) * 0.1;
      lightRef.current.position.y += (y - lightRef.current.position.y) * 0.1;
    }
  });

  return (
    <pointLight
      ref={lightRef}
      distance={8}
      intensity={3}
      color="#39ff14"
      position={[0, 0, 1]}
    />
  );
}

function InteractiveParticles() {
  const ref = useRef<THREE.Points>(null);
  const mousePos = useRef(new THREE.Vector3(0, 0, 0));
  const particleCount = 200;
  const { viewport } = useThree();

  const geometry = useMemo(() => {
    const random = createSeededRandom(11);
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      pos[i * 3] = (random() - 0.5) * 30;
      pos[i * 3 + 1] = (random() - 0.5) * 20;
      pos[i * 3 + 2] = (random() - 0.5) * 10;
    }
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    return geo;
  }, [particleCount]);

  const originalPositions = useMemo(() => {
    const pos = geometry.attributes.position.array as Float32Array;
    return new Float32Array(pos);
  }, [geometry]);

  useEffect(() => () => geometry.dispose(), [geometry]);

  useFrame((state) => {
    if (!ref.current) return;

    mousePos.current.set(
      (state.pointer.x * viewport.width) / 2,
      (state.pointer.y * viewport.height) / 2,
      0
    );

    const pos = ref.current.geometry.attributes.position.array as Float32Array;
    for (let i = 0; i < particleCount; i++) {
      const ix = i * 3;
      const dx = mousePos.current.x - pos[ix];
      const dy = mousePos.current.y - pos[ix + 1];
      const dist = Math.sqrt(dx * dx + dy * dy);
      const force = Math.max(0, (8 - dist) / 8);

      pos[ix] += (originalPositions[ix] - pos[ix]) * 0.02 + dx * force * 0.01;
      pos[ix + 1] += (originalPositions[ix + 1] - pos[ix + 1]) * 0.02 + dy * force * 0.01;
    }
    ref.current.geometry.attributes.position.needsUpdate = true;

    const mat = ref.current.material as THREE.PointsMaterial;
    mat.opacity = 0.3 + Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
  });

  return (
    <points ref={ref} geometry={geometry}>
      <pointsMaterial
        size={0.1}
        color="#00c9a7"
        transparent
        opacity={0.55}
        sizeAttenuation
      />
    </points>
  );
}

function ParticleConnections() {
  const ref = useRef<THREE.LineSegments>(null);
  const particleCount = 80;
  const maxSegments = (particleCount * (particleCount - 1)) / 2;
  const { viewport } = useThree();

  // Pre-allocate the worst case once: rebuilding a BufferGeometry every frame
  // was the most expensive part of this scene. The particle positions live in
  // userData and are only ever mutated through ref.current inside useFrame.
  const lineGeometry = useMemo(() => {
    const random = createSeededRandom(29);
    const points = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      points[i * 3] = (random() - 0.5) * 25;
      points[i * 3 + 1] = (random() - 0.5) * 15;
      points[i * 3 + 2] = (random() - 0.5) * 5;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute(
      'position',
      new THREE.BufferAttribute(new Float32Array(maxSegments * 6), 3)
    );
    geometry.setDrawRange(0, 0);
    geometry.userData = { points };
    return geometry;
  }, [maxSegments]);

  useEffect(() => () => lineGeometry.dispose(), [lineGeometry]);

  useFrame((state) => {
    if (!ref.current) return;
    const geometry = ref.current.geometry;
    const points = geometry.userData.points as Float32Array;
    const mouseX = (state.pointer.x * viewport.width) / 2;
    const mouseY = (state.pointer.y * viewport.height) / 2;

    for (let i = 0; i < particleCount; i++) {
      const ix = i * 3;
      const dx = mouseX - points[ix];
      const dy = mouseY - points[ix + 1];
      const dist = Math.sqrt(dx * dx + dy * dy);
      const push = Math.max(0, (6 - dist) / 6);

      points[ix] += dx * push * 0.02;
      points[ix + 1] += dy * push * 0.02;
    }

    const vertexArray = geometry.attributes.position.array as Float32Array;
    const maxDist = 4;
    let vertex = 0;

    for (let i = 0; i < particleCount; i++) {
      const ix = i * 3;
      for (let j = i + 1; j < particleCount; j++) {
        const jx = j * 3;
        const ddx = points[ix] - points[jx];
        const ddy = points[ix + 1] - points[jx + 1];
        if (Math.sqrt(ddx * ddx + ddy * ddy) < maxDist) {
          vertexArray[vertex++] = points[ix];
          vertexArray[vertex++] = points[ix + 1];
          vertexArray[vertex++] = points[ix + 2];
          vertexArray[vertex++] = points[jx];
          vertexArray[vertex++] = points[jx + 1];
          vertexArray[vertex++] = points[jx + 2];
        }
      }
    }

    geometry.attributes.position.needsUpdate = true;
    geometry.setDrawRange(0, vertex / 3);
  });

  return <lineSegments ref={ref} geometry={lineGeometry}>
    <lineBasicMaterial color="#00c9a7" transparent opacity={0.15} />
  </lineSegments>;
}

function AnimatedMesh() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.1;
      meshRef.current.rotation.y += delta * 0.15;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1}>
      <TorusKnot ref={meshRef} args={[9, 1.5, 300, 20]}>
        <meshStandardMaterial
          color="#00c9a7"
          wireframe
          transparent
          opacity={0.25}
        />
      </TorusKnot>
    </Float>
  );
}

const fallbackStyle = {
  background:
    'radial-gradient(circle at 72% 18%, rgba(0,201,167,0.12), transparent 55%), radial-gradient(circle at 12% 82%, rgba(57,255,20,0.05), transparent 50%)',
};

export default function HeroScene() {
  const allowHeavyMotion = useAllowHeavyMotion();

  if (!allowHeavyMotion) {
    return (
      <div
        aria-hidden="true"
        className="fixed inset-0 z-[-2] pointer-events-none bg-[var(--color-bg)]"
        style={fallbackStyle}
      />
    );
  }

  return (
    <div className="fixed inset-0 z-[-2] bg-[var(--color-bg)] pointer-events-none" aria-hidden="true">
      <Canvas camera={{ position: [0, 0, 20], fov: 60 }} dpr={[1, 1.75]}>
        <fog attach="fog" args={['#0e0c0a', 15, 30]} />
        <ambientLight intensity={0.2} />

        <pointLight position={[10, 10, 10]} intensity={0.5} color="#00c9a7" />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#0e0c0a" />

        <PointerLight />

        <InteractiveParticles />
        <ParticleConnections />

        <AnimatedMesh />
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={0.5} />
      </Canvas>
      <div className="absolute inset-0 bg-[#0e0c0a]/5" />
    </div>
  );
}
