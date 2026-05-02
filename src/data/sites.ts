import type { Site } from './schema';

export const SITES: Record<string, Site> = {
  phoenix_hot_dry: {
    id: 'phoenix_hot_dry',
    name: 'Phoenix',
    location: 'Arizona, USA',
    climateProfile: 'Hot & Dry',
  },
  houston_hot_humid: {
    id: 'houston_hot_humid',
    name: 'Houston',
    location: 'Texas, USA',
    climateProfile: 'Hot & Humid',
  },
  ashburn_datacenter_hub: {
    id: 'ashburn_datacenter_hub',
    name: 'Ashburn',
    location: 'Virginia, USA',
    climateProfile: 'Mixed / Hub',
  },
  ontario_public_cold_mixed: {
    id: 'ontario_public_cold_mixed',
    name: 'Ontario',
    location: 'Ontario, CAN',
    climateProfile: 'Cold & Mixed',
  },
  quebec_montreal_cold_grid: {
    id: 'quebec_montreal_cold_grid',
    name: 'Montreal',
    location: 'Quebec, CAN',
    climateProfile: 'Cold Grid',
  },
  alberta_cold_dry: {
    id: 'alberta_cold_dry',
    name: 'Alberta',
    location: 'Alberta, CAN',
    climateProfile: 'Cold & Dry',
  },
};

export const SITE_LIST = Object.values(SITES);
