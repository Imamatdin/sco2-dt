import React from 'react';
import { ServerRack } from './ServerRack';
import { PipeSegment } from './FlowParticles';

export const HeroRackCutaway: React.FC<{
  heatIntensity: number;
  pressureViolation: boolean;
}> = ({ heatIntensity, pressureViolation }) => {
  const pipeColor = pressureViolation ? '#ef4444' : '#2563eb';

  return (
    <group>
      <ServerRack
        position={[-1.05, 1.09, -1.25]}
        rotation={[0, Math.PI / 2, 0]}
        heatIntensity={heatIntensity}
        isHero
        showCutaway
      />
      <PipeSegment start={[-0.48, 1.72, -1.58]} end={[0.2, 1.72, -1.58]} color={pipeColor} radius={0.035} />
      <PipeSegment start={[-0.48, 1.48, -0.92]} end={[0.2, 1.48, -0.92]} color="#0f766e" radius={0.035} />
      <mesh position={[-0.42, 1.6, -1.25]} castShadow>
        <boxGeometry args={[0.08, 1.55, 0.12]} />
        <meshStandardMaterial color="#475569" metalness={0.86} roughness={0.25} />
      </mesh>
    </group>
  );
};
