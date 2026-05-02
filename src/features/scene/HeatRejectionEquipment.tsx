import React, { useRef } from 'react';
import { Clone, useGLTF } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { Mesh } from 'three';
import { MODEL_ASSETS, useModelAvailable } from './assets';
import type { ArchitectureId, FailureScenario } from '../../data/schema';

const AssetModel: React.FC<{ url: string; scale?: [number, number, number] }> = ({ url, scale = [1, 1, 1] }) => {
  const gltf = useGLTF(url);
  return <Clone object={gltf.scene} scale={scale} />;
};

const Fan: React.FC<{ position: [number, number, number]; running: boolean }> = ({ position, running }) => {
  const ref = useRef<Mesh>(null);
  useFrame(() => {
    if (ref.current && running) ref.current.rotation.z += 0.08;
  });

  return (
    <group position={position}>
      <mesh ref={ref}>
        <torusGeometry args={[0.24, 0.035, 8, 24]} />
        <meshStandardMaterial color="#1f2937" metalness={0.82} roughness={0.25} />
      </mesh>
      {[0, Math.PI * 0.5, Math.PI, Math.PI * 1.5].map((rotation) => (
        <mesh key={rotation} rotation={[0, 0, rotation]} position={[0.12, 0, 0.01]}>
          <boxGeometry args={[0.24, 0.045, 0.028]} />
          <meshStandardMaterial color="#4b5563" metalness={0.78} roughness={0.3} />
        </mesh>
      ))}
    </group>
  );
};

const AirChillerFallback: React.FC<{ thermalViolation: boolean }> = ({ thermalViolation }) => (
  <group>
    <mesh position={[0, 0.68, 0]} castShadow receiveShadow>
      <boxGeometry args={[2.85, 1.18, 1.1]} />
      <meshStandardMaterial color={thermalViolation ? '#9f3a30' : '#c0c8d0'} metalness={0.58} roughness={0.42} />
    </mesh>
    {[-0.75, 0, 0.75].map((x) => (
      <Fan key={x} position={[x, 1.34, 0]} running={!thermalViolation} />
    ))}
    {[-0.58, 0.0, 0.58].map((x) => (
      <mesh key={x} position={[x, 0.52, -0.58]}>
        <boxGeometry args={[0.12, 0.72, 0.035]} />
        <meshStandardMaterial color="#6b7280" metalness={0.62} roughness={0.4} />
      </mesh>
    ))}
    {[-1.25, -0.75, -0.25].map((x, index) => (
      <mesh key={x} position={[x, 1.55 + index * 0.08, -0.9]} rotation={[0, 0, -0.45]}>
        <coneGeometry args={[0.08, 0.42, 4]} />
        <meshStandardMaterial color="#60a5fa" transparent opacity={0.55} />
      </mesh>
    ))}
  </group>
);

const DryCoolerFallback: React.FC<{ thermalViolation: boolean }> = ({ thermalViolation }) => (
  <group>
    <mesh position={[0, 0.85, 0]} castShadow receiveShadow>
      <boxGeometry args={[2.6, 1.7, 0.72]} />
      <meshStandardMaterial color={thermalViolation ? '#9f3a30' : '#b8c2cc'} metalness={0.7} roughness={0.34} />
    </mesh>
    {[-0.82, 0, 0.82].map((x) => (
      <Fan key={x} position={[x, 1.02, -0.38]} running={!thermalViolation} />
    ))}
    <mesh position={[0, 1.65, 0.42]}>
      <boxGeometry args={[2.75, 0.12, 0.18]} />
      <meshStandardMaterial color={thermalViolation ? '#ef4444' : '#64748b'} metalness={0.8} roughness={0.22} />
    </mesh>
  </group>
);

const CoolingTowerFallback: React.FC<{ thermalViolation: boolean }> = ({ thermalViolation }) => (
  <group>
    <mesh position={[0, 0.18, 0]}>
      <boxGeometry args={[2.1, 0.36, 1.55]} />
      <meshStandardMaterial color="#aab4bf" metalness={0.44} roughness={0.5} />
    </mesh>
    <mesh position={[0, 1.08, 0]} castShadow>
      <boxGeometry args={[1.72, 1.65, 1.22]} />
      <meshStandardMaterial color={thermalViolation ? '#9f3a30' : '#b6c0ca'} metalness={0.56} roughness={0.42} />
    </mesh>
    <mesh position={[0, 2.02, 0]} rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[0.58, 0.68, 0.22, 28]} />
      <meshStandardMaterial color={thermalViolation ? '#7f1d1d' : '#475569'} metalness={0.72} roughness={0.34} />
    </mesh>
    {[-0.55, 0, 0.55].map((x) => (
      <mesh key={x} position={[x, 1.08, -0.63]}>
        <boxGeometry args={[0.05, 1.24, 0.035]} />
        <meshStandardMaterial color="#94a3b8" metalness={0.6} roughness={0.45} />
      </mesh>
    ))}
    <mesh position={[0, 2.35, 0]} rotation={[Math.PI, 0, 0]}>
      <coneGeometry args={[0.55, 0.7, 18, 1, true]} />
      <meshStandardMaterial color={thermalViolation ? '#fca5a5' : '#bfdbfe'} transparent opacity={0.38} />
    </mesh>
  </group>
);

