---
title: "Detachment Control in KSTAR with Tungsten Divertor"
type: source
source_type: paper
authors: "Gupta, A., Eldon, D., Bang, E., Kwon, K., Lee, H., Leonard, A., Hwang, J., Xu, X., Zhao, M. & Zhu, B. (Oak Ridge Associated Universities; General Atomics; Korea Institute of Fusion Energy; KAIST; Lawrence Livermore National Laboratory)"
publisher: "arXiv:2505.07978 (preprint)"
source_date: 2025-05-12
ingested: 2026-12-22
tags:
  - fusion/source
  - fusion/computation
  - fusion/operations
status: stable
confidence: medium
related:
  - "[[kstar]]"
  - "[[detachment]]"
  - "[[divertor]]"
  - "[[tungsten-pfc]]"
  - "[[llnl]]"
  - "[[17-diagnostics-control-disruption]]"
  - "[[19-simulation-codes-nuclear-data]]"
  - "[[40-ai-for-fusion-transferable-control]]"
  - "[[kim-2024-ml-adaptive-rmp-elm-suppression]]"
created: 2026-12-22
updated: 2026-12-22
---
A preprint reporting two ways of controlling divertor [[detachment]] on [[kstar|KSTAR]] after its change to a [[tungsten-pfc|tungsten]] divertor. One controller uses probes set into the divertor. The other is, by the authors' account, the first time a machine-learning surrogate of an edge-plasma code has been placed inside a detachment feedback loop on a tokamak. The first followed its target. The second ran in real time but did not hold its target.

## Set-up

- H-mode plasmas in a lower single null shape, with nitrogen puffed as the radiating impurity and a 10-second window in each discharge for the control test.
- **Probe-based controller.** The controlled quantity is the *attachment fraction*: the ion saturation current measured by Langmuir probes in the divertor, divided by a model's value for a fully attached plasma. The same method had already been shown on KSTAR's earlier carbon divertor.
- **Surrogate-based controller.** DivControlNN is a neural-network stand-in for the edge code UEDGE, trained on about 70,000 two-dimensional UEDGE simulations of KSTAR. An autoencoder compresses the simulation outputs into a small latent space, and a second network maps five inputs (core density, plasma current, heating power, impurity fraction and a transport scaling factor) to that space. The authors report agreement with UEDGE within 20%. One evaluation takes about 160 microseconds on an ordinary CPU, and it ran on a 1 ms cycle in KSTAR's control system. Its estimate of heat flux at the outer divertor was the controlled quantity.

## Reported results

- **Probe-based controller (shot 35857).** The attachment fraction followed its programmed target to the end of the discharge. Total radiated power stayed below 3.5 MW, about 65% of the injected power, and most of the radiation came from the divertor region rather than the core.
- **Surrogate-based controller (shot 36161).** The model's heat-flux estimate began at a different value from the one seen in the preparation shots. When the controller switched on, the error drove the gas command to its limit and too much nitrogen went in. The plasma overshot into deep detachment, the probe measurements became unreliable after 12 s, radiation from the core rose, and the controller failed to follow the rising target between 13 and 15 s. The authors' comment is that setting targets for an uncalibrated output “is not always deterministic”.

## Where the evidence stops

- **One discharge, first attempt.** The abstract says the experiments demonstrated successful detachment control by two methods. For the surrogate, the results section supports a narrower statement: it ran in real time and drove the gas valve in closed loop, and it did not track its target.
- **Trained for a different machine state.** The surrogate learned from simulations of a carbon divertor with carbon as the only impurity. It was tested on a tungsten divertor with nitrogen seeding, and its output had not been calibrated against measurements.
- **Degraded inputs.** The real-time estimate of impurity fraction did not work and was fed to the model as zero. Part of the heating-power input was a pre-programmed estimate rather than a measurement.
- **Agreement with a code is not agreement with a plasma.** The 20% figure compares the surrogate with UEDGE, not with experiment.
- **Two accounts of the same test.** The surrogate is described in a separate preprint by Zhu and colleagues (arXiv:2502.19654), which shares several authors with this one. Only its abstract was read for this note. That abstract says the prototype “successfully demonstrated detachment control on its first attempt”. The discharge-level account in this paper is more qualified, as set out above. Both are kept here.
- **Preprint.** The manuscript says it was submitted to *Plasma Physics and Controlled Fusion*. The arXiv record showed a single version and no journal reference when read.
- **What the authors plan.** A new simulation database for the tungsten divertor with nitrogen, neon and argon, and tests of noble gases, since nitrogen would form tritiated ammonia in a tritium-fuelled plant.

The motivation is a real constraint: the authors expect that probes of this kind would not survive in a burning-plasma device, so a controller there would need to infer divertor conditions from the few sensors that do. They describe the test as “a stepping stone”.

In the ladder of [[40-ai-for-fusion-transferable-control|Document 40]], this is a simulator-trained model (rung 5) given bounded live authority (rung 7) for one discharge, without meeting its control objective. As far as this source shows, statements that learned surrogates are in use inside detachment control loops rest on this first test.

arXiv: **2505.07978** (version 1, 12 May 2025; CC BY-SA 4.0). Read in full on arXiv on 22 December 2026.
