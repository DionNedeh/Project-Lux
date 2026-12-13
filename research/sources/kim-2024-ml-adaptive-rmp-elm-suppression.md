---
title: "Highest Fusion Performance without Harmful Edge Energy Bursts in Tokamak"
type: source
source_type: paper
authors: "Kim, S.K., Shousha, R., Yang, S.M. et al. (24 authors; Princeton Plasma Physics Laboratory, Princeton University, Korea Institute of Fusion Energy, General Atomics and others)"
publisher: "Nature Communications 15, 3990"
source_date: 2024-05-11
ingested: 2026-12-13
tags:
  - fusion/source
  - fusion/computation
  - fusion/operations
status: stable
confidence: high
related:
  - "[[40-ai-for-fusion-transferable-control]]"
  - "[[17-diagnostics-control-disruption]]"
  - "[[elm]]"
  - "[[pedestal]]"
  - "[[kstar]]"
  - "[[diii-d]]"
  - "[[h-mode]]"
created: 2026-12-13
updated: 2026-12-13
---
Kim and colleagues combined adaptive control of resonant magnetic perturbations (RMPs) with a fast machine-learning surrogate to suppress [[elm|edge-localised modes]] while recovering much of the confinement that RMPs usually cost. The method ran on both [[kstar|KSTAR]] and [[diii-d|DIII-D]].

## What was done

- **Surrogate:** ML-3D, a multilayer perceptron trained on results of the physics code GPEC for **8,490 KSTAR equilibria** (reported test R² of 0.91). It updates the 3D-coil settings every **1 ms**, fast enough to run inside the adaptive RMP optimiser on KSTAR.
- **Control idea:** apply only as much 3D field as ELM suppression needs, and adjust it as the plasma changes. RMPs degrade the [[pedestal]], so a smaller field recovers confinement.
- **Figure of merit:** G = βN·H89/q95², which the authors describe as normalised fusion performance.

## Reported results

- On DIII-D (190736), G rose from 0.18 to 0.33 (83% above the standard RMP-suppressed state), and H89 from 1.45 to 2.05.
- On KSTAR (31873), with no pre-programmed 3D waveforms, the optimiser was triggered at 4.5 s and reached ELM suppression at 6.2 s, with G rising about 60%.
- The headline gain is given as up to 90% in the introduction and over 80% in the results; the figures quoted above are the shot-level values.

## Where the evidence stops

ELMs reappear briefly while the field amplitude is being optimised. On some shots the 3D waveform shape was preset and only its amplitude was adjusted in real time. Sawtooth-triggered ELMs limited gains in one DIII-D shot, and KSTAR's 3D-coil current limits restricted the optimisation. The approach depends on detecting ELMs as they happen; the authors propose precursor-based control as future work. Reactors may need low-n perturbations that were not the main case tested.

This is bounded live control with a learned surrogate in the loop, on two machines. It improves a normalised performance figure inside a controlled experiment; it says nothing directly about plant-level energy balance. For KSTAR, it is a verified example of the machine-learning control work done there with Princeton and PPPL.

DOI: **10.1038/s41467-024-48415-w** (open access). Read via arXiv (2405.05452) and PubMed Central (PMC11088687) on 13 December 2026.
