---
title: "Commonwealth Fusion Systems and Google DeepMind Research Partnership (Announcement)"
type: source
source_type: article
authors: "Google DeepMind; Commonwealth Fusion Systems"
publisher: "Google DeepMind blog and CFS blog"
source_date: 2025-10-16
ingested: 2026-12-14
tags:
  - fusion/source
  - fusion/computation
  - fusion/companies
status: stable
confidence: medium
related:
  - "[[commonwealth-fusion-systems]]"
  - "[[sparc]]"
  - "[[google]]"
  - "[[citrin-2024-torax-differentiable-transport]]"
  - "[[degrave-2022-tcv-magnetic-control-deep-rl]]"
  - "[[40-ai-for-fusion-transferable-control]]"
  - "[[divertor]]"
created: 2026-12-14
updated: 2026-12-14
---
On 16 October 2025, Google DeepMind and [[commonwealth-fusion-systems|Commonwealth Fusion Systems]] (CFS) announced a research partnership to apply AI to running [[sparc|SPARC]], the tokamak CFS is building in Devens, Massachusetts. **This note records an announcement of plans. It reports no results on SPARC.**

## What the two posts say is planned

- **Simulation with TORAX:** DeepMind's post describes using [[citrin-2024-torax-differentiable-transport|TORAX]] to run “millions of virtual experiments before SPARC is even turned on”. The CFS post speaks more generally of AI exploring many ways to operate SPARC and identifying promising configurations.
- **Finding operating paths:** pairing TORAX with reinforcement learning or AlphaEvolve to search for efficient and robust ways to maximise fusion energy.
- **Real-time control:** CFS says AI “could be used as a component within the control system running SPARC”, trained on scenarios and given a high-level goal such as maximising fusion power within machine limits.
- **Heat exhaust:** both posts describe early work on using AI to spread exhaust heat across the [[divertor]].

## What is established, and what is not

- The partnership builds on DeepMind's earlier work with EPFL on reinforcement-learning magnetic control of TCV ([[degrave-2022-tcv-magnetic-control-deep-rl]]), and on TORAX, released as open source in 2024.
- [[google|Google]] is an investor in CFS, as DeepMind's post states. That relationship is worth keeping in view when reading either company's description of the work.
- SPARC's stated aim of being the first magnetic-confinement machine to produce net fusion energy is an aspiration in both posts. Neither gives a date for SPARC operation or for reaching gain; see the [[sparc]] note for the separately reported schedule.
- DeepMind's post says simulation results will need checking against past tokamak data and high-fidelity simulations. It labels its heat-sweeping animation as not representative of an actual SPARC pulse.

In the ladder of [[40-ai-for-fusion-transferable-control|Document 40]], everything here is still at the simulation and planning stage. Treat it as a statement of intent from interested parties until results are published.

Read the Google DeepMind post (“Bringing AI to the next generation of fusion energy”) and the CFS blog post on 14 December 2026.
