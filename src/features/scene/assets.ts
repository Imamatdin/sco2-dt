import { useEffect, useState } from 'react';

export type ModelAssetKey =
  | 'serverRack'
  | 'pumpSkid'
  | 'cduHeatExchanger'
  | 'coolingTower'
  | 'dryCooler'
  | 'radiativePanel'
  | 'valveManifold';

export const MODEL_ASSETS: Record<ModelAssetKey, { url: string; label: string }> = {
  serverRack: { url: '/models/server-rack.glb', label: 'Server rack' },
  pumpSkid: { url: '/models/pump-skid.glb', label: 'Pump skid' },
  cduHeatExchanger: { url: '/models/cdu-heat-exchanger.glb', label: 'CDU / heat exchanger' },
  coolingTower: { url: '/models/cooling-tower.glb', label: 'Cooling tower' },
  dryCooler: { url: '/models/dry-cooler.glb', label: 'Dry cooler' },
  radiativePanel: { url: '/models/radiative-panel-array.glb', label: 'Radiative panel array' },
  valveManifold: { url: '/models/valve-manifold.glb', label: 'Valve manifold' },
};

const isModelResponse = (response: Response) => {
  if (!response.ok) return false;

  const contentType = response.headers.get('content-type')?.toLowerCase() ?? '';
  if (contentType.includes('text/html')) return false;

  return (
    contentType.includes('model/') ||
    contentType.includes('gltf') ||
    contentType.includes('application/octet-stream') ||
    contentType === ''
  );
};

export const useModelAvailable = (assetKey: ModelAssetKey) => {
  const url = MODEL_ASSETS[assetKey].url;
  const [available, setAvailable] = useState(false);

  useEffect(() => {
    let cancelled = false;

    fetch(url, { method: 'HEAD', cache: 'no-store' })
      .then((response) => {
        if (!cancelled) setAvailable(isModelResponse(response));
      })
      .catch(() => {
        if (!cancelled) setAvailable(false);
      });

    return () => {
      cancelled = true;
    };
  }, [url]);

  return available;
};
