import React from 'react';
import { Text } from '@react-three/drei';
import { useTwinStore } from '../../store/useTwinStore';
import { ComponentHitTargets } from './ComponentHitTargets';
import { EngineeringLabel } from './EngineeringLabels';
import { HeroRackCutaway } from './HeroRackCutaway';
import { MechanicalZone } from './MechanicalZone';
import { ServerRack } from './ServerRack';

const FloorTiles: React.FC = () => (
  <group>
    {Array.from({ length: 10 }, (_, xIndex) =>
      Array.from({ length: 8 }, (_, zIndex) => (
        <mesh
          key={`${xIndex}-${zIndex}`}
          position={[-6.75 + xIndex * 1.5, 0, -5.25 + zIndex * 1.5]}
          receiveShadow
        >
          <boxGeometry args={[1.46, 0.035, 1.46]} />
          <meshStandardMaterial color={(xIndex + zIndex) % 2 === 0 ? '#c9d0d6' : '#bfc7cf'} metalness={0.36} roughness={0.62} />
        </mesh>
      ))
    )}
  </group>
);

const CableTray: React.FC<{ z: number }> = ({ z }) => (
  <group position={[-1.8, 3.85, z]}>
      <mesh position={[0, 0, -0.22]}>
        <boxGeometry args={[8.6, 0.08, 0.06]} />
      <meshStandardMaterial color="#6b7280" metalness={0.82} roughness={0.24} />
    </mesh>
    <mesh position={[0, 0, 0.22]}>
      <boxGeometry args={[8.6, 0.08, 0.06]} />
      <meshStandardMaterial color="#6b7280" metalness={0.82} roughness={0.24} />
    </mesh>
    {Array.from({ length: 18 }, (_, index) => (
      <mesh key={index} position={[-4.1 + index * 0.48, -0.015, 0]}>
        <boxGeometry args={[0.045, 0.045, 0.48]} />
        <meshStandardMaterial color="#7b8794" metalness={0.75} roughness={0.3} />
      </mesh>
    ))}
    {Array.from({ length: 4 }, (_, index) => (
      <mesh key={`cable-${index}`} position={[-3.3 + index * 1.2, -0.08, 0]}>
        <boxGeometry args={[0.72, 0.035, 0.035]} />
        <meshStandardMaterial color={index % 2 ? '#0f766e' : '#334155'} metalness={0.55} roughness={0.42} />
      </mesh>
    ))}
  </group>
);

const AisleMarker: React.FC<{ position: [number, number, number]; label: string; color: string }> = ({ position, label, color }) => (
  <Text
    position={position}
    rotation={[-Math.PI / 2, 0, 0]}
    fontSize={0.24}
    color={color}
    anchorX="center"
    anchorY="middle"
    outlineColor="#111827"
    outlineWidth={0.01}
  >
    {label}
  </Text>
);

const RackRows: React.FC<{ heatIntensity: number }> = ({ heatIntensity }) => {
  const rackXs = [-5.2, -4.15, -3.1, -2.05, -1.0, 0.05, 1.1];

  return (
    <group>
      {rackXs.map((x) => (
        <ServerRack
          key={`rear-${x}`}
          position={[x, 1.09, -1.34]}
          rotation={[0, Math.PI / 2, 0]}
          heatIntensity={x === -3.1 ? heatIntensity : heatIntensity * 0.5}
          isHero={x === -3.1}
        />
      ))}
      {rackXs.map((x) => (
        <ServerRack
          key={`front-${x}`}
          position={[x, 1.09, 1.34]}
          rotation={[0, -Math.PI / 2, 0]}
          heatIntensity={heatIntensity * 0.45}
        />
      ))}
      <HeroRackCutaway heatIntensity={heatIntensity} pressureViolation={heatIntensity > 0.75} />
    </group>
  );
};

