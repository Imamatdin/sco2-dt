import { create } from 'zustand';
import type { ArchitectureId, FailureScenario, SiteId, TwinFrame } from '../data/schema';
import { generatePlaybackFrames } from '../data/playbackInterpolation';

export type ViewMode = 'room' | 'exploded' | 'playback';
export type DemoStep = 0 | 1 | 2 | 3 | 4;
export type SelectedComponentId =
  | 'rack_row'
  | 'hero_rack'
  | 'cold_plate'
  | 'rack_manifold'
  | 'supply_header'
  | 'return_header'
  | 'pump_skid'
  | 'cdu_hx'
  | 'heat_rejection'
  | 'radiative_panel'
  | 'cooling_tower'
  | 'dry_cooler'
  | 'sco2_loop';

interface TwinState {
  siteId: SiteId;
  architectureId: ArchitectureId;
  scenario: FailureScenario;
  viewMode: ViewMode;
  demoStep: DemoStep;
  selectedComponentId: SelectedComponentId;
  isPlaying: boolean;
  timeIndex: number;
  frames: TwinFrame[];
  
  setSite: (siteId: SiteId) => void;
  setArchitecture: (archId: ArchitectureId) => void;
  setScenario: (scenario: FailureScenario) => void;
  setViewMode: (mode: ViewMode) => void;
  setDemoStep: (step: DemoStep) => void;
  setSelectedComponent: (componentId: SelectedComponentId) => void;
  setPlaying: (playing: boolean) => void;
  setTimeIndex: (index: number) => void;
  advanceTime: () => void;
}

const INITIAL_DURATION = 96;

export const useTwinStore = create<TwinState>((set) => ({
  siteId: 'phoenix_hot_dry',
  architectureId: 'direct_liquid_cooling_tower',
  scenario: 'none',
  viewMode: 'room',
  demoStep: 0,
  selectedComponentId: 'hero_rack',
  isPlaying: true,
  timeIndex: 0,
  frames: generatePlaybackFrames('phoenix_hot_dry', 'direct_liquid_cooling_tower', 'none', INITIAL_DURATION),

  setSite: (siteId) => set((state) => {
    const newFrames = generatePlaybackFrames(siteId, state.architectureId, state.scenario, INITIAL_DURATION);
    return { siteId, frames: newFrames, timeIndex: 0 };
  }),

  setArchitecture: (architectureId) => set((state) => {
    const newFrames = generatePlaybackFrames(state.siteId, architectureId, state.scenario, INITIAL_DURATION);
    return { architectureId, frames: newFrames, timeIndex: 0 };
  }),

  setScenario: (scenario) => set((state) => {
    const newFrames = generatePlaybackFrames(state.siteId, state.architectureId, scenario, INITIAL_DURATION);
    return { scenario, frames: newFrames, timeIndex: 0 };
  }),

  setViewMode: (viewMode) => set({ viewMode }),

  setDemoStep: (demoStep) => set({ demoStep }),

  setSelectedComponent: (selectedComponentId) => set({ selectedComponentId }),

  setPlaying: (isPlaying) => set({ isPlaying }),

  setTimeIndex: (timeIndex) => set({ timeIndex }),

  advanceTime: () => set((state) => {
    let nextIndex = state.timeIndex + 1;
    if (nextIndex >= state.frames.length) {
      nextIndex = 0; // Loop playback
    }
    return { timeIndex: nextIndex };
  })
}));
