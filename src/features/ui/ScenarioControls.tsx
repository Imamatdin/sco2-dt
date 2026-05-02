import React from 'react';
import type { FailureScenario } from '../../data/schema';
import { useTwinStore } from '../../store/useTwinStore';
import { panelStyle, sectionTitle } from './panelStyles';

const scenarios: { id: FailureScenario; label: string; code: string; desc: string }[] = [
  { id: 'none', label: 'Normal', code: 'NOM', desc: 'Nominal operation' },
  { id: 'cooling_off', label: 'Cooling Off', code: 'COF', desc: 'Coolant flow interruption' },
  { id: 'heatwave', label: 'Heatwave', code: 'HTW', desc: '+15 C ambient stress' },
  { id: 'humid_stress', label: 'Humid Stress', code: 'HUM', desc: 'High humidity event' },
  { id: 'pump_degradation', label: 'Pump Degrade', code: 'PMP', desc: 'Reduced pump flow' },
  { id: 'rejection_bottleneck', label: 'Rejection Bottleneck', code: 'REJ', desc: 'Heat sink saturation' },
  { id: 'load_spike', label: 'Load Spike', code: 'LDX', desc: '1.8x workload burst' },
];

export const ScenarioControls: React.FC = () => {
  const { scenario, setScenario } = useTwinStore();

  return (
    <div style={{ ...panelStyle, padding: 12, pointerEvents: 'auto' }}>
      <div style={sectionTitle}>Scenario Controls</div>
      <div style={{ fontSize: 10.5, color: 'var(--eng-text-muted)', lineHeight: 1.45, marginBottom: 10 }}>
        Stress controls modify visualization proxy states only. Not validated recomputation.
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
        {scenarios.map((item) => {
          const active = scenario === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setScenario(item.id)}
              style={{
                display: 'grid',
                gridTemplateColumns: '34px 1fr auto',
                alignItems: 'center',
                gap: 8,
                width: '100%',
                padding: '7px 8px',
                borderRadius: 6,
                border: active ? '1px solid rgba(96,165,250,0.55)' : '1px solid rgba(92,104,119,0.18)',
                background: active ? 'rgba(37,99,235,0.16)' : 'rgba(255,255,255,0.025)',
                color: active ? 'var(--eng-text)' : 'var(--eng-text-muted)',
                cursor: 'pointer',
                textAlign: 'left',
                fontFamily: 'inherit',
              }}
            >
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: active ? '#93c5fd' : '#94a3b8' }}>
                {item.code}
              </span>
              <span>
                <span style={{ display: 'block', fontSize: 12, fontWeight: active ? 700 : 500 }}>{item.label}</span>
                <span style={{ display: 'block', fontSize: 10, opacity: 0.72 }}>{item.desc}</span>
              </span>
              {active && item.id !== 'none' && (
                <span style={{ fontSize: 9, fontWeight: 800, color: 'var(--eng-warning)' }}>ON</span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
