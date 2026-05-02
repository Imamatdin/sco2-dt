import React from 'react';
import type { ArchitectureId, FailureScenario } from '../../data/schema';
import { useTwinStore, type DemoStep, type SelectedComponentId, type ViewMode } from '../../store/useTwinStore';
import { panelStyle, sectionTitle } from './panelStyles';

const steps: {
  id: DemoStep;
  label: string;
  viewMode: ViewMode;
  architectureId?: ArchitectureId;
  scenario?: FailureScenario;
  selected: SelectedComponentId;
  explanation: string;
}[] = [
  {
    id: 0,
    label: '1. Facility overview',
    viewMode: 'room',
    selected: 'hero_rack',
    explanation: 'Raised-floor room with two rack rows, hot/cold aisles, cable trays, manifolds, pump/CDU, and heat rejection zone.',
  },
  {
    id: 1,
    label: '2. Cooling topology',
    viewMode: 'exploded',
    selected: 'cold_plate',
    explanation: 'Chip heat moves through cold plate, manifold, pump, CDU/HX, facility loop, and rejection equipment.',
  },
  {
    id: 2,
    label: '3. Architecture comparison',
    viewMode: 'room',
    architectureId: 'direct_liquid_radiative_assisted',
    selected: 'heat_rejection',
    explanation: 'Switch pathways to show cooling tower, dry cooler, radiative, reuse, air, or sCO2 fixture topology.',
  },
  {
    id: 3,
    label: '4. Failure-mode stress',
    viewMode: 'playback',
    scenario: 'pump_degradation',
    selected: 'pump_skid',
    explanation: 'Stress proxies slow flow, heat racks, derate rejection equipment, and move warnings onto physical components.',
  },
  {
    id: 4,
    label: '5. Evidence boundaries',
    viewMode: 'playback',
    architectureId: 'sco2_dry_cooler_fixture',
    selected: 'sco2_loop',
    explanation: 'Evidence panel keeps benchmark-backed statements separate from blocked economics, carbon, vendor, and deployment claims.',
  },
];

export const GuidedDemoPanel: React.FC = () => {
  const { demoStep, setDemoStep, setViewMode, setArchitecture, setScenario, setSelectedComponent } = useTwinStore();

  return (
    <div style={{ ...panelStyle, padding: 12, pointerEvents: 'auto' }}>
      <div style={sectionTitle}>Guided Demo</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
        {steps.map((step) => {
          const active = step.id === demoStep;
          return (
            <button
              key={step.id}
              onClick={() => {
                setDemoStep(step.id);
                setViewMode(step.viewMode);
                if (step.architectureId) setArchitecture(step.architectureId);
                if (step.scenario) setScenario(step.scenario);
                setSelectedComponent(step.selected);
              }}
              style={{
                border: active ? '1px solid rgba(20,83,45,0.55)' : '1px solid rgba(92,104,119,0.22)',
                background: active ? 'rgba(22,101,52,0.16)' : 'rgba(255,255,255,0.03)',
                borderRadius: 6,
                padding: '7px 8px',
                color: active ? '#dcfce7' : 'var(--eng-text-muted)',
                cursor: 'pointer',
                textAlign: 'left',
                fontFamily: 'inherit',
              }}
            >
              <div style={{ fontSize: 11.5, fontWeight: 800 }}>{step.label}</div>
              {active && (
                <div style={{ fontSize: 10.2, lineHeight: 1.35, marginTop: 3, color: 'var(--eng-text-muted)' }}>
                  {step.explanation}
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
