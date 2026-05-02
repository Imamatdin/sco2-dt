export type SiteId =
  | 'phoenix_hot_dry'
  | 'houston_hot_humid'
  | 'ashburn_datacenter_hub'
  | 'ontario_public_cold_mixed'
  | 'quebec_montreal_cold_grid'
  | 'alberta_cold_dry';

export interface Site {
  id: SiteId;
  name: string;
  location: string;
  climateProfile: string;
}

export type ArchitectureId =
  | 'air_cooled_chiller'
  | 'water_cooled_chiller_tower'
  | 'direct_liquid_dry_cooler'
  | 'direct_liquid_cooling_tower'
  | 'direct_liquid_heat_reuse'
  | 'direct_liquid_radiative_assisted'
  | 'sco2_dry_cooler_fixture'
  | 'sco2_cooling_tower_fallback_fixture'
  | 'sco2_heat_reuse_fixture'
  | 'sco2_radiative_assisted_fixture';

export interface Architecture {
  id: ArchitectureId;
  name: string;
  type: 'air' | 'water' | 'dlc' | 'sco2';
}

export interface BenchmarkRow {
  site: SiteId;
  architecture: ArchitectureId;
  average_PUE: number;
  water: number;
  thermal: number;
  pressure: number;
  warning: number;
}

export type FailureScenario =
  | 'none'
  | 'cooling_off'
  | 'heatwave'
  | 'humid_stress'
  | 'pump_degradation'
  | 'rejection_bottleneck'
  | 'load_spike';

export interface TwinFrame {
  hourIndex: number;
  itLoadMw: number;
  pue: number;
  waterRateLph: number;
  thermalViolationActive: boolean;
  pressureViolationActive: boolean;
  warningCount: number;
  isFailureRegime: boolean; // For sCO2 cap display
}

export interface ComponentState {
  id: string;
  status: 'normal' | 'warning' | 'critical' | 'offline';
  temperatureC?: number;
  pressureBar?: number;
}

export interface ClaimBoundary {
  id: string;
  claim: string;
  isAllowed: boolean;
}
