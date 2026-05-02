import React from 'react';
import { Text } from '@react-three/drei';
import { useTwinStore } from '../../store/useTwinStore';
import { EngineeringLabel } from './EngineeringLabels';
import { FlowParticles, PipeSegment } from './FlowParticles';
import { CduHeatExchanger, PumpSkid } from './MechanicalSkid';
import { ServerRack } from './ServerRack';

const LayerCaption: React.FC<{
  position: [number, number, number];
  label: string;
}> = ({ position, label }) => (
  <Text
    position={position}
    fontSize={0.18}
    color="#cbd5e1"
    anchorX="center"
    anchorY="middle"
    outlineColor="#0f172a"
    outlineWidth={0.01}
  >
    {label}
  </Text>
);

const ServerTrayStack: React.FC<{ thermalViolation: boolean }> = ({ thermalViolation }) => (
  <group>
    {Array.from({ length: 6 }, (_, index) => (
      <mesh key={index} position={[0, 0.28 + index * 0.18, 0]} castShadow>
        <boxGeometry args={[1.1, 0.07, 0.62]} />
        <meshStandardMaterial color="#374151" metalness={0.72} roughness={0.34} />
      </mesh>
    ))}
    <mesh position={[0, 1.47, 0]}>
      <boxGeometry args={[0.7, 0.08, 0.36]} />
      <meshStandardMaterial
        color={thermalViolation ? '#ef4444' : '#0f766e'}
        emissive={thermalViolation ? '#ef4444' : '#0f766e'}
        emissiveIntensity={thermalViolation ? 0.55 : 0.16}
        metalness={0.74}
        roughness={0.28}
      />
    </mesh>
  </group>
);

const RackManifold: React.FC<{ pressureViolation: boolean }> = ({ pressureViolation }) => (
  <group>
    <mesh position={[0, 0.85, 0]} castShadow>
      <boxGeometry args={[0.12, 1.7, 0.12]} />
      <meshStandardMaterial color={pressureViolation ? '#ef4444' : '#475569'} metalness={0.86} roughness={0.22} />
    </mesh>
    {[-0.5, -0.15, 0.2, 0.55].map((y) => (
      <mesh key={y} position={[0.32, 0.85 + y, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.04, 0.04, 0.55, 16]} />
        <meshStandardMaterial color="#64748b" metalness={0.86} roughness={0.22} />
      </mesh>
    ))}
  </group>
);

