import React from 'react';
import { useTwinStore } from '../../store/useTwinStore';
import { panelStyle, sectionTitle } from './panelStyles';

const MetricRow: React.FC<{
  label: string;
  value: string;
  unit?: string;
  color?: string;
  note?: string;
}> = ({ label, value, unit, color = 'var(--eng-text)', note }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, padding: '8px 0', borderBottom: '1px solid rgba(92,104,119,0.35)' }}>
    <div>
      <div style={{ fontSize: 11, color: 'var(--eng-text-muted)' }}>{label}</div>
      {note && <div style={{ fontSize: 9.5, color: 'var(--eng-critical)', fontWeight: 700, marginTop: 2 }}>{note}</div>}
    </div>
    <div style={{ textAlign: 'right', whiteSpace: 'nowrap' }}>
      <span style={{ fontFamily: 'var(--font-mono)', fontSize: 14, fontWeight: 700, color }}>{value}</span>
      {unit && <span style={{ fontSize: 10, color: 'var(--eng-text-muted)', marginLeft: 4 }}>{unit}</span>}
    </div>
  </div>
);

export const MetricsPanel: React.FC = () => {
  const { timeIndex, frames } = useTwinStore();
  const frame = frames[timeIndex];
  if (!frame) return null;
  const wue = frame.itLoadMw > 0 ? frame.waterRateLph / (frame.itLoadMw * 1000) : 0;

  return (
    <div style={{ ...panelStyle, padding: 12, pointerEvents: 'auto' }}>
      <div style={sectionTitle}>Metrics</div>
      <MetricRow label="IT Load" value={frame.itLoadMw.toFixed(2)} unit="MW" color="#93c5fd" />
      <MetricRow
        label="System PUE"
        value={frame.isFailureRegime ? '> 4000' : frame.pue.toFixed(3)}
        color={frame.isFailureRegime ? 'var(--eng-critical)' : 'var(--eng-text)'}
        note={frame.isFailureRegime ? 'Failure regime display cap' : undefined}
      />
      <MetricRow
        label="Water Rate"
        value={frame.waterRateLph.toFixed(0)}
        unit="L/h"
        color={frame.waterRateLph > 0 ? '#67e8f9' : 'var(--eng-text-muted)'}
      />
      <MetricRow
        label="WUE Proxy"
        value={wue.toFixed(3)}
        unit="L/kWh"
        color={wue > 0.2 ? 'var(--eng-warning)' : 'var(--eng-text)'}
      />
      <MetricRow
        label="Warning Count"
        value={frame.warningCount.toLocaleString()}
        color={frame.warningCount > 50000 ? 'var(--eng-critical)' : 'var(--eng-warning)'}
      />
    </div>
  );
};
