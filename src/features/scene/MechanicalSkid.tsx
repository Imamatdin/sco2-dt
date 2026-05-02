import React from 'react';
import { Clone, useGLTF } from '@react-three/drei';
import { MODEL_ASSETS, useModelAvailable } from './assets';
import { PipeSegment } from './FlowParticles';

const PumpModel: React.FC = () => {
  const gltf = useGLTF(MODEL_ASSETS.pumpSkid.url);
  return <Clone object={gltf.scene} />;
};

const CduModel: React.FC = () => {
  const gltf = useGLTF(MODEL_ASSETS.cduHeatExchanger.url);
  return <Clone object={gltf.scene} />;
};

export const PumpSkid: React.FC<{
  position: [number, number, number];
  critical?: boolean;
}> = ({ position, critical = false }) => {
  const hasModel = useModelAvailable('pumpSkid');
  const statusColor = critical ? '#ef4444' : '#2563eb';

  return (
    <group position={position}>
      {hasModel ? (
        <PumpModel />
      ) : (
        <group>
          <mesh position={[0, 0.09, 0]} receiveShadow castShadow>
            <boxGeometry args={[1.75, 0.18, 1.05]} />
            <meshStandardMaterial color="#374151" metalness={0.82} roughness={0.28} />
          </mesh>
          {[-0.42, 0.42].map((x) => (
            <group key={x} position={[x, 0.53, 0]}>
              <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
                <cylinderGeometry args={[0.28, 0.28, 0.52, 24]} />
                <meshStandardMaterial color="#26313d" metalness={0.88} roughness={0.22} />
              </mesh>
              <mesh position={[0.38, 0, 0]} castShadow>
                <boxGeometry args={[0.5, 0.34, 0.42]} />
                <meshStandardMaterial color="#1f2937" metalness={0.78} roughness={0.32} />
              </mesh>
              <mesh position={[-0.34, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.19, 0.19, 0.1, 18]} />
                <meshStandardMaterial color="#64748b" metalness={0.9} roughness={0.18} />
              </mesh>
            </group>
          ))}
          <mesh position={[0, 0.94, -0.5]}>
            <boxGeometry args={[1.45, 0.12, 0.08]} />
            <meshStandardMaterial color="#64748b" metalness={0.85} roughness={0.25} />
          </mesh>
          <mesh position={[0.82, 0.84, 0.43]}>
            <sphereGeometry args={[0.045, 14, 14]} />
            <meshStandardMaterial color={statusColor} emissive={statusColor} emissiveIntensity={1.6} />
          </mesh>
        </group>
      )}
    </group>
  );
};

export const CduHeatExchanger: React.FC<{
  position: [number, number, number];
  warning?: boolean;
}> = ({ position, warning = false }) => {
  const hasModel = useModelAvailable('cduHeatExchanger');
  const faceColor = warning ? '#b45309' : '#334155';

  return (
    <group position={position}>
      {hasModel ? (
        <CduModel />
      ) : (
        <group>
          <mesh position={[0, 1.02, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.65, 2.04, 0.96]} />
            <meshStandardMaterial color="#202832" metalness={0.72} roughness={0.36} />
          </mesh>
          {Array.from({ length: 9 }, (_, index) => (
            <mesh key={index} position={[-0.84, 0.24 + index * 0.18, 0]}>
              <boxGeometry args={[0.025, 0.035, 0.82]} />
              <meshStandardMaterial color={faceColor} metalness={0.72} roughness={0.3} />
            </mesh>
          ))}
          <mesh position={[0.86, 1.55, 0.28]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.12, 0.12, 0.22, 20]} />
            <meshStandardMaterial color="#64748b" metalness={0.92} roughness={0.18} />
          </mesh>
          <mesh position={[0.86, 0.58, -0.28]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.12, 0.12, 0.22, 20]} />
            <meshStandardMaterial color="#64748b" metalness={0.92} roughness={0.18} />
          </mesh>
          <mesh position={[0.62, 1.8, 0.49]}>
            <boxGeometry args={[0.42, 0.18, 0.035]} />
            <meshStandardMaterial color={warning ? '#ef4444' : '#22c55e'} emissive={warning ? '#ef4444' : '#22c55e'} emissiveIntensity={0.8} />
          </mesh>
        </group>
      )}
    </group>
  );
};

export const MechanicalSkid: React.FC<{
  pressureViolation: boolean;
  thermalViolation: boolean;
}> = ({ pressureViolation, thermalViolation }) => (
  <group>
    <mesh position={[5.8, 0.04, -1.25]} receiveShadow>
      <boxGeometry args={[4.2, 0.08, 2.7]} />
      <meshStandardMaterial color="#232a31" metalness={0.45} roughness={0.62} />
    </mesh>
    <PumpSkid position={[4.8, 0, -1.2]} critical={pressureViolation} />
    <CduHeatExchanger position={[6.85, 0, -1.2]} warning={thermalViolation} />
    <PipeSegment start={[5.58, 0.95, -1.2]} end={[6.05, 1.55, -1.2]} color={pressureViolation ? '#ef4444' : '#2563eb'} radius={0.07} />
    <PipeSegment start={[6.05, 0.56, -1.2]} end={[5.58, 0.43, -1.2]} color="#0f766e" radius={0.055} />
  </group>
);
