import React from 'react';
import { ARCHITECTURES } from '../../data/architectures';
import { useTwinStore } from '../../store/useTwinStore';
import { panelStyle, sectionTitle } from './panelStyles';

const StatusRow: React.FC<{ label: string; ok: boolean; warn?: boolean }> = ({ label, ok, warn = false }) => {
  const status = ok ? 'OK' : warn ? 'WARN' : 'VIOLATION';
  const color = ok ? 'var(--eng-success)' : warn ? 'var(--eng-warning)' : 'var(--eng-critical)';
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 }}>
      <span style={{ fontSize: 11.5, color: 'var(--eng-text-muted)' }}>{label}</span>
      <span
        style={{
          minWidth: 68,
          textAlign: 'center',
          fontSize: 9,
          fontWeight: 800,
          color,
          border: `1px solid ${color}66`,
          borderRadius: 4,
          padding: '2px 6px',
          background: `${color}18`,
        }}
      >
        {status}
      </span>
    </div>
  );
};

export const SystemStatusPanel: React.FC = () => {
  const { architectureId, timeIndex, frames } = useTwinStore();
  const frame = frames[timeIndex];
  const arch = ARCHITECTURES[architectureId];
  if (!frame || !arch) return null;

  const isSco2 = architectureId.startsWith('sco2_');

  return (
    <div style={{ ...panelStyle, padding: 12, pointerEvents: 'auto' }}>
      <div style={sectionTitle}>System Status</div>
      <div style={{ fontSize: 12, color: 'var(--eng-text)', fontWeight: 700 }}>{arch.name}</div>
      <div style={{ fontSize: 10, color: 'var(--eng-text-muted)', marginTop: 2, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
        {arch.type === 'sco2' ? 'Supercritical CO2 fixture' : arch.type === 'dlc' ? 'Direct liquid cooling' : arch.type === 'water' ? 'Water-cooled plant' : 'Air-cooled plant'}
      </div>
      <StatusRow label="Thermal Limit" ok={!frame.thermalViolationActive} />
      <StatusRow label="Pressure Limit" ok={!frame.pressureViolationActive} />
      <StatusRow label="Rack Flow Proxy" ok={!frame.pressureViolationActive && !frame.isFailureRegime} />
      <StatusRow label="sCO2 Stability" ok={!isSco2 || !frame.isFailureRegime} warn={isSco2 && !frame.isFailureRegime} />
    </div>
  );
};
