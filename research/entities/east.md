---
title: "EAST"
type: entity
entity_type: machine
country: "China"
status_detail: operating
operator: "[[asipp]]"
major_radius_m: 1.85
toroidal_field_t: 3.5
since: 2006
tags:
  - fusion/entity
  - fusion/machines
status: stable
confidence: high
related:
  - "[[spangher-2025-disruptionbench]]"
  - "[[zheng-2023-jtext-east-disruption-transfer-learning]]"
  - "[[h-mode]]"
  - "[[greenwald-density-limit]]"
  - "[[best-tokamak]]"
  - "[[08-national-programs]]"
created: 2026-08-26
updated: 2026-12-22
---
The Experimental Advanced Superconducting Tokamak at [[asipp]], Hefei. **The world's long-pulse leader.**

EAST's mission is **duration, not power**. It runs deuterium only and produces negligible fusion energy; it exists to answer whether a plasma can be held in [[h-mode]] for the timescales a power plant needs.

## Records

- **1,066 seconds of steady-state H-mode** (January 2025) — beating its own 403 s from 2023, and crossing the symbolically important 1,000-second mark
- 1,056 s of long-pulse plasma (2021)

## The January 2026 result

EAST reported experimental confirmation of a **"density-free region"** — evidence for a route past the [[greenwald-density-limit]], providing physical grounds for high-density operation of magnetic confinement devices.

If it generalises, it relaxes one of the tokamak's fundamental operational constraints, and it matters directly for reactor design because reactors want high density. As of August 2026 it is a single-machine result awaiting replication.

EAST's H-mode work feeds directly into [[iter]] and China's own [[best-tokamak]] and CFETR.

## As a test of cross-machine prediction

EAST's discharge archive has been used as the target for disruption predictors trained elsewhere. One study adapted a predictor from the much smaller J-TEXT tokamak using 20 EAST discharges and tested it on stored EAST data ([[zheng-2023-jtext-east-disruption-transfer-learning]]). EAST data are also part of the DisruptionBench benchmark ([[spangher-2025-disruptionbench]]).
