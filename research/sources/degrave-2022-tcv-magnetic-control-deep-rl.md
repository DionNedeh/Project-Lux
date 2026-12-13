---
title: "Magnetic Control of Tokamak Plasmas through Deep Reinforcement Learning"
type: source
source_type: paper
authors: "Degrave, J., Felici, F., Buchli, J. et al. (31 authors; DeepMind and Swiss Plasma Center, EPFL)"
publisher: "Nature 602, 414–419"
source_date: 2022-02-16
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
  - "[[tcv]]"
  - "[[tcv-predict-first-rampdown-2025]]"
  - "[[hl3-data-driven-rl-control-2025]]"
  - "[[negative-triangularity]]"
  - "[[h-mode]]"
  - "[[disruption]]"
created: 2026-12-13
updated: 2026-12-13
---
Degrave and colleagues trained a single neural-network policy entirely in simulation and ran it on the [[tcv|TCV]] tokamak to control plasma current, position and shape through all **19 TCV control coils**. The authors describe the transfer as “zero-shot”: the policy weights were not tuned on the machine after training.

## What was done

- **Simulator:** FGE, a free-boundary plasma-evolution model, chosen as accurate enough to learn from and cheap enough to run at scale. LIUQE equilibrium reconstruction was used afterwards to analyse the shots, not inside the control loop.
- **Learning method:** maximum a posteriori policy optimisation (MPO), an actor–critic method. The deployed actor is a four-layer feedforward network (about 266,000 parameters) compiled for real-time control at **10 kHz**. The critic, used only in training, is a recurrent network.
- **Training:** one learner with **5,000 simulator actors** in parallel, generally **1–3 days** per policy.
- **Handover:** an existing controller still handles plasma breakdown and early current ramp-up before the learned policy takes over.

## Configurations run on TCV

| Experiment | Reported target or result | Reported tracking error (RMSE) |
|---|---|---|
| Basic control sequence, 0.1–1.0 s | Current, position, elongation and X-point control | Current 0.62 kA; shape 0.75 cm |
| Highly elongated plasma | Elongation 1.9 | Current 1.2 kA; shape 1.6 cm |
| ITER-like shape with neutral-beam heating | Entered [[h-mode]]; βp rose to 1.12 | Current 2.6 kA; shape 1.4 cm |
| [[negative-triangularity\|Negative triangularity]] | Diverted, triangularity −0.8 | Current 3.5 kA; shape 1.3 cm |
| Snowflake divertor | X-point separation driven from 34 cm to 6.6 cm | X-point 3.7 cm |
| “Droplets” | Two separate plasmas held for the full 200 ms control window | Not given |

## Where the evidence stops

The authors note steady-state errors in some quantities, such as elongation, which they partly attribute to the feedforward policy. The simulator represents some operating regions poorly, so training used region avoidance and termination conditions. The droplet simulations assume a pressureless plasma. The controllers avoid disruption criteria in simulation but are **not guaranteed to prevent [[disruption|disruptions]]**, and the authors recommend a separate machine-protection layer. They do not claim performance on other kinds of device, though they argue the method should carry over to other tokamaks with a suitably parameterised simulator.

This is bounded live control on a research tokamak, rung 7 of the evidence ladder in [[40-ai-for-fusion-transferable-control|Document 40]]. It does not show reactor-length pulses, burning-plasma control or any change in fusion gain. Its lasting contribution is methodological: a controller specified by objectives rather than hand-designed loops, trained in simulation and shown to transfer to hardware.

DOI: **10.1038/s41586-021-04301-9** (open access, CC BY 4.0). Read via the PubMed Central copy (PMC8850200) on 13 December 2026.
