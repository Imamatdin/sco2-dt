import React from 'react';
import { Box, Layers3, PlaySquare } from 'lucide-react';
import { useTwinStore, type ViewMode } from '../../store/useTwinStore';
import { panelStyle } from './panelStyles';

const modes: { id: ViewMode; label: string; Icon: typeof Box }[] = [
  { id: 'room', label: 'Datacenter Room', Icon: Box },
  { id: 'exploded', label: 'Explain System', Icon: Layers3 },
  { id: 'playback', label: 'Simulation Playback', Icon: PlaySquare },
];

export const ViewModeSelector: React.FC = () => {
  const { viewMode, setViewMode } = useTwinStore();

  return (
    <div style={{ ...panelStyle, padding: 6, display: 'flex', gap: 4, pointerEvents: 'auto' }}>
      {modes.map(({ id, label, Icon }) => {
        const active = id === viewMode;
        return (
          <button
            key={id}
            onClick={() => setViewMode(id)}
            title={label}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 7,
              minHeight: 34,
              padding: '7px 10px',
              borderRadius: 6,
              border: active ? '1px solid rgba(96,165,250,0.62)' : '1px solid transparent',
              background: active ? 'rgba(37,99,235,0.16)' : 'transparent',
              color: active ? '#dbeafe' : 'var(--eng-text-muted)',
              cursor: 'pointer',
              fontSize: 12,
              fontFamily: 'inherit',
            }}
          >
            <Icon size={15} strokeWidth={1.8} />
            <span>{label}</span>
          </button>
        );
      })}
    </div>
  );
};
