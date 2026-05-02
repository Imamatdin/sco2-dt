import React from 'react';
import { AssetBackedRack } from './AssetBackedRack';
import type { Point3 } from './FlowParticles';

export const ServerRack: React.FC<{
  position: Point3;
  rotation?: Point3;
  heatIntensity?: number;
  isHero?: boolean;
  showCutaway?: boolean;
}> = (props) => <AssetBackedRack {...props} />;

