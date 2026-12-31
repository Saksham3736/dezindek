'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, RoundedBox } from '@react-three/drei';
import type { Group } from 'three';
import type { RadiusOption, ShadowOption } from '@/types/deck';
import { getRadiusSpec } from '@/data/styles';

interface Deck3DPreviewProps {
  primary: string;
  secondary: string;
  accent: string;
  neutral: string;
  radius: RadiusOption;
  shadow: ShadowOption;
}

function getCornerRadius3D(radius: RadiusOption): number {
  switch (radius) {
    case 'sharp':
      return 0.01;
    case 'subtle':
      return 0.06;
    case 'rounded':
      return 0.16;
    case 'pill':
      return 0.34;
  }
}

function getLayerGap(shadow: ShadowOption): number {
  switch (shadow) {
    case 'flat':
      return 0.065;
    case 'soft':
      return 0.2;
    case 'elevated':
      return 0.36;
  }
}

function StackedTokenDeck({
  primary,
  secondary,
  accent,
  neutral,
  radius,
  shadow,
}: Deck3DPreviewProps) {
  const groupRef = useRef<Group>(null);
  const corner = getCornerRadius3D(radius);
  const gap = getLayerGap(shadow);

  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.9) * 0.06;
  });

  const cards = [
    { color: neutral, w: 3.1, h: 1.95, y: -0.05, z: -gap * 1.5, x: -0.22, rough: 0.65, metal: 0.1 },
    { color: secondary, w: 2.85, h: 1.75, y: 0.04, z: -gap * 0.5, x: -0.06, rough: 0.35, metal: 0.22 },
    { color: primary, w: 2.65, h: 1.6, y: 0.12, z: gap * 0.5, x: 0.1, rough: 0.25, metal: 0.25 },
    { color: accent, w: 1.15, h: 0.48, y: 0.58, z: gap * 1.55, x: 0.62, rough: 0.2, metal: 0.3 },
  ];

  return (
    <group ref={groupRef} rotation={[-0.22, -0.45, 0.06]}>
      {cards.map((card, i) => (
        <RoundedBox
          key={i}
          args={[card.w, card.h, 0.075]}
          radius={Math.min(corner, card.h * 0.45)}
          smoothness={4}
          position={[card.x, card.y, card.z]}
        >
          <meshStandardMaterial
            color={card.color}
            roughness={card.rough}
            metalness={card.metal}
          />
        </RoundedBox>
      ))}
    </group>
  );
}

function DeckCssFallback({
  primary,
  secondary,
  accent,
  neutral,
  radius,
  shadow,
}: Deck3DPreviewProps) {
  const radPx = getRadiusSpec(radius).cssValue;
  const offset = shadow === 'flat' ? 6 : shadow === 'soft' ? 14 : 24;

  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <div className="relative h-44 w-64">
        <div
          className="absolute inset-0 border border-white/15 transition-all duration-300"
          style={{
            backgroundColor: neutral,
            borderRadius: radPx,
            transform: `translate(-${offset}px, ${offset * 0.55}px) rotate(-6deg)`,
          }}
        />
        <div
          className="absolute inset-0 border border-white/15 transition-all duration-300"
          style={{
            backgroundColor: secondary,
            borderRadius: radPx,
            transform: `translate(-${offset * 0.4}px, ${offset * 0.15}px) rotate(-2deg)`,
          }}
        />
        <div
          className="absolute inset-0 border border-white/25 transition-all duration-300 shadow-2xl"
          style={{
            backgroundColor: primary,
            borderRadius: radPx,
            transform: `translate(${offset * 0.3}px, -${offset * 0.25}px) rotate(2deg)`,
          }}
        />
        <div
          className="absolute right-4 top-2 h-8 w-20 border border-white/30 transition-all duration-300 shadow-lg"
          style={{
            backgroundColor: accent,
            borderRadius: radPx,
            transform: `translate(${offset * 0.45}px, -${offset * 0.35}px) rotate(4deg)`,
          }}
        />
      </div>
    </div>
  );
}

function Deck3DPreviewInner(props: Deck3DPreviewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [useFallback, setUseFallback] = useState(false);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let hasWebGL = true;
    try {
      const c = document.createElement('canvas');
      hasWebGL = Boolean(c.getContext('webgl2') || c.getContext('webgl'));
    } catch {
      hasWebGL = false;
    }
    if (reduced || !hasWebGL) {
      setUseFallback(true);
    }

    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting && !document.hidden),
      { threshold: 0.05 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  if (useFallback) {
    return (
      <div ref={containerRef} className="w-full h-full">
        <DeckCssFallback {...props} />
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative w-full h-full cursor-grab active:cursor-grabbing">
      <Canvas
        dpr={[1, 1.5]}
        frameloop={inView ? 'always' : 'demand'}
        camera={{ position: [0.4, 0.35, 5.2], fov: 38 }}
        gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}
        className="w-full h-full"
      >
        <ambientLight intensity={0.85} />
        <directionalLight position={[4, 5, 5]} intensity={1.3} color="#ffffff" />
        <pointLight position={[-4, -2, 3]} intensity={0.7} color={props.secondary} />
        <pointLight position={[3, 2, 2]} intensity={0.7} color={props.primary} />
        <StackedTokenDeck {...props} />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          enableDamping
          dampingFactor={0.08}
          autoRotate
          autoRotateSpeed={0.9}
        />
      </Canvas>
    </div>
  );
}

export const Deck3DPreview = dynamic(
  () => Promise.resolve(Deck3DPreviewInner),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center text-xs font-mono text-[#71717A]">
        Initializing 3D deck preview...
      </div>
    ),
  },
);