export const EngineeringExplodedView: React.FC = () => {
  const { architectureId, timeIndex, frames } = useTwinStore();
  const frame = frames[timeIndex];
  const thermalViolation = frame?.thermalViolationActive ?? false;
  const pressureViolation = frame?.pressureViolationActive ?? false;
  const isFailure = frame?.isFailureRegime ?? false;
  const pathColor = pressureViolation || isFailure ? '#ef4444' : architectureId.startsWith('sco2_') ? '#b45309' : '#2563eb';
  const pathPoints: [number, number, number][] = [
    [-5.1, 1.2, 0],
    [-3.55, 1.2, 0],
    [-2.35, 1.2, 0],
    [-0.7, 1.2, 0],
    [1.35, 1.2, 0],
    [3.55, 1.2, 0],
    [5.15, 1.2, 0],
  ];

  return (
    <group position={[0, 0, 0]}>
      <mesh position={[0, -0.03, 0]} receiveShadow>
        <boxGeometry args={[13.8, 0.06, 5.2]} />
        <meshStandardMaterial color="#1a2027" metalness={0.35} roughness={0.72} />
      </mesh>

      <group position={[-5.35, 0.08, 0]} scale={[0.88, 0.88, 0.88]}>
        <ServerRack position={[0, 1.09, 0]} rotation={[0, Math.PI / 2, 0]} heatIntensity={thermalViolation ? 1 : 0.28} isHero showCutaway />
      </group>
      <group position={[-3.65, 0.18, 0]}>
        <ServerTrayStack thermalViolation={thermalViolation} />
      </group>
      <group position={[-2.32, 0.18, 0]}>
        <RackManifold pressureViolation={pressureViolation || isFailure} />
      </group>
      <group position={[-0.7, 0.0, 0]} scale={[0.72, 0.72, 0.72]}>
        <PumpSkid position={[0, 0, 0]} critical={pressureViolation || isFailure} />
      </group>
      <group position={[1.45, 0.0, 0]} scale={[0.72, 0.72, 0.72]}>
        <CduHeatExchanger position={[0, 0, 0]} warning={thermalViolation} />
      </group>
      <group position={[3.55, 0.1, 0]}>
        <mesh position={[0, 0.65, 0]} castShadow>
          <boxGeometry args={[1.22, 1.15, 0.72]} />
          <meshStandardMaterial
            color="#2d2b24"
            metalness={0.8}
            roughness={0.28}
            emissive={isFailure ? '#7f1d1d' : '#2d2418'}
            emissiveIntensity={isFailure ? 0.35 : 0.07}
          />
        </mesh>
        <mesh position={[0, 1.38, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.22, 0.22, 0.58, 24]} />
          <meshStandardMaterial color={isFailure ? '#ef4444' : '#64748b'} metalness={0.9} roughness={0.2} />
        </mesh>
      </group>
      <group position={[5.25, 0.05, 0]}>
        <mesh position={[0, 0.72, 0]} castShadow>
          <boxGeometry args={[1.45, 1.28, 0.82]} />
          <meshStandardMaterial color={thermalViolation || isFailure ? '#5f2424' : '#2f3942'} metalness={0.72} roughness={0.36} />
        </mesh>
        {[-0.36, 0.36].map((x) => (
          <mesh key={x} position={[x, 0.82, -0.43]}>
            <torusGeometry args={[0.22, 0.028, 8, 20]} />
            <meshStandardMaterial color="#64748b" metalness={0.82} roughness={0.28} />
          </mesh>
        ))}
      </group>

      {pathPoints.slice(0, -1).map((point, index) => (
        <PipeSegment key={index} start={point} end={pathPoints[index + 1]} color={pathColor} radius={0.036} active />
      ))}
      <FlowParticles points={pathPoints} color={pathColor} count={8} speed={0.16} active />

      <LayerCaption position={[-5.35, 2.65, 0]} label="Rack" />
      <LayerCaption position={[-3.65, 2.0, 0]} label="Server tray and cold plate" />
      <LayerCaption position={[-2.32, 2.0, 0]} label="Rack manifold" />
      <LayerCaption position={[-0.7, 1.7, 0]} label="Pump" />
      <LayerCaption position={[1.45, 2.0, 0]} label="CDU / HX" />
      <LayerCaption position={[3.55, 1.95, 0]} label="sCO2 compact loop" />
      <LayerCaption position={[5.25, 1.95, 0]} label="Rejection pathway" />

      <EngineeringLabel
        position={[-5.45, 3.15, -0.9]}
        title="Rack"
        lines={['Role: IT heat source', `Q = ${frame?.itLoadMw.toFixed(2) ?? '1.00'} MW IT load`, 'Assumption: aggregate rack proxy']}
        tone={thermalViolation ? 'critical' : 'normal'}
      />
      <EngineeringLabel
        position={[-2.3, 2.65, -0.95]}
        title="Manifold"
        lines={['Variables: flow, delta P', pressureViolation ? 'Warning: pressure limit exceeded' : 'Pressure proxy within limit']}
        tone={pressureViolation || isFailure ? 'critical' : 'normal'}
      />
      <EngineeringLabel
        position={[1.35, 2.7, -0.95]}
        title="CDU / HX"
        lines={['Equation: Q = m cp delta T', 'Role: rack loop heat transfer', thermalViolation ? 'Thermal warning active' : 'Approach temperature nominal']}
        tone={thermalViolation ? 'warning' : 'normal'}
      />
      <EngineeringLabel
        position={[4.7, 2.7, -0.95]}
        title="Evidence limit"
        lines={['Derived playback from Step 17.6 aggregate benchmark rows.', 'Full hourly export pending.']}
        tone="warning"
      />
    </group>
  );
};
