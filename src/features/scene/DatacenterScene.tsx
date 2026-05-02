import React from 'react';
import { DatacenterRoom } from './DatacenterRoom';
import { EngineeringExplodedView } from './EngineeringExplodedView';
import { useTwinStore } from '../../store/useTwinStore';

export const DatacenterScene: React.FC = () => {
  const viewMode = useTwinStore((state) => state.viewMode);
  return viewMode === 'exploded' ? <EngineeringExplodedView /> : <DatacenterRoom />;
};
