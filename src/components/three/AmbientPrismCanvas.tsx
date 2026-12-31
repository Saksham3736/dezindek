'use client';

import dynamic from 'next/dynamic';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, RoundedBox } from '@react-three/drei';
import type { Group, MeshStandardMaterial } from 'three';
import { Color } from 'three';

interface AmbientPrismProps {
  primary: string;
  secondary: string;
  accent: string;
}

function FloatingPrisms({ primary, secondary, accent }: AmbientPrismProps) {
  const groupRef = useRef<Group>(null);
  const mat1 = useRef<MeshStandardMaterial>(null);
  const mat2 = useRef<MeshStandardMaterial>(null);
  const mat3 = useRef<MeshStandardMaterial>(null);

  const targets = useMemo(
    () => ({
      p: new Color(primary),
      s: new Color(secondary),
      a: new Color(accent),
    }),
    [primary, secondary, accent],
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    if (groupRef.current) {
      const targetX = state.pointer.y * 0.14;
      const targetY = state.pointer.x * 0.22;
      groupRef.current.rotation.x += (targetX - groupRef.current.rotation.x) * dt * 2.5;
      groupRef.current.rotation.y += (targetY - groupRef.current.rotation.y) * dt * 2.5;
    }
    if (mat1.current) mat1.current.color.lerp(targets.p, dt * 3);
    if (mat2.current) mat2.current.color.lerp(targets.s, dt * 3);
    if (mat3.current) mat3.current.color.lerp(targets.a, dt * 3);
  });

  return (
    <group ref={groupRef}>
      {/* Primary tilted swatch slab */}
      <Float speed={1.4} rotationIntensity={0.22} floatIntensity={0.55}>
        <RoundedBox args={[2.1, 2.8, 0.16]} radius={0.14} smoothness={4} position={[2.6, 0.2, -1.2]} rotation={[0.18, -0.45, 0.14]}>
          <meshStandardMaterial
            ref={mat1}
            color={primary}
            roughness={0.22}
            metalness={0.25}
            transparent
            opacity={0.78}
          />
        </RoundedBox>
      </Float>

      {/* Secondary frosted prism */}
      <Float speed={1.7} rotationIntensity={0.3} floatIntensity={0.7}>
        <RoundedBox args={[1.65, 2.1, 0.18]} radius={0.16} smoothness={4} position={[-2.9, -0.5, -1.6]} rotation={[-0.14, 0.42, -0.18]}>
          <meshStandardMaterial
            ref={mat2}
            color={secondary}
            roughness={0.28}
            metalness={0.3}
            transparent
            opacity={0.62}
          />
        </RoundedBox>
      </Float>

      {/* Accent floating diamond prism */}
      <Float speed={2.1} rotationIntensity={0.45} floatIntensity={0.8}>
        <mesh position={[1.4, -1.55, -0.4]} rotation={[0.5, 0.6, 0.25]}>
          <octahedronGeometry args={[0.72, 0]} />
          <meshStandardMaterial
            ref={mat3}
            color={accent}
            roughness={0.18}
            metalness={0.35}
            transparent
            opacity={0.72}
          />
        </mesh>
      </Float>

      {/* Subtle architectural frosted ring card */}
      <Float speed={1.1} rotationIntensity={0.18} floatIntensity={0.4}>
        <RoundedBox args={[1.35, 1.35, 0.12]} radius={0.12} smoothness={4} position={[-1.4, 1.55, -2.2]} rotation={[0.25, 0.25, 0.42]}>
          <meshPhysicalMaterial
            color="#27272a"
            roughness={0.15}
            metalness={0.1}
            transmission={0.35}
            transparent
            opacity={0.45}
          />
        </RoundedBox>
      </Float>
    </group>
  );
}

function CssFallback({ primary, secondary, accent }: AmbientPrismProps) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        className="absolute -right-24 top-8 h-72 w-72 rounded-3xl opacity-25 blur-3xl transition-colors duration-700"
        style={{ backgroundColor: primary }}
      />
      <div
        className="absolute -left-24 bottom-8 h-72 w-72 rounded-3xl opacity-20 blur-3xl transition-colors duration-700"
        style={{ backgroundColor: secondary }}
      />
      <div
        className="absolute right-1/3 bottom-16 h-40 w-40 rounded-full opacity-20 blur-2xl transition-colors duration-700"
        style={{ backgroundColor: accent }}
      />
    </div>
  );
}

function AmbientPrismSceneInner({ primary, secondary, accent }: AmbientPrismProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [useFallback, setUseFallback] = useState(false);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isLowPower = typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency <= 2;
    let hasWebGL = true;
    try {
      const c = document.createElement('canvas');
      hasWebGL = Boolean(c.getContext('webgl2') || c.getContext('webgl'));
    } catch {
      hasWebGL = false;
    }
    if (reduced || isLowPower || !hasWebGL) {
      setUseFallback(true);
    }

    const handleVisibility = () => {
      if (document.hidden) setInView(false);
      else setInView(true);
    };
    document.addEventListener('visibilitychange', handleVisibility);

    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      return () => document.removeEventListener('visibilitychange', handleVisibility);
    }
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting && !document.hidden),
      { threshold: 0.05 },
    );
    obs.observe(el);

    return () => {
      obs.disconnect();
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  if (useFallback) {
    return (
      <div ref={containerRef} className="pointer-events-none absolute inset-0 overflow-hidden">
        <CssFallback primary={primary} secondary={secondary} accent={accent} />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0 overflow-hidden opacity-65"
      aria-hidden="true"
    >
      <CssFallback primary={primary} secondary={secondary} accent={accent} />
      <Canvas
        dpr={[1, 1.5]}
        frameloop={inView ? 'always' : 'demand'}
        camera={{ position: [0, 0, 6.4], fov: 44 }}
        gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}
        className="w-full h-full"
      >
        <ambientLight intensity={0.75} />
        <directionalLight position={[5, 6, 5]} intensity={1.35} color="#ffffff" />
        <pointLight position={[-4, -3, 2]} intensity={0.9} color={secondary} />
        <pointLight position={[4, 2, 3]} intensity={0.9} color={primary} />
        <FloatingPrisms primary={primary} secondary={secondary} accent={accent} />
      </Canvas>
    </div>
  );
}

export const AmbientPrismCanvas = dynamic(
  () => Promise.resolve(AmbientPrismSceneInner),
  { ssr: false },
);
