---
title: "Enabling Integrated AI Control on DIII-D: A Control System Design with State-of-the-Art Experiments"
type: source
source_type: paper
authors: "Rothstein, A., Farre-Kaga, H. J., Butt, J., Shousha, R., Erickson, K., Wakatsuki, T., Steiner, P., Kim, S. K., Jalalvand, A. & Kolemen, E. (Princeton University; Princeton Plasma Physics Laboratory; National Institutes for Quantum and Radiological Science and Technology)"
publisher: "Nuclear Fusion 66, 076050"
source_date: 2026-07-02
ingested: 2026-12-30
tags:
  - fusion/source
  - fusion/computation
  - fusion/operations
status: stable
confidence: high
related:
  - "[[diii-d]]"
  - "[[17-diagnostics-control-disruption]]"
  - "[[40-ai-for-fusion-transferable-control]]"
  - "[[seo-2024-diii-d-tearing-avoidance-rl]]"
  - "[[degrave-2022-tcv-magnetic-control-deep-rl]]"
  - "[[disruption]]"
  - "[[elm]]"
  - "[[alfven-eigenmodes]]"
created: 2026-12-30
updated: 2026-12-30
---
A methods paper describing **PACMAN** (Prediction And Control using MAchiNe learning), a shared real-time framework for putting machine-learning predictors and controllers into the [[diii-d|DIII-D]] plasma control system. The paper reports that the framework was used in live DIII-D experiments. It is not a plant controller, and it is not a result on SPARC or ITER.

## What the framework is

PACMAN sits as a high-level controller. It reads processed diagnostic data, runs models, lets controllers turn those outputs into actuator requests, then clips the requests to machine limits before they go to heating, gas and related actuators.

- Models inside one shot cannot talk to each other; controllers cannot talk to each other. The authors chose that split so a later version could run models in parallel, and so conflicting actuator requests are caught before they reach hardware.
- If an input or model reports an error, the affected controller sends no new command. Lower-level actuators then keep the last valid request.
- The design target is a cycle time between about 1 ms and 50 ms. The authors say PACMAN is the wrong tool for vertical displacement events, which can grow on sub-millisecond timescales.
- The DIII-D plasma-control-system code itself is available only to DIII-D users. The paper says PACMAN source is in that repository.

## Five experiments described in the paper

| Application | What ran | Cycle-time notes in the paper |
|---|---|---|
| Reinforcement-learning controller | Follow a target and excite internal transport barriers; heating commands decided by the learned model, inside hard actuator limits | Trained for a 50 ms cycle; model about 0.8 ms |
| Tearing-mode controller | A real-time tearing-mode predictor steers electron-cyclotron mirrors | Target inference under 10 ms |
| ELM predictor | Predicts sporadic ELMs in wide-pedestal quiescent H-mode; outputs a probability, not an actuator command | Model about 0.2 ms; 2 ms cycle |
| Alfvén-eigenmode controller | Detects selected eigenmodes from electron-cyclotron emission and adjusts neutral-beam power | About 5 ms cycle |
| Latent-space model-predictive control | Tracks density and rotation profiles with beams, electron-cyclotron heating and gas | Encoder about 4 ms; solver up to 10 ms; 20 ms cycle |

The paper also says four further PACMAN deployments are described elsewhere: a divertor-detachment controller, a reinforcement-learning tearing-mode controller, a finite-state profile controller, and an earlier reinforcement-learning controller.

## Where the evidence stops

- **This paper is about the plumbing.** Several of the five applications point to companion papers for the full control results. The tearing-mode section, for example, tells the reader to look to Rothstein et al. and Farre-Kaga et al. for the model and the control outcome.
- **One machine.** Every experiment is on DIII-D. Nothing here shows the same framework running on another tokamak.
- **Bounded live control, not plant control.** In the ladder of [[40-ai-for-fusion-transferable-control|Document 40]], the described controllers issue actuator commands inside DIII-D’s existing protection and operator limits. That is rung 7 for those experiments, not integrated plant control.
- **Human operators remain in the loop.** The authors treat cycle-time scheduling, actuator clamps and operator enable/disable as part of safe use. A missed cycle can delay a command by one cycle.
- **Not a burning plasma.** DIII-D is not a D-T burning-plasma device. Success on these shots does not show that the same models would hold in SPARC or ITER conditions.

The paper’s own summary is that PACMAN is a testing environment for novel models and controllers on DIII-D, with multi-threading and new diagnostics left as future work.

DOI: **10.1088/1741-4326/ae7f9d** (open access, CC BY 4.0). Received 5 March 2026, accepted 19 June 2026, published 2 July 2026. Read in full on the publisher’s site on 30 December 2026.
