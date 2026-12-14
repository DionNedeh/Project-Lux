---
title: "Plasma Surrogate Modelling Using Fourier Neural Operators"
type: source
source_type: paper
authors: "Gopakumar, V., Pamela, S., Zanisi, L., Li, Z., Gray, A., Brennand, D., Bhatia, N., Stathopoulos, G., Kusner, M., Deisenroth, M.P., Anandkumar, A., JOREK Team & MAST Team (UKAEA, University College London, University of Liverpool, Caltech)"
publisher: "Nuclear Fusion (DOI 10.1088/1741-4326/ad313a); preprint arXiv:2311.05967"
source_date: 2023-11-10
ingested: 2026-12-14
tags:
  - fusion/source
  - fusion/computation
  - fusion/operations
status: stable
confidence: high
related:
  - "[[19-simulation-codes-nuclear-data]]"
  - "[[40-ai-for-fusion-transferable-control]]"
  - "[[ukaea]]"
  - "[[l-h-transition]]"
  - "[[elm]]"
created: 2026-12-14
updated: 2026-12-14
---
Gopakumar and colleagues at the [[ukaea|UK Atomic Energy Authority]] and partner universities trained Fourier neural operators (FNOs), a neural-network family that learns whole solutions to equations rather than single values, to stand in for an expensive plasma simulation and to forecast real camera footage from the MAST tokamak.

## What was done

- **Simulation surrogate:** FNOs were trained on JOREK simulations of plasma “blobs” in a 2D slice, using simplified reduced-MHD models. One model predicts density, electric potential and temperature together. Training sets ranged from 100 to 1,500 simulations.
- **Camera forecasting:** separate FNOs were trained on fast visible-camera video from the MAST tokamak, one camera viewing the central column and one the divertor, at 1.2 ms per frame. Given 10 frames, the model predicts the next 10, about 12 ms ahead, in about 6 ms of computing.

## Reported results

- The authors report a speed-up of **six orders of magnitude** over the numerical solver: each JOREK run takes about 350 core-hours, while the surrogate reaches the 50th time step in about 0.03 s.
- Normalised mean squared errors range from about 10⁻⁵ on the simplest blob case to about 4×10⁻³ on the divertor camera. The paper's text and table give slightly different camera figures.
- On camera data the model reproduces the plasma's overall shape and where heat reaches surfaces, but smooths out fine filaments.

## Where the evidence stops

The simulations are 2D and use simplified physics, not full 3D. Errors build up when the model feeds its own predictions back in, so rollouts were limited to 50 steps, and predictions failed outside the training range. The camera models used shots from a single MAST campaign, did not include control inputs such as coil currents or heating, could not pinpoint the [[l-h-transition|L–H transition]] time, and did not model [[elm|ELMs]]. Real-time monitoring is proposed, not demonstrated.

This is offline prediction with a strong speed result (rung 2 in [[40-ai-for-fusion-transferable-control|Document 40]]). It shows why learned surrogates are attractive inside design and control loops, and how much validation they still need. See also [[19-simulation-codes-nuclear-data|Document 19]].

Published in *Nuclear Fusion* (DOI above); this note is based on arXiv version 2 (18 June 2024), read on 14 December 2026. The journal's volume and article number were not checked.
