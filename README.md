# SEVAGRAHA — 3D Interactive Web Platform (`4ALL Solutions`)

**One Nation, One Application — 4ALL Solutions**

An interactive 3D WebGL showcase and architectural explorer for **Sevagraha**, synthesizing [Sevagraha Concept Note v1.1](file:///C:/Users/Hello/Downloads/Sevagraha%20Concept%20Note%20v1.1.docx) with the founder's expanded **Sevartha / Lokartha / LOKESHAN / DIGIPIN** vision.

## Key 3D & Interactive Features

- **Gokyo-Inspired 3D GLSL Terrain & 12 Base Camps (`SevagrahaTerrainCanvas.tsx`)**: Real-time procedural 3D mountain/valley topography with custom GLSL elevation shaders, luminous LOKESHAN/DIGIPIN contour isolines, a live **Dawn-to-Twilight sun cycle**, **12 Bhandar Base Camp beacons**, and an animated **3D Vayu-4ALL Aerial Craft** flying along a smooth spline connecting all 12 camps (`Camp Orbit`, `Follow Craft`, and `Summit View` camera modes).
- **3D Sacred Mandala Constellation (`SevagrahaUniverseCanvas.tsx`)**: Toggleable WebGL constellation with `UnrealBloomPass` post-processing, custom Fresnel GLSL aura shader, bespoke hologram emblem, and 1,800 bi-directional particles.
- **4ALL World Ontology & 3D Dual Engine (`WorldFrameworkSection.tsx` + `DualEngineCanvas.tsx`)**: Interactive 3D torus-knot reactor illustrating Individuals & Institutions $\rightarrow$ Offer/Require $\rightarrow$ Product/Service $\rightarrow$ **Sevartha (CIISR)** vs. **Lokartha (C-Commerce + IT Services)** and the **Bot + Human Trust Buffer**.
- **Ambient Web Audio Soundscape (`ambientSound.ts`)**: Opt-in tanpura-inspired harmonic drone and waypoint chimes.
- **12 Bhandars Explorer (`BhandarExplorerSection.tsx`)**: Synchronized deep-dive inspector for all 12 Bhandars (*Yojan, Udyam, Udyog, Pashu, Jan, Krishi, Arogya, Vidya, Nyaya, Vitta, Sanskriti, Seva*) including integrations, statutory safeguards, and **Listed vs. Sevagraha Certified** preview.
- **LOKESHAN + DIGIPIN 3D Globe (`LokeshanSection.tsx` + `LokeshanGlobeCanvas.tsx`)**: Interactive 3D geodesic lattice with animated arcs linking **Hamlets/Thandas, Sub-wards, Gram Panchayats, Assembly Constituencies, Talukas, Districts, States, and Global Diaspora chapters**, paired with the 5 segmentation silos (with **Culture** replacing **Caste**).
- **Governance & Compliance (`TrustGovernanceSection.tsx`)**: Independent **Judicial Outflow Panel** (retired High/Supreme Court judges), Levels 1–3 verification, Guardian & Supervised Minors (Phase 2), DPDP Act 2023 / IT Rules 2021 / RBI PA / GIGW 3.0 compliance, and Phase 1–2 roadmap.
- **4ALL Live Routing Simulator (`MatcherSimulatorModal.tsx`)** + **Bhashini Multilingual Switcher** (`English`, `हिन्दी`, `ಕನ್ನಡ`).

## Run Locally

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```
