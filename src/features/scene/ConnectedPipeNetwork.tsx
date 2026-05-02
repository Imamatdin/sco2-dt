import React from 'react';
import type { ArchitectureId, FailureScenario } from '../../data/schema';
import { FlowParticles, PipeSegment, type Point3 } from './FlowParticles';

const Flange: React.FC<{ position: Point3; color?: string }> = ({ position, color = '#94a3b8' }) => (
  <mesh position={position} rotation={[Math.PI / 2, 0, 0]}>
    <cylinderGeometry args={[0.13, 0.13, 0.045, 20]} />
    <meshStandardMaterial color={color} metalness={0.9} roughness={0.18} />
  </mesh>
);

const PipeSupport: React.FC<{ position: Point3; height?: number }> = ({ position, height = 0.95 }) => (
  <group position={position}>
    <mesh position={[0, height / 2, 0]}>
      <boxGeometry args={[0.05, height, 0.05]} />
      <meshStandardMaterial color="#4b5563" metalness={0.7} roughness={0.34} />
    </mesh>
    <mesh position={[0, height, 0]}>
      <boxGeometry args={[0.42, 0.04, 0.08]} />
      <meshStandardMaterial color="#4b5563" metalness={0.7} roughness={0.34} />
    </mesh>
  </group>
);

const Valve: React.FC<{ position: Point3; color?: string }> = ({ position, color = '#64748b' }) => (
  <group position={position}>
    <mesh rotation={[0, 0, Math.PI / 2]}>
      <cylinderGeometry args={[0.1, 0.1, 0.18, 16]} />
      <meshStandardMaterial color={color} metalness={0.86} roughness={0.2} />
    </mesh>
    <mesh position={[0, 0.16, 0]}>
      <boxGeometry args={[0.04, 0.22, 0.04]} />
      <meshStandardMaterial color="#94a3b8" metalness={0.8} roughness={0.28} />
    </mesh>
    <mesh position={[0, 0.28, 0]} rotation={[Math.PI / 2, 0, 0]}>
      <torusGeometry args={[0.12, 0.012, 8, 18]} />
      <meshStandardMaterial color="#94a3b8" metalness={0.8} roughness={0.28} />
    </mesh>
  </group>
);

export const ConnectedPipeNetwork: React.FC<{
  architectureId: ArchitectureId;
  thermalViolation: boolean;
  pressureViolation: boolean;
  scenario: FailureScenario;
  playbackMode?: boolean;
}> = ({ architectureId, thermalViolation, pressureViolation, scenario, playbackMode = false }) => {
  const isSco2 = architectureId.startsWith('sco2_');
  const supplyColor = pressureViolation ? '#ef4444' : isSco2 ? '#b45309' : '#2563eb';
  const returnColor = thermalViolation ? '#dc2626' : '#0f766e';
  const rejectionColor = thermalViolation ? '#ef4444' : '#64748b';
  const flowStopped = scenario === 'cooling_off';
  const active = !flowStopped && (playbackMode || pressureViolation || thermalViolation || scenario !== 'none');
  const speedMultiplier =
    scenario === 'pump_degradation' ? 0.34 :
    scenario === 'cooling_off' ? 0 :
    scenario === 'load_spike' ? 1.45 :
    isSco2 ? 0.68 :
    1;

  const supplyPath: Point3[] = [
    [-5.2, 1.55, -2.16],
    [2.8, 1.55, -2.16],
    [4.05, 1.12, -1.2],
    [5.55, 1.12, -1.2],
    [6.05, 1.55, -1.2],
  ];
  const rejectionPath: Point3[] = [
    [7.68, 1.55, -1.2],
    [8.45, 1.55, -0.2],
    [9.78, 1.55, 0.65],
  ];
  const returnPath: Point3[] = [
    [9.78, 0.55, 2.14],
    [7.7, 0.55, 2.14],
    [6.05, 0.55, -0.86],
    [3.0, 0.62, 2.18],
    [-5.2, 0.62, 2.18],
  ];

  return (
    <group>
      <PipeSegment start={[-5.2, 1.55, -2.16]} end={[2.8, 1.55, -2.16]} color={supplyColor} radius={0.064} active />
      <PipeSegment start={[2.8, 1.55, -2.16]} end={[4.05, 1.12, -1.2]} color={supplyColor} radius={0.064} active />
      <PipeSegment start={[4.05, 1.12, -1.2]} end={[5.55, 1.12, -1.2]} color={supplyColor} radius={0.064} active />
      <PipeSegment start={[5.55, 1.12, -1.2]} end={[6.05, 1.55, -1.2]} color={supplyColor} radius={0.064} active />

      <PipeSegment start={[7.68, 1.55, -1.2]} end={[8.45, 1.55, -0.2]} color={rejectionColor} radius={0.058} active />
      <PipeSegment start={[8.45, 1.55, -0.2]} end={[9.78, 1.55, 0.65]} color={rejectionColor} radius={0.058} active />

      <PipeSegment start={[9.78, 0.55, 2.14]} end={[7.7, 0.55, 2.14]} color={returnColor} radius={0.052} active />
      <PipeSegment start={[7.7, 0.55, 2.14]} end={[6.05, 0.55, -0.86]} color={returnColor} radius={0.052} active />
      <PipeSegment start={[6.05, 0.55, -0.86]} end={[3.0, 0.62, 2.18]} color={returnColor} radius={0.052} active />
      <PipeSegment start={[3.0, 0.62, 2.18]} end={[-5.2, 0.62, 2.18]} color={returnColor} radius={0.052} active />

      {[-4.4, -2.2, 0, 2.2].map((x) => (
        <React.Fragment key={x}>
          <PipeSegment start={[x, 1.35, -1.98]} end={[x, 1.35, -1.56]} color={supplyColor} radius={0.028} active />
          <PipeSegment start={[x, 0.72, 1.98]} end={[x, 0.72, 1.56]} color={returnColor} radius={0.028} active />
        </React.Fragment>
      ))}

      {[-4.4, -1.4, 1.6, 4.8, 7.2, 9.2].map((x) => (
        <PipeSupport key={`s-${x}`} position={[x, 0, -2.16]} height={1.47} />
      ))}
      {[-4.4, -1.4, 1.6, 4.8, 7.2, 9.2].map((x) => (
        <PipeSupport key={`r-${x}`} position={[x, 0, 2.18]} height={0.54} />
      ))}

      {[[-4.0, 1.55, -2.16], [3.8, 1.2, -1.38], [8.6, 1.55, -0.1], [7.5, 0.55, 2.14]].map((point) => (
        <Flange key={point.join(',')} position={point as Point3} />
      ))}
      <Valve position={[4.3, 1.12, -1.2]} color={pressureViolation ? '#ef4444' : '#64748b'} />
      <Valve position={[7.9, 1.55, -0.94]} color={thermalViolation ? '#ef4444' : '#64748b'} />

      <FlowParticles points={supplyPath} color={supplyColor} active={active} count={isSco2 ? 9 : 7} speed={(isSco2 ? 0.12 : 0.2) * speedMultiplier} />
      <FlowParticles points={rejectionPath} color={rejectionColor} active={active} count={5} speed={0.16 * speedMultiplier} />
      <FlowParticles points={returnPath} color={returnColor} active={active} count={7} speed={0.18 * speedMultiplier} />
    </group>
  );
};
