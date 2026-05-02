# sCO₂ Digital Twin MVP

An elite engineering-grade interactive digital twin for supercritical CO₂ datacenter cooling simulation, built on **Step 17.6 real aggregate benchmark data**.

## How to Run

```bash
cd sco2-datacenter-twin
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

---

## What is Real vs. Derived

### Real (from Step 17.6 benchmark)
| Field | Status |
|-------|--------|
| Benchmark status | **WARN** |
| Total hourly records | **516,120** |
| Site count | **6 public sites** |
| Architecture count | **10** |
| PUE aggregates | **Real aggregate rows** (Phoenix + Houston seeded in `src/data/benchmarkSeed.ts`) |
| Water / thermal / pressure violation hour counts | **Real aggregate values** |
| sCO₂ fixture PUE ≈ 4055 | **Real benchmark output** (compressor failure regime under current model) |

### Derived / Interpolated (not real hourly telemetry)
| Field | Derivation Method |
|-------|-------------------|
| 96-frame playback per scenario | Sinusoidal daily oscillation around aggregate PUE + IT load |
| Per-frame water rate | Annual total ÷ 8760h, with minor oscillation |
| Per-frame warning count | Proportional to aggregate warning count |
| Thermal/pressure violation flags | Derived from ratio of violation hours to total hours |
| Scenario stress overlays | Proxy state modifications only — not validated recomputation |

**Label on all UI panels:** _"Derived playback from Step 17.6 aggregate benchmark; full hourly export wiring pending."_

---

## Architecture

```
src/
├── data/
│   ├── schema.ts              # TypeScript types: Site, Architecture, BenchmarkRow, TwinFrame, ...
│   ├── sites.ts               # 6 public weather sites
│   ├── architectures.ts       # 10 cooling architectures
│   ├── benchmarkSeed.ts       # Real Step 17.6 aggregate rows (Phoenix + Houston)
│   ├── playbackInterpolation.ts # 96-frame derived playback generator
│   └── claimBoundaries.ts     # Allowed vs. blocked claims
├── store/
│   └── useTwinStore.ts        # Zustand state: site, arch, scenario, playback
├── components/
│   ├── scene/
│   │   ├── TwinScene.tsx      # R3F Canvas entry point
│   │   ├── DatacenterRoom.tsx # Room geometry, floor, walls, cable trays
│   │   ├── RackGrid.tsx       # Rack rows with heat intensity overlay
│   │   ├── HeroRack.tsx       # Detailed hero rack: chip, manifold, pump, CDU
│   │   └── CoolingPathways.tsx# Animated pipes + flow particles per architecture
│   └── ui/
│       ├── TopNav.tsx         # Site + architecture selectors
│       ├── MetricsPanel.tsx   # PUE, IT load, water, warnings (with failure-cap)
│       ├── WarningPanel.tsx   # Component state + active warnings
│       ├── ScenarioControls.tsx # Stress scenario toggles
│       ├── PlaybackTimeline.tsx # 96-frame scrubber + auto-play
│       └── EvidenceDrawer.tsx  # Claim boundaries + benchmark source evidence
```

---

## Claim Boundaries

### ✅ Allowed
- Physical benchmark under six public weather sites
- Reduced-order energy/PUE/WUE/water comparison
- Representative public Google workload (1 MW IT)
- Exploratory radiative-assisted runs with WARN flags
- Baseline vs sCO₂ model comparison under stated assumptions

### 🚫 Blocked
- Real economics, cost savings, tariff optimization
- Demand charge savings, carbon reduction claims
- Validated radiative cooling performance
- Deployment feasibility or pressure-system safety certification
- Northstar or private site claims
- Exact vendor / Cerebras specific claims

---

## Scenario Stress Controls

All six failure mode controls are labeled **"scenario stress controls, not validated recomputation"** in the UI. They modify visualization proxy states only:

| Scenario | Proxy Effect |
|----------|-------------|
| Cooling Off | PUE +1.5, thermal + pressure violations active |
| Heatwave | PUE +0.2, water rate ×1.5, thermal flags |
| Humid Stress | Elevated warning count |
| Pump Degradation | Pressure violation active |
| Rejection Bottleneck | Heat rejection unit in warning |
| Load Spike | IT load ×1.8× for hours 24–48 |

---

## sCO₂ Fixture Display

sCO₂ fixture architectures report PUE ≈ 4055 in the Step 17.6 benchmark due to compressor failure conditions under current model parameters. The UI handles this gracefully:

- Chart display: capped with **"FAILURE REGIME"** badge
- Raw numeric value shown in details panel
- Red pressure + pump warnings throughout playback
- Compressor block glows amber/red in 3D scene
