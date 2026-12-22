---
title: "Detachment"
type: concept
domain: engineering
tags:
  - fusion/concept
  - fusion/engineering
  - fusion/physics
status: stable
confidence: high
related:
  - "[[divertor]]"
  - "[[super-x-divertor]]"
  - "[[burn-control]]"
  - "[[iter]]"
  - "[[09-engineering-challenges]]"
  - "[[kstar]]"
  - "[[gupta-2025-kstar-detachment-control-surrogate]]"
created: 2026-08-26
updated: 2026-12-22
---
The only known method for making a reactor [[divertor]] survivable.

**Deliberately radiate the exhaust power away in the divertor volume before it reaches a surface**, by seeding impurities (nitrogen, neon, argon) and operating at high neutral density. Plasma-neutral interactions then remove power, momentum and particles simultaneously, and the ion flux to the target collapses.

## The structural tension

> The core must be **hot and clean**. The divertor must be **cold and dirty**. They are separated by perhaps a metre.

Whether a detached divertor is compatible with a high-performance [[burning-plasma]] core at reactor scale is **genuinely unresolved**, and it is on [[iter]]'s critical question list.

The same tension recurs elsewhere: [[pedestal|Super H-mode]] may not be compatible with reactor densities and detachment; impurity seeding that protects the divertor also dilutes and cools the core; and [[burn-control]] must be maintained through all of it.

A latent-space surrogate of an edge simulation code has had a first test inside a real-time detachment control loop, on [[kstar|KSTAR]]. It ran fast enough and drove the gas valve, but did not hold its target; a probe-based controller in the same campaign did ([[gupta-2025-kstar-detachment-control-surrogate]], a 2025 preprint). This is an early experiment, not established practice.
