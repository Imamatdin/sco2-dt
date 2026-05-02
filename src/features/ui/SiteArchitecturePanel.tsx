import React from 'react';
import { ARCHITECTURE_LIST } from '../../data/architectures';
import { SITE_LIST } from '../../data/sites';
import { useTwinStore } from '../../store/useTwinStore';
import { fieldLabel, panelStyle } from './panelStyles';
import type { ArchitectureId, SiteId } from '../../data/schema';

const selectStyle: React.CSSProperties = {
  width: '100%',
  background: '#151c24',
  color: 'var(--eng-text)',
  border: '1px solid rgba(92,104,119,0.55)',
  borderRadius: 6,
  padding: '7px 8px',
  fontSize: 12,
  fontFamily: 'inherit',
};

export const SiteArchitecturePanel: React.FC = () => {
  const { siteId, architectureId, setSite, setArchitecture } = useTwinStore();

  return (
    <div style={{ ...panelStyle, padding: 12, width: 430, pointerEvents: 'auto' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.25fr', gap: 10 }}>
        <div>
          <label style={fieldLabel}>Site</label>
          <select value={siteId} onChange={(event) => setSite(event.target.value as SiteId)} style={selectStyle}>
            {SITE_LIST.map((site) => (
              <option key={site.id} value={site.id}>
                {site.name} - {site.climateProfile}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label style={fieldLabel}>Architecture</label>
          <select value={architectureId} onChange={(event) => setArchitecture(event.target.value as ArchitectureId)} style={selectStyle}>
            {ARCHITECTURE_LIST.map((arch) => (
              <option key={arch.id} value={arch.id}>
                {arch.name}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div style={{ marginTop: 8, fontSize: 11, lineHeight: 1.45, color: 'var(--eng-text-muted)' }}>
        Derived playback from Step 17.6 aggregate benchmark rows. Full hourly export pending.
      </div>
    </div>
  );
};
