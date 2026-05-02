import React from 'react';
import { useTwinStore, type SelectedComponentId } from '../../store/useTwinStore';
import { panelStyle, sectionTitle } from './panelStyles';

const componentDetails: Record<SelectedComponentId, {
  name: string;
  role: string;
  variables: string;
  equation: string;
  evidence: string;
}> = {
  rack_row: {
    name: 'Rack Rows',
    role: 'High-density IT load organized around hot and cold aisles.',
    variables: 'IT load, inlet temperature, exhaust temperature, rack heat flux',
    equation: 'Q_rack = IT load + fan/power losses',
    evidence: 'Reduced-order benchmark aggregate',
  },
  hero_rack: {
    name: 'Hero Rack Cutaway',
    role: 'Exposes server trays, chip cold plate, and rear manifold connection.',
    variables: 'Q_chip, T_in, T_out, rack flow, warning state',
    equation: 'Q = m_dot cp deltaT',
    evidence: 'Procedural engineering placeholder',
  },
  cold_plate: {
    name: 'Chip Cold Plate',
    role: 'Extracts chip heat into the coolant loop.',
    variables: 'Q_chip, m_dot, T_in, P_in, Re, Pr, Nu, h_conv, deltaP',
    equation: 'h_conv derived from Nu; pressure drop scales with flow regime',
    evidence: 'Reduced-order heat extraction proxy',
  },
  rack_manifold: {
    name: 'Rack Manifold',
    role: 'Distributes supply and return coolant across tray branches.',
    variables: 'branch flow, pressure margin, deltaP, valve state',
    equation: 'sum(m_dot_branch) = m_dot_rack',
    evidence: 'Topology model, not vendor-specific hardware',
  },
  supply_header: {
    name: 'Supply Header',
    role: 'Carries conditioned coolant from pump/CDU toward rack manifolds.',
    variables: 'supply temperature, pressure, flow rate',
    equation: 'pump head must exceed network pressure drop',
    evidence: 'Physical topology visualization',
  },
  return_header: {
    name: 'Return Header',
    role: 'Carries warmed coolant back toward the CDU and rejection path.',
    variables: 'return temperature, heat pickup, flow rate',
    equation: 'Q_loop = m_dot cp (T_return - T_supply)',
    evidence: 'Physical topology visualization',
  },
  pump_skid: {
    name: 'Pump Skid',
    role: 'Maintains loop flow against hydraulic pressure drop.',
    variables: 'deltaP, Vdot, efficiency, pump power',
    equation: 'P_pump = deltaP x Vdot / eta',
    evidence: 'Reduced-order pressure and pump penalty proxy',
  },
  cdu_hx: {
    name: 'CDU / Heat Exchanger',
    role: 'Transfers rack-loop heat into the facility loop.',
    variables: 'effectiveness, C_min, approach temperature, rejected heat',
    equation: 'Q = epsilon C_min (T_hot,in - T_cold,in)',
    evidence: 'Reduced-order heat exchanger proxy',
  },
  heat_rejection: {
    name: 'Heat Rejection Equipment',
    role: 'Rejects or reuses facility heat through the selected architecture.',
    variables: 'ambient, wet bulb, capacity cap, fan state, water rate',
    equation: 'capacity is weather and pathway dependent',
    evidence: 'Architecture-level benchmark comparison',
  },
  radiative_panel: {
    name: 'Radiative Panel Array',
    role: 'Exploratory radiative-assisted rejection branch.',
    variables: 'sky temperature, panel area, radiative forcing, capacity cap',
    equation: 'Q_rad approximated from longwave exchange terms',
    evidence: 'Exploratory case; validated performance blocked',
  },
  cooling_tower: {
    name: 'Cooling Tower',
    role: 'Rejects heat through evaporative cooling constrained by wet bulb.',
    variables: 'wet bulb, approach, water rate, fan state',
    equation: 'capacity constrained by wet-bulb approach',
    evidence: 'Reduced-order water and thermal comparison',
  },
  dry_cooler: {
    name: 'Dry Cooler',
    role: 'Rejects heat through finned radiator banks and fans.',
    variables: 'ambient dry bulb, fan speed, approach, capacity cap',
    equation: 'capacity derates as ambient approaches loop temperature',
    evidence: 'Reduced-order dry rejection comparison',
  },
  sco2_loop: {
    name: 'sCO2 Compact Loop',
    role: 'High-pressure compact loop fixture used for diagnostic comparison.',
    variables: 'compressor pressure ratio, pump penalty, stability margin',
    equation: 'extreme PUE indicates pump-pressure blowup in the fixture',
    evidence: 'WARN-status fixture, not deployment validation',
  },
};

