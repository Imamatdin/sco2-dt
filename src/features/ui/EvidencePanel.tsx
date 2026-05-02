import React from 'react';
import { CLAIM_BOUNDARIES } from '../../data/claimBoundaries';
import { panelStyle, sectionTitle } from './panelStyles';

export const EvidencePanel: React.FC = () => (
  <div style={{ ...panelStyle, padding: 12, pointerEvents: 'auto' }}>
    <div style={sectionTitle}>Evidence &amp; Limits</div>
    <div style={{ fontSize: 10.5, lineHeight: 1.45, color: 'var(--eng-text-muted)', marginBottom: 8 }}>
      Playback source: Step 17.6 aggregate benchmark rows with derived interpolation. Full hourly export wiring pending.
    </div>
    <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
      {CLAIM_BOUNDARIES.map((claim) => (
        <div key={claim.id} style={{ display: 'grid', gridTemplateColumns: '52px 1fr', gap: 8, alignItems: 'start' }}>
          <span
            style={{
              fontSize: 9,
              fontWeight: 800,
              color: claim.isAllowed ? 'var(--eng-success)' : 'var(--eng-critical)',
              border: `1px solid ${claim.isAllowed ? 'rgba(34,197,94,0.45)' : 'rgba(239,68,68,0.45)'}`,
              borderRadius: 4,
              textAlign: 'center',
              padding: '2px 4px',
            }}
          >
            {claim.isAllowed ? 'BOUND' : 'LIMIT'}
          </span>
          <span style={{ fontSize: 10.5, color: claim.isAllowed ? 'var(--eng-text-muted)' : '#b8a1a1', lineHeight: 1.35 }}>
            {claim.claim}
          </span>
        </div>
      ))}
    </div>
  </div>
);