export const DatacenterRoom: React.FC = () => {
  const { architectureId, timeIndex, frames, viewMode, scenario } = useTwinStore();
  const frame = frames[timeIndex];
  const warningFraction = frame ? Math.min(1, frame.warningCount / 150000) : 0;
  const scenarioHeat =
    scenario === 'cooling_off' ? 0.7 :
    scenario === 'load_spike' ? 0.48 :
    scenario === 'heatwave' || scenario === 'rejection_bottleneck' ? 0.36 :
    0;
  const heatIntensity = Math.min(1, warningFraction + scenarioHeat + (frame?.thermalViolationActive ? 0.48 : 0.08));
  const playbackMode = viewMode === 'playback';
  const ambientStressColor = scenario === 'heatwave' ? '#f2c1a4' : scenario === 'humid_stress' ? '#b9d7df' : '#d7dde3';

  return (
    <group>
      {scenario !== 'none' && (
        <mesh position={[1.8, 0.02, 0]} receiveShadow>
          <boxGeometry args={[18.1, 0.025, 13.1]} />
          <meshStandardMaterial color={ambientStressColor} transparent opacity={0.32} metalness={0.02} roughness={0.9} />
        </mesh>
      )}
      <mesh position={[1.8, -0.04, 0]} receiveShadow>
        <boxGeometry args={[18, 0.08, 13]} />
        <meshStandardMaterial color="#aab4bf" metalness={0.28} roughness={0.76} />
      </mesh>
      <FloorTiles />

      <mesh position={[1.8, 2.25, -6.52]}>
        <boxGeometry args={[18, 4.5, 0.12]} />
        <meshStandardMaterial color="#d0d6dc" metalness={0.08} roughness={0.82} />
      </mesh>
      <mesh position={[-7.25, 2.25, 0]}>
        <boxGeometry args={[0.12, 4.5, 13]} />
        <meshStandardMaterial color="#c8d0d8" metalness={0.08} roughness={0.82} />
      </mesh>
      <mesh position={[10.8, 2.25, -4.6]}>
        <boxGeometry args={[0.12, 4.5, 3.8]} />
        <meshStandardMaterial color="#c8d0d8" metalness={0.08} roughness={0.82} />
      </mesh>
      <mesh position={[1.8, 4.42, 0]}>
        <boxGeometry args={[18, 0.1, 13]} />
        <meshStandardMaterial color="#e2e7ec" metalness={0.12} roughness={0.7} />
      </mesh>

      {[-3.0, 0.0, 3.0].map((x) => (
        <React.Fragment key={x}>
          <mesh position={[x, 4.34, -2.6]}>
            <boxGeometry args={[1.4, 0.025, 0.18]} />
            <meshStandardMaterial color="#f8fafc" emissive="#ffffff" emissiveIntensity={0.7} />
          </mesh>
          <mesh position={[x, 4.34, 2.6]}>
            <boxGeometry args={[1.4, 0.025, 0.18]} />
            <meshStandardMaterial color="#f8fafc" emissive="#ffffff" emissiveIntensity={0.7} />
          </mesh>
        </React.Fragment>
      ))}

      <CableTray z={-2.9} />
      <CableTray z={2.9} />
      <AisleMarker position={[-2.1, 0.035, 0]} label="COLD AISLE" color="#60a5fa" />
      <AisleMarker position={[-2.1, 0.035, -2.86]} label="HOT AISLE" color="#f59e0b" />
      <AisleMarker position={[-2.1, 0.035, 2.86]} label="HOT AISLE" color="#f59e0b" />

      <RackRows heatIntensity={heatIntensity} />

      <MechanicalZone
        architectureId={architectureId}
        thermalViolation={frame?.thermalViolationActive ?? false}
        pressureViolation={frame?.pressureViolationActive ?? false}
        failureRegime={frame?.isFailureRegime ?? false}
        scenario={scenario}
        playbackMode={playbackMode}
        showLabels
      />
      <ComponentHitTargets />

      <EngineeringLabel
        position={[-4.75, 2.55, -0.35]}
        title="Rack rows"
        lines={['Raised-floor datacenter topology', 'Rear manifolds tied to supply and return headers']}
      />
      <EngineeringLabel
        position={[-0.65, 2.35, -2.35]}
        title="Header pair"
        lines={['Supply: rack to pump/CDU', 'Return: heat rejection back to rack loop']}
        tone={frame?.pressureViolationActive ? 'critical' : 'normal'}
      />

      {playbackMode && (
        <EngineeringLabel
          position={[1.4, 3.0, 1.2]}
          title="Playback source"
          lines={['Derived playback from Step 17.6 aggregate benchmark rows.', 'Full hourly export pending.']}
          tone="warning"
        />
      )}
    </group>
  );
};