const RadiativeFallback: React.FC = () => (
  <group>
    {[-0.95, 0, 0.95].map((x) => (
      <group key={x} position={[x, 0.95, 0]} rotation={[0.34, 0, 0]}>
        <mesh castShadow>
          <boxGeometry args={[0.82, 0.045, 1.45]} />
          <meshStandardMaterial color="#45515e" metalness={0.7} roughness={0.25} />
        </mesh>
        <mesh position={[0, 0.027, 0]}>
          <boxGeometry args={[0.72, 0.012, 1.3]} />
          <meshStandardMaterial color="#1f3b4d" metalness={0.45} roughness={0.5} />
        </mesh>
      </group>
    ))}
    <mesh position={[0, 0.34, 0.62]}>
      <boxGeometry args={[2.9, 0.08, 0.08]} />
      <meshStandardMaterial color="#64748b" metalness={0.82} roughness={0.25} />
    </mesh>
  </group>
);

const HeatReuseFallback: React.FC = () => (
  <group>
    <mesh position={[0, 0.82, 0]}>
      <boxGeometry args={[2.1, 1.48, 0.9]} />
      <meshStandardMaterial color="#b6c0ca" metalness={0.62} roughness={0.42} />
    </mesh>
    {Array.from({ length: 8 }, (_, index) => (
      <mesh key={index} position={[-0.86 + index * 0.25, 1.42, -0.48]}>
        <boxGeometry args={[0.08, 0.42, 0.06]} />
        <meshStandardMaterial color="#64748b" metalness={0.8} roughness={0.28} />
      </mesh>
    ))}
    <mesh position={[0, 0.42, 0.54]}>
      <boxGeometry args={[1.65, 0.16, 0.12]} />
      <meshStandardMaterial color="#0f766e" metalness={0.82} roughness={0.2} />
    </mesh>
  </group>
);

export const HeatRejectionEquipment: React.FC<{
  architectureId: ArchitectureId;
  thermalViolation: boolean;
  scenario: FailureScenario;
}> = ({ architectureId, thermalViolation, scenario }) => {
  const isCoolingTower = architectureId.includes('cooling_tower') || architectureId.includes('chiller_tower');
  const isRadiative = architectureId.includes('radiative');
  const isHeatReuse = architectureId.includes('heat_reuse');
  const isAir = architectureId === 'air_cooled_chiller';
  const isDryCooler = architectureId.includes('dry_cooler');
  const hasCoolingTower = useModelAvailable('coolingTower');
  const hasDryCooler = useModelAvailable('dryCooler');
  const hasRadiative = useModelAvailable('radiativePanel');
  const warning = thermalViolation || scenario === 'rejection_bottleneck' || scenario === 'heatwave' || scenario === 'humid_stress';

  return (
    <group position={[9.8, 0, 1.55]}>
      <mesh position={[0, 0.035, 0]} receiveShadow>
        <boxGeometry args={[4.0, 0.07, 3.0]} />
        <meshStandardMaterial color="#b2bcc6" metalness={0.28} roughness={0.68} />
      </mesh>

      {isRadiative ? (
        hasRadiative ? <AssetModel url={MODEL_ASSETS.radiativePanel.url} /> : <RadiativeFallback />
      ) : isHeatReuse ? (
        <HeatReuseFallback />
      ) : isCoolingTower ? (
        hasCoolingTower ? <AssetModel url={MODEL_ASSETS.coolingTower.url} /> : <CoolingTowerFallback thermalViolation={warning} />
      ) : isAir ? (
        <AirChillerFallback thermalViolation={warning} />
      ) : isDryCooler ? (
        hasDryCooler ? <AssetModel url={MODEL_ASSETS.dryCooler.url} /> : <DryCoolerFallback thermalViolation={warning} />
      ) : (
        <DryCoolerFallback thermalViolation={warning} />
      )}

      {warning && (
        <group position={[1.65, 1.7, 1.15]}>
          <mesh>
            <boxGeometry args={[0.42, 0.16, 0.06]} />
            <meshStandardMaterial color="#ef4444" emissive="#ef4444" emissiveIntensity={0.7} />
          </mesh>
          <mesh position={[0, -0.18, 0]}>
            <boxGeometry args={[0.24, 0.16, 0.06]} />
            <meshStandardMaterial color="#f59e0b" emissive="#f59e0b" emissiveIntensity={0.55} />
          </mesh>
        </group>
      )}
    </group>
  );
};
