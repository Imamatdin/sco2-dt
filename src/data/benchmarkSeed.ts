import type { BenchmarkRow } from './schema';

// Real Step 17.6 aggregate rows used as seed data.
export const BENCHMARK_SEED_DATA: BenchmarkRow[] = [
  // Phoenix rows
  { site: 'phoenix_hot_dry', architecture: 'air_cooled_chiller', average_PUE: 1.3509701615, water: 0, thermal: 0, pressure: 0, warning: 48527 },
  { site: 'phoenix_hot_dry', architecture: 'water_cooled_chiller_tower', average_PUE: 1.3147581261, water: 157860, thermal: 8770, pressure: 0, warning: 105241 },
  { site: 'phoenix_hot_dry', architecture: 'direct_liquid_dry_cooler', average_PUE: 1.0975433192, water: 0, thermal: 8770, pressure: 0, warning: 103414 },
  { site: 'phoenix_hot_dry', architecture: 'direct_liquid_cooling_tower', average_PUE: 1.0974180082, water: 157860, thermal: 8770, pressure: 0, warning: 105241 },
  { site: 'phoenix_hot_dry', architecture: 'direct_liquid_heat_reuse', average_PUE: 1.0971000000, water: 0, thermal: 8770, pressure: 0, warning: 87701 },
  { site: 'phoenix_hot_dry', architecture: 'direct_liquid_radiative_assisted', average_PUE: 1.1045830539, water: 0, thermal: 8770, pressure: 0, warning: 114011 },
  { site: 'phoenix_hot_dry', architecture: 'sco2_dry_cooler_fixture', average_PUE: 4055.5819423, water: 0, thermal: 8770, pressure: 8770, warning: 609604 },
  { site: 'phoenix_hot_dry', architecture: 'sco2_cooling_tower_fallback_fixture', average_PUE: 4055.5819352, water: 148690.275, thermal: 8770, pressure: 8770, warning: 614096 },
  { site: 'phoenix_hot_dry', architecture: 'sco2_heat_reuse_fixture', average_PUE: 4055.5816558, water: 0, thermal: 8770, pressure: 8770, warning: 690650 },
  { site: 'phoenix_hot_dry', architecture: 'sco2_radiative_assisted_fixture', average_PUE: 4055.5859934, water: 0, thermal: 8770, pressure: 8770, warning: 623698 },

  // Houston rows
  { site: 'houston_hot_humid', architecture: 'air_cooled_chiller', average_PUE: 1.3355489568, water: 0, thermal: 0, pressure: 0, warning: 45715 },
  { site: 'houston_hot_humid', architecture: 'water_cooled_chiller_tower', average_PUE: 1.3161161653, water: 158112, thermal: 8784, pressure: 0, warning: 105409 },
  { site: 'houston_hot_humid', architecture: 'direct_liquid_dry_cooler', average_PUE: 1.0976272385, water: 0, thermal: 8784, pressure: 0, warning: 105317 },
  { site: 'houston_hot_humid', architecture: 'direct_liquid_cooling_tower', average_PUE: 1.0974180000, water: 158112, thermal: 8784, pressure: 0, warning: 105409 },
  { site: 'houston_hot_humid', architecture: 'direct_liquid_heat_reuse', average_PUE: 1.0971000000, water: 0, thermal: 8784, pressure: 0, warning: 87841 },
  { site: 'houston_hot_humid', architecture: 'direct_liquid_radiative_assisted', average_PUE: 1.1048939342, water: 0, thermal: 8782, pressure: 0, warning: 114189 },
  { site: 'houston_hot_humid', architecture: 'sco2_dry_cooler_fixture', average_PUE: 4055.7430135, water: 0, thermal: 8784, pressure: 8784, warning: 611656 },
  { site: 'houston_hot_humid', architecture: 'sco2_cooling_tower_fallback_fixture', average_PUE: 4055.7428318, water: 123049.849, thermal: 8784, pressure: 8784, warning: 615297 },
  { site: 'houston_hot_humid', architecture: 'sco2_heat_reuse_fixture', average_PUE: 4055.7426388, water: 0, thermal: 8784, pressure: 8784, warning: 693584 },
  { site: 'houston_hot_humid', architecture: 'sco2_radiative_assisted_fixture', average_PUE: 4055.7474696, water: 0, thermal: 8784, pressure: 8784, warning: 622377 },
];

export function getSeedRow(siteId: string, architectureId: string): BenchmarkRow | undefined {
  // Try to find exact match
  const row = BENCHMARK_SEED_DATA.find(r => r.site === siteId && r.architecture === architectureId);
  if (row) return row;
  
  // Fallback to Phoenix if the combination is not in our seed data (for other sites)
  return BENCHMARK_SEED_DATA.find(r => r.site === 'phoenix_hot_dry' && r.architecture === architectureId) ||
         BENCHMARK_SEED_DATA[0]; // Absolute fallback
}
