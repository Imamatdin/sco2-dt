import React from 'react';
import { Clone, useGLTF } from '@react-three/drei';
import { useModelAvailable, MODEL_ASSETS } from './assets';
import type { Point3 } from './FlowParticles';

const RackModel: React.FC = () => {
  const gltf = useGLTF(MODEL_ASSETS.serverRack.url);
  return <Clone object={gltf.scene} scale={[1, 1, 1]} />;
};

const VentSlots: React.FC<{ z: number; x?: number }> = ({ z, x = -0.311 }) => (
  <>
    {Array.from({ length: 14 }, (_, index) => (
      <mesh key={index} position={[x, -0.82 + index * 0.125, z]}>
        <boxGeometry args={[0.012, 0.045, 0.36]} />
        <meshStandardMaterial color="#1f2937" metalness={0.55} roughness={0.55} />
      </mesh>
    ))}
  </>
);

const RackFallback: React.FC<{
  heatIntensity: number;
  isHero?: boolean;
  showCutaway?: boolean;
}> = ({ heatIntensity, isHero = false, showCutaway = false }) => {
  const warning = heatIntensity > 0.55;
  const heatColor = warning ? '#dc2626' : '#b45309';

  return (
    <group>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[0.62, 2.18, 1.08]} />
        <meshStandardMaterial color="#252a31" metalness={0.72} roughness={0.34} />
      </mesh>

      <mesh position={[-0.323, 0, 0]} castShadow>
        <boxGeometry args={[0.026, 2.08, 0.98]} />
        <meshStandardMaterial color="#111827" metalness={0.65} roughness={0.38} />
      </mesh>
      <mesh position={[-0.34, 0, 0.26]}>
        <boxGeometry args={[0.018, 1.55, 0.035]} />
        <meshStandardMaterial color="#475569" metalness={0.9} roughness={0.22} />
      </mesh>

      <VentSlots z={-0.23} />
      <VentSlots z={0.23} />

      {Array.from({ length: 9 }, (_, index) => (
        <mesh key={index} position={[-0.338, -0.82 + index * 0.2, 0.02]}>
          <boxGeometry args={[0.014, 0.022, 0.78]} />
          <meshStandardMaterial color="#38404a" metalness={0.7} roughness={0.4} />
        </mesh>
      ))}

      <mesh position={[-0.345, 0.86, 0.41]}>
        <sphereGeometry args={[0.026, 12, 12]} />
        <meshStandardMaterial
          color={warning ? '#ef4444' : '#22c55e'}
          emissive={warning ? '#ef4444' : '#22c55e'}
          emissiveIntensity={1.4}
        />
      </mesh>

      <mesh position={[0.34, 0, 0.47]}>
        <boxGeometry args={[0.08, 1.82, 0.065]} />
        <meshStandardMaterial color="#475569" metalness={0.88} roughness={0.2} />
      </mesh>

      {showCutaway && (
        <group position={[0.02, 0, 0.61]}>
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[0.5, 1.82, 0.025]} />
            <meshStandardMaterial color="#111827" transparent opacity={0.26} />
          </mesh>
          {Array.from({ length: 7 }, (_, index) => (
            <mesh key={index} position={[0, -0.72 + index * 0.24, 0.03]}>
              <boxGeometry args={[0.46, 0.055, 0.46]} />
              <meshStandardMaterial color="#303946" metalness={0.7} roughness={0.32} />
            </mesh>
          ))}
          <mesh position={[0, 0.92, 0.07]}>
            <boxGeometry args={[0.42, 0.08, 0.18]} />
            <meshStandardMaterial
              color={heatColor}
              emissive={heatColor}
              emissiveIntensity={warning ? 0.55 : 0.18}
              metalness={0.72}
              roughness={0.28}
            />
          </mesh>
        </group>
      )}

      {isHero && (
        <mesh position={[0, 0.04, 0.57]}>
          <boxGeometry args={[0.56, 1.9, 0.018]} />
          <meshStandardMaterial
            color={heatColor}
            emissive={heatColor}
            emissiveIntensity={heatIntensity * 0.45}
            transparent
            opacity={0.22 + heatIntensity * 0.22}
          />
        </mesh>
      )}
    </group>
  );
};

export const AssetBackedRack: React.FC<{
  position: Point3;
  rotation?: Point3;
  heatIntensity?: number;
  isHero?: boolean;
  showCutaway?: boolean;
}> = ({ position, rotation = [0, 0, 0], heatIntensity = 0, isHero = false, showCutaway = false }) => {
  const hasModel = useModelAvailable('serverRack');

  return (
    <group position={position} rotation={rotation}>
      {hasModel ? (
        <RackModel />
      ) : (
        <RackFallback heatIntensity={heatIntensity} isHero={isHero} showCutaway={showCutaway} />
      )}
    </group>
  );
};
