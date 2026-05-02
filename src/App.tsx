import { TwinScene } from './components/scene/TwinScene';
import { PlaybackTimeline } from './components/ui/PlaybackTimeline';
import { ArchitectureComparisonPanel } from './features/ui/ArchitectureComparisonPanel';
import { ComponentInspector } from './features/ui/ComponentInspector';
import { EvidencePanel } from './features/ui/EvidencePanel';
import { GuidedDemoPanel } from './features/ui/GuidedDemoPanel';
import { MetricsPanel } from './features/ui/MetricsPanel';
import { ScenarioControls } from './features/ui/ScenarioControls';
import { SiteArchitecturePanel } from './features/ui/SiteArchitecturePanel';
import { SystemStatusPanel } from './features/ui/SystemStatusPanel';
import { ViewModeSelector } from './features/ui/ViewModeSelector';

function App() {
  return (
    <div
      style={{
        width: '100vw',
        height: '100vh',
        position: 'relative',
        overflow: 'hidden',
        background: '#d7dde3',
        fontFamily: "'Inter', system-ui, sans-serif",
      }}
    >
      <TwinScene />

      <div
        style={{
          position: 'absolute',
          left: 16,
          top: 16,
          zIndex: 10,
          display: 'flex',
          gap: 10,
          alignItems: 'flex-start',
          pointerEvents: 'none',
        }}
      >
        <SiteArchitecturePanel />
        <ViewModeSelector />
      </div>

      <div
        style={{
          position: 'absolute',
          left: 16,
          top: 336,
          bottom: 88,
          width: 308,
          zIndex: 10,
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
          overflowY: 'auto',
          pointerEvents: 'none',
        }}
      >
        <GuidedDemoPanel />
        <ScenarioControls />
        <ComponentInspector />
      </div>

      <div
        style={{
          position: 'absolute',
          right: 16,
        top: 92,
        bottom: 88,
        width: 312,
          zIndex: 10,
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
          overflowY: 'auto',
          pointerEvents: 'none',
        }}
      >
        <MetricsPanel />
        <SystemStatusPanel />
        <ArchitectureComparisonPanel />
        <EvidencePanel />
      </div>

      <PlaybackTimeline />
    </div>
  );
}

export default App;
