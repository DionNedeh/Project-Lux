---
title: "TORAX: A Fast and Differentiable Tokamak Transport Simulator in JAX"
type: source
source_type: paper
authors: "Citrin, J., Goodfellow, I., Raju, A., Chen, J. et al. (14 authors; Google DeepMind)"
publisher: "arXiv:2406.06718 (preprint)"
source_date: 2024-06-10
ingested: 2026-12-14
tags:
  - fusion/source
  - fusion/computation
status: stable
confidence: high
related:
  - "[[19-simulation-codes-nuclear-data]]"
  - "[[40-ai-for-fusion-transferable-control]]"
  - "[[tokamak]]"
  - "[[iter]]"
  - "[[bootstrap-current]]"
  - "[[cfs-deepmind-sparc-partnership-2025]]"
created: 2026-12-14
updated: 2026-12-14
---
TORAX is an open-source code from Google DeepMind that simulates how heat, particles and current move across the core of a [[tokamak]] over a pulse. It solves the standard one-dimensional transport equations for ion heat, electron heat, electron density and current diffusion. What sets it apart is that it is written in JAX, so it compiles to fast machine code and can compute its own derivatives automatically.

## What is in it

- **Transport model:** options include a simple critical-gradient model and QLKNN10D, a neural-network stand-in for the QuaLiKiz turbulence model. Bringing a learned surrogate into an integrated simulator is the design intent.
- **Other physics:** ion–electron heat exchange, fusion and Ohmic power, simple heating and particle sources, and the Sauter model for [[bootstrap-current|bootstrap current]]. The pedestal is imitated with an adaptive source term rather than modelled physically.
- **Geometry:** read from precomputed CHEASE equilibrium files, or a simple circular model.
- **Solvers:** derivatives from JAX feed Newton–Raphson and predictor–corrector solvers.

## Reported verification and speed

- **Against RAPTOR, an established code:** for a steady ITER-like L-mode case (11.5 MA, 50 MW), profiles agree to about **1%**, with transient temperature differences up to about 2.5%. For a 300 s dynamic ITER L-mode pulse with ramp-up, flat-top and ramp-down, differences in electron and ion temperature stay **below 5%**.
- **Speed:** an 80 s ITER ramp-up ran in **6.5–22 s** after 4.5–15.6 s of compilation, depending on solver, on a 48-core node. The authors describe this as faster than real time. The paper gives no RAPTOR timing to compare.

## Where the evidence stops

This is a code-verification paper, not a validation against experiments: TORAX is compared with another simulator, not with measured plasmas. The version read lists many missing pieces: one main ion and one impurity only, no momentum transport, no dedicated heating or current-drive physics, no radiation models, no MHD events such as sawteeth or tearing modes, and fixed rather than time-evolving geometry. Differentiating through an entire simulation in one step is not yet possible. The authors note QLKNN10D is not validated for the L-mode edge.

TORAX matters for Lux because fast, differentiable simulators are what make simulation-trained control and large scenario searches practical; see [[40-ai-for-fusion-transferable-control|Document 40]] and [[19-simulation-codes-nuclear-data|Document 19]]. Its intended use on [[sparc|SPARC]] is described in [[cfs-deepmind-sparc-partnership-2025]].

Preprint first posted 10 June 2024; this note is based on version 3. A version 4 was posted on 9 July 2026 and was not reviewed here. Read on arXiv on 14 December 2026. Code: github.com/google-deepmind/torax.
