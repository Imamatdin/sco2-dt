import React from 'react';
import { useTwinStore, type SelectedComponentId } from '../../store/useTwinStore';
import type { Point3 } from './FlowParticles';

const HitBox: React.FC<{
  id: SelectedComponentId;
  position: Point3;
  size: Point3;
}> = ({ id, position, size }) => {
  const setSelectedComponent = useTwinStore((state) => state.setSelectedComponent);

  return (
    <mesh
      position={position}
      onPointerDown={(event) => {
        event.stopPropagation();
        setSelectedComponent(id);
      }}
    >
      <boxGeometry args={size} />
      <meshBasicMaterial transparent opacity={0} depthWrite={false} />
    </mesh>
  );
};

export const ComponentHitTargets: React.FC = () => (
  <group>
    <HitBox id="rack_row" position={[-2.1, 1.15, 0]} size={[7.3, 2.5, 3.5]} />
    <HitBox id="hero_rack" position={[-3.1, 1.15, -1.34]} size={[0.8, 2.4, 1.3]} />
    <HitBox id="cold_plate" position={[-0.9, 1.85, -1.25]} size={[1.0, 0.45, 0.95]} />
    <HitBox id="rack_manifold" position={[-4.2, 1.15, -2.08]} size={[5.2, 1.3, 0.45]} />
    <HitBox id="supply_header" position={[-1.0, 1.55, -2.16]} size={[7.8, 0.35, 0.35]} />
    <HitBox id="return_header" position={[-1.0, 0.62, 2.18]} size={[7.8, 0.35, 0.35]} />
    <HitBox id="pump_skid" position={[4.8, 0.65, -1.2]} size={[2.0, 1.4, 1.3]} />
    <HitBox id="cdu_hx" position={[6.85, 1.1, -1.2]} size={[1.9, 2.3, 1.2]} />
    <HitBox id="heat_rejection" position={[9.8, 1.1, 1.55]} size={[4.1, 2.5, 3.1]} />
    <HitBox id="sco2_loop" position={[7.2, 0.8, 0.95]} size={[1.5, 1.6, 1.2]} />
  </group>
);
