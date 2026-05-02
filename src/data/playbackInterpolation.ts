import type { ArchitectureId, FailureScenario, SiteId, TwinFrame } from './schema';
import { getSeedRow } from './benchmarkSeed';

export function generatePlaybackFrames(
  siteId: SiteId,
  architectureId: ArchitectureId,
  scenario: FailureScenario,
  durationHours: number = 96
): TwinFrame[] {
  const seed = getSeedRow(siteId, architectureId);
  if (!seed) return [];

  const frames: TwinFrame[] = [];
  const isSco2 = architectureId.startsWith('sco2_');
  
  // 8760 hours in a standard year for the seed aggregates
  const ANNUAL_HOURS = 8760;

  for (let i = 0; i < durationHours; i++) {
    // IT Load oscillates around 1 MW daily (24h period)
    const baseItLoad = 1.0;
    const dailyOscillation = Math.sin((i / 24) * Math.PI * 2) * 0.15;
    
    // Impact of stress scenarios on load
    let loadSpikeMultiplier = 1.0;
    if (scenario === 'load_spike' && i > 24 && i < 48) {
      loadSpikeMultiplier = 1.8;
    }
    
    const itLoadMw = Math.max(0, (baseItLoad + dailyOscillation) * loadSpikeMultiplier);

    // PUE derivation
    let pueBase = seed.average_PUE;
    let isFailureRegime = false;
    
    if (isSco2) {
      isFailureRegime = true; // By definition, the sCO2 rows hit 4055+ PUE
    }

    // Add noise and load impact to PUE
    let pue = pueBase + (Math.random() * 0.05 - 0.02) + (itLoadMw - 1) * 0.05;
    
    // Scenario overrides
    if (scenario === 'cooling_off') {
       pue += 1.5;
       if (isSco2) pue += 500;
    } else if (scenario === 'heatwave') {
       pue += 0.2;
    }

    // Water rate (L/h)
    let waterRateLph = (seed.water / ANNUAL_HOURS);
    if (waterRateLph > 0) {
      waterRateLph += (Math.random() * 10 - 5) + (itLoadMw - 1) * 50;
      if (scenario === 'heatwave') waterRateLph *= 1.5;
    }

    // Violations
    let thermalViolationActive = (seed.thermal / ANNUAL_HOURS) > 0.5 || 
                                 scenario === 'cooling_off' || 
                                 (scenario === 'heatwave' && i % 2 === 0);
    
    let pressureViolationActive = (seed.pressure / ANNUAL_HOURS) > 0.5 ||
                                  (isSco2) ||
                                  scenario === 'pump_degradation' ||
                                  scenario === 'cooling_off';

    // Warnings
    let warningCount = Math.floor((seed.warning / ANNUAL_HOURS) * 1.5);
    if (thermalViolationActive) warningCount += 15;
    if (pressureViolationActive) warningCount += 25;
    if (scenario !== 'none') warningCount += 50;

    frames.push({
      hourIndex: i,
      itLoadMw,
      pue: Math.max(1.0, pue),
      waterRateLph: Math.max(0, waterRateLph),
      thermalViolationActive,
      pressureViolationActive,
      warningCount,
      isFailureRegime
    });
  }

  return frames;
}