const StatusPill: React.FC<{ status: 'normal' | 'warning' | 'critical' }> = ({ status }) => {
  const color = status === 'critical' ? 'var(--eng-critical)' : status === 'warning' ? 'var(--eng-warning)' : 'var(--eng-success)';
  return (
    <span style={{ color, border: `1px solid ${color}66`, borderRadius: 4, padding: '2px 6px', fontSize: 9, fontWeight: 800 }}>
      {status.toUpperCase()}
    </span>
  );
};

const DetailLine: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div style={{ marginTop: 7 }}>
    <div style={{ fontSize: 9, color: 'var(--eng-text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 2 }}>
      {label}
    </div>
    <div style={{ fontSize: 10.8, lineHeight: 1.4, color: 'var(--eng-text)' }}>{value}</div>
  </div>
);

export const ComponentInspector: React.FC = () => {
  const { architectureId, timeIndex, frames, viewMode, selectedComponentId, scenario } = useTwinStore();
  const frame = frames[timeIndex];
  if (!frame) return null;

  const selected = componentDetails[selectedComponentId];
  const isSco2 = architectureId.startsWith('sco2_');
  const criticalLoop = isSco2 && frame.isFailureRegime;
  const pumpStress = selectedComponentId === 'pump_skid' && (scenario === 'pump_degradation' || criticalLoop || frame.pressureViolationActive);
  const rejectionStress = selectedComponentId === 'heat_rejection' && ['heatwave', 'humid_stress', 'rejection_bottleneck'].includes(scenario);
  const rackStress = ['rack_row', 'hero_rack', 'cold_plate'].includes(selectedComponentId) && (scenario === 'load_spike' || scenario === 'cooling_off' || frame.thermalViolationActive);
  const status = criticalLoop || pumpStress || rejectionStress || frame.pressureViolationActive
    ? 'critical'
    : rackStress || frame.thermalViolationActive
      ? 'warning'
      : 'normal';

  return (
    <div style={{ ...panelStyle, padding: 12, pointerEvents: 'auto' }}>
      <div style={sectionTitle}>Component Inspector</div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
        <div>
          <div style={{ fontSize: 13, color: 'var(--eng-text)', fontWeight: 800 }}>{selected.name}</div>
          <div style={{ fontSize: 10, color: 'var(--eng-text-muted)', marginTop: 2 }}>Click scene equipment to inspect</div>
        </div>
        <StatusPill status={status} />
      </div>
      <DetailLine label="Role" value={selected.role} />
      <DetailLine label="Simulated Variables" value={selected.variables} />
      <DetailLine label="Model Relationship" value={selected.equation} />
      <DetailLine label="Evidence Level" value={selected.evidence} />
      <DetailLine
        label="Warning Reason"
        value={status === 'normal' ? 'No active warning for this selected component.' : 'Current scenario or Step 17.6 derived frame is stressing this component.'}
      />
      {viewMode === 'exploded' && (
        <div style={{ marginTop: 9, fontSize: 10.5, color: 'var(--eng-text-muted)', lineHeight: 1.45 }}>
          Exploded mode spreads the chip-to-facility chain and anchors equations next to each component.
        </div>
      )}
    </div>
  );
};
