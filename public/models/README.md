Asset contract for the datacenter digital twin
==============================================

Place production GLB/GLTF models in this folder with these exact names:

- server-rack.glb
- pump-skid.glb
- cdu-heat-exchanger.glb
- cooling-tower.glb
- dry-cooler.glb
- radiative-panel-array.glb
- valve-manifold.glb

The app checks for these files at runtime. When a model is missing, it renders a proportional engineering fallback with the same component API and approximate scale. This keeps the scene useful while allowing the placeholders to be replaced without changing React components.

Recommended asset scale:

- 1 Three.js unit = 1 meter
- Server rack: about 0.6 m wide, 1.1 m deep, 2.2 m tall
- Pump skid: about 2.0 m wide, 1.2 m deep, 1.2 m tall
- CDU / heat exchanger: about 1.8 m wide, 1.1 m deep, 2.0 m tall
- Cooling tower or dry cooler: 2.5-4.5 m wide depending on architecture
- Radiative panel array: modules at 10-25 degree tilt
- Valve manifold: visible valves, flanges, pressure gauges, and connection points

Keep origins at the equipment base center where possible.
