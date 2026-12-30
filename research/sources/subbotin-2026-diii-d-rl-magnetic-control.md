---
title: "Demonstration of Reconstruction-Free Static Magnetic Control of DIII-D Plasma with Deep Reinforcement Learning"
type: source
source_type: paper
authors: "Subbotin, G. F., Sorokin, D. I., Nurgaliev, M. R., Granovskiy, A. A., Kharitonov, I. P., Adishchev, E. V., Khairutdinov, E. N., Clark, R., Shen, H., Choi, W. et al. (Next Step Fusion; University of California San Diego; General Atomics)"
publisher: "Nuclear Fusion 66, 026040"
source_date: 2026-01-21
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
  - "[[degrave-2022-tcv-magnetic-control-deep-rl]]"
  - "[[rothstein-2026-pacman-diii-d]]"
created: 2026-12-30
updated: 2026-12-30
---
A peer-reviewed report of reinforcement-learning magnetic control on [[diii-d|DIII-D]]. The controller maps raw magnetic diagnostic signals to shaping-coil commands and replaces the usual isoflux loop that depends on real-time equilibrium reconstruction. It is a live experimental result on one machine, for plasma shape and position, not a fusion-power or plant-control result.

## Method

- Four controllers were trained with Soft Actor-Critic in the NSFsim simulator, then deployed in the DIII-D plasma control system at **4 kHz**.
- The actor sees noisy magnetic probes, flux loops and coil currents. During training the critic also sees privileged information such as the last closed flux surface.
- The agent adjusts **18 shaping coils**. Plasma current is still regulated by a separate proportional controller on the ohmic coils.
- Two training styles were compared. **RL24** let kinetic profiles evolve during each simulated episode. **RL25** held scaled measured profiles fixed within an episode. The authors found RL25 better matched experimental current-density profiles.
- Each controller is tied to a DIII-D patch-panel configuration, because that wiring decides which coils are active.

## Reported results

- On shot **201382**, an RL24 controller held the plasma for a 3-second interval. The 20 kHz vertical-stabilisation loop was switched off at t = 3 s; the authors say control quality stayed consistent to the end of the discharge. The outer boundary moved closer to the first wall, which they attribute to higher pressure and about 15% lower total poloidal-field coil current.
- RL25 controllers did better. Across the reported tests, shape and radial-position errors stayed within **1.5–2.0 cm** and **1 cm**.
- Over 11 shots at 1 MA, using the last 100 ms of RL25 activity, mean shape deviation for one RL25 controller was **less than 1.2 cm** in most cases. Plasma-centre position was within **0.7 cm** of the reference in most cases.
- The clear miss is the **vertical X-point**: errors of up to about **4 cm**, which the authors attribute to current-density profiles that differed between the simulator and the experiment.
- An L-mode-trained controller still held an H-mode plasma, with larger errors until neutral-beam heating was switched off.

## Where the evidence stops

- **One tokamak, selected shots.** The tests are DIII-D discharges, often taking over only part of the shot so other experiments could continue.
- **Shape and position only.** The paper does not report fusion gain, burn control, or divertor heat-flux control.
- **Simulator-trained.** The policy was learned in NSFsim. The authors say advancing this toward a power plant needs faster, more accurate plasma simulation and synthetic diagnostics.
- **Constraint handling is implicit.** Unlike model-predictive control, reinforcement learning does not guarantee hard constraint satisfaction; limits are trained in or penalised.
- **Company authorship.** Several authors are at Next Step Fusion, which also supported the work with the US Department of Energy. That is a collaboration, not an independent replication.

In the ladder of [[40-ai-for-fusion-transferable-control|Document 40]], this is a simulator-trained policy (rung 5) given bounded live authority (rung 7) for magnetic shape control on DIII-D. It sits beside the 2022 TCV result ([[degrave-2022-tcv-magnetic-control-deep-rl]]), on a different machine and with a different control stack.

DOI: **10.1088/1741-4326/ae34c6** (open access, CC BY 4.0). Received 4 June 2025, accepted 7 January 2026, published 21 January 2026. Read in full on the publisher’s site on 30 December 2026.
