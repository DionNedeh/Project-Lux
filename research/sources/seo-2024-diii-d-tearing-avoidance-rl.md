---
title: "Avoiding Fusion Plasma Tearing Instability with Deep Reinforcement Learning"
type: source
source_type: paper
authors: "Seo, J., Kim, S., Jalalvand, A., Conlin, R., Rothstein, A., Abbate, J., Erickson, K., Wai, J., Shousha, R. & Kolemen, E. (Princeton University, Princeton Plasma Physics Laboratory, Chung-Ang University)"
publisher: "Nature 626, 746–751"
source_date: 2024-02-21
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
  - "[[diii-d]]"
  - "[[neoclassical-tearing-mode]]"
  - "[[disruption]]"
  - "[[plasma-beta]]"
  - "[[safety-factor]]"
  - "[[degrave-2022-tcv-magnetic-control-deep-rl]]"
created: 2026-12-13
updated: 2026-12-13
---
Seo and colleagues used reinforcement learning on [[diii-d|DIII-D]] to keep the plasma away from conditions where tearing instabilities grow, rather than suppressing an instability after it appears. The work comes from Princeton University and the Princeton Plasma Physics Laboratory, with US Department of Energy funding and support from the National Research Foundation of Korea. **DeepMind is not among the authors or affiliations.**

## What was done

- **Learned environment:** a deep-neural-network dynamic model, trained on labelled DIII-D data, predicts normalised beta (βN) and a 0–1 “tearability” score **25 ms ahead**. Phases were labelled stable or unstable from the n = 1 magnetic (Mirnov) signal.
- **Controller:** trained with deep deterministic policy gradient (DDPG) inside that learned model, then converted to C to run in DIII-D's plasma control system.
- **Inputs:** five profiles on 33 radial points: electron density, electron temperature, ion rotation, safety factor (as 1/q) and pressure.
- **Actuators:** total neutral-beam power and top plasma triangularity. Other settings held [[safety-factor|q95]] ≈ 3 and beam torque ≤ 1 Nm, conditions resembling the ITER baseline scenario.
- **Objective:** raise βN while keeping tearability under a threshold k. The main demonstration used k = 0.5.

## Reported results

- Under conventional control, a discharge targeting βN = 2.3 (193273) developed a large tearing mode and disrupted. A conservative βN = 1.7 reference (193266) stayed stable.
- With the AI controller at k = 0.5 (193280), tearability stayed just below threshold through the flat top. The authors report lower tearability than 193273 and higher time-integrated performance than 193266.
- Before RL control in the campaign, every shot except 193266 disrupted. With RL control, two shots disrupted: one at k = 0.2, where beam power hit a lower bound not modelled in training, and one where a separate loss of current control raised q95.
- Checked against 1,000 sampled states from the database, the policy reduced tearability in **98.6%** of unstable phases and raised βN in **90.7%** of stable phases.

## Where the evidence stops

The authors call this a proof of concept. The dynamic model is a black box that cannot say why a state is unstable. The authors estimate that a 10% error in electron temperature gives about 10% tearability uncertainty, and a 10% density error about 20%. DIII-D's sensors and actuators differ from ITER's and a reactor's. Only the ITER-baseline-like regime was tested, not hybrid or fully non-inductive scenarios.

The result shows live avoidance of one instability class for a single pulse type, a bounded-control result in the sense of [[40-ai-for-fusion-transferable-control|Document 40]]. It does not show general disruption avoidance or reactor-grade reliability.

DOI: **10.1038/s41586-024-07024-9** (open access, CC BY 4.0). Read via Nature and PubMed Central (PMC10881383) on 13 December 2026.
