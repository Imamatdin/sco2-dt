import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera } from '@react-three/drei';
import { DatacenterScene } from '../../features/scene/DatacenterScene';
import { useTwinStore } from '../../store/useTwinStore';

export const TwinScene: React.FC = () => {
  const viewMode = useTwinStore((state) => state.viewMode);
  const isExploded = viewMode === 'exploded';

  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <Canvas
        shadows
        gl={{ antialias: true, alpha: false }}
        style={{ background: '#d7dde3' }}
      >
        <Suspense fallback={null}>
          <color attach="background" args={['#d7dde3']} />
          <fog attach="fog" args={['#d7dde3', 18, 42]} />
          <PerspectiveCamera
            makeDefault
            position={isExploded ? [0, 5.2, 10.5] : [-6.2, 5.7, 10.5]}
            fov={isExploded ? 48 : 50}
            near={0.1}
            far={200}
          />

          <ambientLight intensity={0.78} color="#ffffff" />
          <directionalLight
            castShadow
            position={[-5, 8, 7]}
            intensity={1.65}
            color="#f8fafc"
            shadow-mapSize-width={2048}
            shadow-mapSize-height={2048}
          />
          <hemisphereLight intensity={0.72} color="#ffffff" groundColor="#b7c1cc" />
          <rectAreaLight position={[-2, 4.05, -2.6]} rotation={[-Math.PI / 2, 0, 0]} width={7} height={0.45} intensity={3.2} color="#ffffff" />
          <rectAreaLight position={[-2, 4.05, 2.6]} rotation={[-Math.PI / 2, 0, 0]} width={7} height={0.45} intensity={3.2} color="#ffffff" />
          <rectAreaLight position={[6.8, 4.05, 0.2]} rotation={[-Math.PI / 2, 0, 0]} width={5.5} height={0.45} intensity={2.4} color="#ffffff" />

          <DatacenterScene />

          <OrbitControls
            target={isExploded ? [0, 1.1, 0] : [1.8, 1.2, -0.2]}
            minDistance={5}
            maxDistance={35}
            maxPolarAngle={Math.PI / 2.05}
            enablePan
            enableDamping
            dampingFactor={0.05}
          />
        </Suspense>
      </Canvas>
    </div>
  );
};
