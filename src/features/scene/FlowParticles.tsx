import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Mesh, Quaternion, Vector3 } from 'three';

export type Point3 = [number, number, number];

export const PipeSegment: React.FC<{
  start: Point3;
  end: Point3;
  color?: string;
  radius?: number;
  active?: boolean;
}> = ({ start, end, color = '#64748b', radius = 0.055, active = true }) => {
  const { mid, length, quaternion } = useMemo(() => {
    const s = new Vector3(...start);
    const e = new Vector3(...end);
    const direction = e.clone().sub(s).normalize();
    return {
      mid: s.clone().add(e).multiplyScalar(0.5),
      length: s.distanceTo(e),
      quaternion: new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), direction),
    };
  }, [start, end]);

  return (
    <mesh position={mid} quaternion={quaternion} castShadow>
      <cylinderGeometry args={[radius, radius, length, 18]} />
      <meshStandardMaterial
        color={color}
        metalness={0.85}
        roughness={0.22}
        emissive={color}
        emissiveIntensity={active ? 0.08 : 0.015}
      />
    </mesh>
  );
};

export const FlowParticles: React.FC<{
  points: Point3[];
  color: string;
  count?: number;
  speed?: number;
  active?: boolean;
}> = ({ points, color, count = 8, speed = 0.18, active = true }) => {
  const refs = useRef<Mesh[]>([]);
  const vectors = useMemo(() => points.map((point) => new Vector3(...point)), [points]);
  const segmentLengths = useMemo(() => {
    return vectors.slice(0, -1).map((point, index) => point.distanceTo(vectors[index + 1]));
  }, [vectors]);
  const totalLength = segmentLengths.reduce((sum, value) => sum + value, 0);

  useFrame(({ clock }) => {
    if (!active || vectors.length < 2 || totalLength <= 0) return;

    refs.current.forEach((mesh, index) => {
      if (!mesh) return;
      const distance = (((clock.elapsedTime * speed + index / count) % 1) + 1) % 1 * totalLength;
      let travelled = 0;

      for (let segmentIndex = 0; segmentIndex < segmentLengths.length; segmentIndex += 1) {
        const segmentLength = segmentLengths[segmentIndex];
        if (distance <= travelled + segmentLength) {
          const localT = (distance - travelled) / segmentLength;
          mesh.position.lerpVectors(vectors[segmentIndex], vectors[segmentIndex + 1], localT);
          return;
        }
        travelled += segmentLength;
      }
    });
  });

  return (
    <>
      {Array.from({ length: count }, (_, index) => (
        <mesh
          key={index}
          ref={(mesh) => {
            if (mesh) refs.current[index] = mesh;
          }}
          visible={active}
        >
          <sphereGeometry args={[0.045, 10, 10]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.6} />
        </mesh>
      ))}
    </>
  );
};
