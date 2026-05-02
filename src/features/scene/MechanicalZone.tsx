import React from 'react';
import type { ArchitectureId, FailureScenario } from '../../data/schema';
import { ConnectedPipeNetwork } from './ConnectedPipeNetwork';
import { EngineeringLabel } from './EngineeringLabels';
import { HeatRejectionEquipment } from './HeatRejectionEquipment';
import { MechanicalSkid } from './MechanicalSkid';

const Sco2CompactLoop: React.FC<{ critical: boolean }> = ({ critical }) => (
  <group position={[7.2, 0, 0.95]}>
    <mesh position={[0, 0.58, 0]} castShadow>
      <boxGeometry args={[1.24, 1.08, 0.82]} />
      <meshStandardMaterial
        color="#2b2720"
        metalness={0.82}
        roughness={0.26}
        emissive={critical ? '#7f1d1d' : '#3b2f18'}
        emissiveIntensity={critical ? 0.38 : 0.08}
      />
    </mesh>
    <mesh position={[-0.38, 1.22, 0]} rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[0.18, 0.18, 0.68, 22]} />
      <meshStandardMaterial color={critical ? '#ef4444' : '#b45309'} metalness={0.9} roughness={0.2} />
    </mesh>
    <mesh position={[0.32, 1.22, 0]} rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[0.16, 0.16, 0.68, 22]} />
      <meshStandardMaterial color="#64748b" metalness={0.9} roughness={0.2} />
    </mesh>
    <mesh position={[0.54, 0.96, 0.43]}>
      <boxGeometry args={[0.34, 0.14, 0.035]} />
      <meshStandardMaterial color={critical ? '#ef4444' : '#f59e0b'} emissive={critical ? '#ef4444' : '#f59e0b'} emissiveIntensity={1.0} />
    </mesh>
  </group>
);

export const MechanicalZone: React.FC<{
  architectureId: ArchitectureId;
  thermalViolation: boolean;
  pressureViolation: boolean;
  failureRegime: boolean;
  scenario: FailureScenario;
  playbackMode?: boolean;
  showLabels?: boolean;
}> = ({ architectureId, thermalViolation, pressureViolation, failureRegime, scenario, playbackMode = false, showLabels = true }) => {
  const isSco2 = architectureId.startsWith('sco2_');
  const pumpCritical = pressureViolation || failureRegime || scenario === 'pump_degradation' || scenario === 'cooling_off';
  const rejectionCritical = thermalViolation || failureRegime || scenario === 'rejection_bottleneck' || scenario === 'heatwave';

  return (
    <group>
      <mesh position={[7.2, 0.025, 0.2]} receiveShadow>
        <boxGeometry args={[7.2, 0.05, 6.2]} />
        <meshStandardMaterial color="#b6c0ca" metalness={0.22} roughness={0.66} />
      </mesh>
      <MechanicalSkid pressureViolation={pumpCritical} thermalViolation={thermalViolation} />
      {isSco2 && <Sco2CompactLoop critical={pressureViolation || failureRegime} />}
      <HeatRejectionEquipment architectureId={architectureId} thermalViolation={rejectionCritical} scenario={scenario} />
      <ConnectedPipeNetwork
        architectureId={architectureId}
        thermalViolation={rejectionCritical}
        pressureViolation={pumpCritical}
        scenario={scenario}
        playbackMode={playbackMode}
      />

      {showLabels && (
        <>
          <EngineeringLabel
            position={[4.7, 1.55, -0.15]}
            title="Pump skid"
            lines={['Maintains loop flow', pumpCritical ? 'Pressure or flow warning active' : 'Flow proxy nominal']}
            tone={pumpCritical ? 'critical' : 'normal'}
          />
          <EngineeringLabel
            position={[6.85, 2.45, -0.25]}
            title="CDU / HX"
            lines={['Rack loop to facility loop', thermalViolation ? 'Thermal approach violation' : 'Heat transfer within proxy limits']}
            tone={thermalViolation ? 'warning' : 'normal'}
          />
          <EngineeringLabel
            position={[9.65, 2.55, 2.65]}
            title="Heat rejection"
            lines={['Architecture-specific sink', rejectionCritical ? 'Capacity headroom constrained' : 'Connected supply and return']}
            tone={rejectionCritical ? 'critical' : 'normal'}
          />
          {isSco2 && (
            <EngineeringLabel
              position={[7.1, 1.95, 1.8]}
              title="sCO2 compact loop"
              lines={['Compressor stability diagnostic', failureRegime ? 'Failure regime: PUE display capped' : 'Fixture loop active']}
              tone={failureRegime ? 'critical' : 'warning'}
            />
          )}
        </>
      )}
    </group>
  );
};
