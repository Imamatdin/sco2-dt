import type { Architecture } from './schema';

export const ARCHITECTURES: Record<string, Architecture> = {
  air_cooled_chiller: { id: 'air_cooled_chiller', name: 'Air-Cooled Chiller', type: 'air' },
  water_cooled_chiller_tower: { id: 'water_cooled_chiller_tower', name: 'Water-Cooled Chiller + Tower', type: 'water' },
  direct_liquid_dry_cooler: { id: 'direct_liquid_dry_cooler', name: 'Direct Liquid + Dry Cooler', type: 'dlc' },
  direct_liquid_cooling_tower: { id: 'direct_liquid_cooling_tower', name: 'Direct Liquid + Cooling Tower', type: 'dlc' },
  direct_liquid_heat_reuse: { id: 'direct_liquid_heat_reuse', name: 'Direct Liquid + Heat Reuse', type: 'dlc' },
  direct_liquid_radiative_assisted: { id: 'direct_liquid_radiative_assisted', name: 'Direct Liquid + Radiative Assisted', type: 'dlc' },
  sco2_dry_cooler_fixture: { id: 'sco2_dry_cooler_fixture', name: 'sCO2 + Dry Cooler Fixture', type: 'sco2' },
  sco2_cooling_tower_fallback_fixture: { id: 'sco2_cooling_tower_fallback_fixture', name: 'sCO2 + Cooling Tower Fallback Fixture', type: 'sco2' },
  sco2_heat_reuse_fixture: { id: 'sco2_heat_reuse_fixture', name: 'sCO2 + Heat Reuse Fixture', type: 'sco2' },
  sco2_radiative_assisted_fixture: { id: 'sco2_radiative_assisted_fixture', name: 'sCO2 + Radiative Assisted Fixture', type: 'sco2' },
};

export const ARCHITECTURE_LIST = Object.values(ARCHITECTURES);
