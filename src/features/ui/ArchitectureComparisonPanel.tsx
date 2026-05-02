import React from 'react';
import { ARCHITECTURES } from '../../data/architectures';
import { useTwinStore } from '../../store/useTwinStore';
import { panelStyle, sectionTitle } from './panelStyles';
import type { ArchitectureId } from '../../data/schema';

const comparisonArchitectures: ArchitectureId[] = [
  'direct_liquid_cooling_tower',
  'direct_liquid_radiative_assisted',
  'sco2_dry_cooler_fixture',
];

const pathwayFor = (architectureId: ArchitectureId) => {
  if (architectureId.startsWith('sco2_')) return 'Compact high-pressure sCO2 fixture loop';
  if (architectureId === 'air_cooled_chiller') return 'Airflow path to CRAC / chiller unit';
  if (architectureId.includes('cooling_tower') || architectureId.includes('chiller_tower')) return 'Liquid loop to cooling tower branch';
  if (architectureId.includes('dry_cooler')) return 'Liquid loop to finned dry cooler';
  if (architectureId.includes('heat_reuse')) return 'Facility loop to heat reuse exchanger';
  if (architectureId.includes('radiative')) return 'Facility loop to tilted radiative panel array';
  return 'Facility cooling pathway';
};

export const ArchitectureComparisonPanel: React.FC = () => {
  const { architectureId, setArchitecture, setViewMode, frames, timeIndex } = useTwinStore();
  const frame = frames[timeIndex];

  return (
    <div style={{ ...panelStyle, padding: 12, pointerEvents: 'auto' }}>
      <div style={sectionTitle}>Architecture Comparison</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {comparisonArchitectures.map((id) => {
          const active = architectureId === id;
          const arch = ARCHITECTURES[id];
          return (
            <button
              key={id}
              onClick={() => {
                setArchitecture(id);
                setViewMode('room');
              }}
              style={{
                border: active ? '1px solid rgba(37,99,235,0.65)' : '1px solid rgba(92,104,119,0.22)',
                background: active ? 'rgba(37,99,235,0.14)' : 'rgba(255,255,255,0.03)',
                borderRadius: 6,
                padding: '7px 8px',
                color: 'var(--eng-text)',
                cursor: 'pointer',
                textAlign: 'left',
                fontFamily: 'inherit',
              }}
            >
              <div style={{ fontSize: 11.5, fontWeight: 800 }}>{arch.name}</div>
              <div style={{ fontSize: 10, color: 'var(--eng-text-muted)', marginTop: 2 }}>{pathwayFor(id)}</div>
              {id.startsWith('sco2_') && (
                <div style={{ fontSize: 9.5, color: 'var(--eng-critical)', marginTop: 3 }}>
                  Diagnostic fixture: failure regime possible
                </div>
              )}
            </button>
          );
        })}
      </div>
      {frame?.isFailureRegime && (
        <div style={{ marginTop: 8, fontSize: 10.5, color: 'var(--eng-critical)', lineHeight: 1.4 }}>
          Extreme PUE indicates reduced-order fixture failure / pump-pressure blowup, not validated performance.
        </div>
      )}
    </div>
  );
};
