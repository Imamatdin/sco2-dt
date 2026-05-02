import type React from 'react';

export const panelStyle: React.CSSProperties = {
  background: 'rgba(17, 23, 30, 0.9)',
  border: '1px solid rgba(92, 104, 119, 0.58)',
  backdropFilter: 'blur(12px)',
  WebkitBackdropFilter: 'blur(12px)',
  borderRadius: 8,
  boxShadow: '0 10px 34px rgba(0,0,0,0.32)',
};

export const sectionTitle: React.CSSProperties = {
  fontSize: 10,
  fontWeight: 700,
  textTransform: 'uppercase',
  letterSpacing: '0.08em',
  color: 'var(--eng-text-muted)',
  marginBottom: 8,
};

export const fieldLabel: React.CSSProperties = {
  fontSize: 10,
  fontWeight: 700,
  textTransform: 'uppercase',
  letterSpacing: '0.08em',
  color: 'var(--eng-text-muted)',
  marginBottom: 4,
  display: 'block',
};
