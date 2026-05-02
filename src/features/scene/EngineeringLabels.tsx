import React from 'react';
import { Html } from '@react-three/drei';
import type { Point3 } from './FlowParticles';

export const EngineeringLabel: React.FC<{
  position: Point3;
  title: string;
  lines?: string[];
  tone?: 'normal' | 'warning' | 'critical';
}> = ({ position, title, lines = [], tone = 'normal' }) => {
  const color =
    tone === 'critical' ? '#f87171' :
    tone === 'warning' ? '#fbbf24' :
    '#cbd5e1';

  return (
    <Html position={position} distanceFactor={11} transform occlude={false}>
      <div
        style={{
          minWidth: 136,
          maxWidth: 190,
          padding: '7px 9px',
          border: `1px solid ${color}66`,
          borderRadius: 4,
          background: 'rgba(12, 16, 22, 0.88)',
          color: '#d8dee9',
          fontSize: 10,
          lineHeight: 1.35,
          boxShadow: '0 8px 24px rgba(0,0,0,0.35)',
          pointerEvents: 'none',
        }}
      >
        <div style={{ color, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
          {title}
        </div>
        {lines.map((line) => (
          <div key={line} style={{ color: '#94a3b8', marginTop: 2 }}>
            {line}
          </div>
        ))}
      </div>
    </Html>
  );
};
