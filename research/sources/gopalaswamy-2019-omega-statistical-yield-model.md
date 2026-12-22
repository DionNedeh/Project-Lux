---
title: "Tripled Yield in Direct-Drive Laser Fusion through Statistical Modelling"
type: source
source_type: paper
authors: "Gopalaswamy, V., Betti, R., Knauer, J.P. et al. (Laboratory for Laser Energetics, University of Rochester; University of Michigan; Politecnico di Milano; Massachusetts Institute of Technology)"
publisher: "Nature 565 (7741)"
source_date: 2019-01-30
ingested: 2026-12-22
tags:
  - fusion/source
  - fusion/computation
  - fusion/icf
status: stable
confidence: high
related:
  - "[[omega-laser]]"
  - "[[nif]]"
  - "[[direct-and-indirect-drive]]"
  - "[[inertial-confinement]]"
  - "[[areal-density]]"
  - "[[ignition]]"
  - "[[05-inertial-confinement-fusion]]"
  - "[[19-simulation-codes-nuclear-data]]"
  - "[[spears-2025-nif-ignition-prediction]]"
created: 2026-12-22
updated: 2026-12-22
---
This paper reports an experimental campaign on the [[omega-laser|OMEGA]] laser at the University of Rochester in which a statistical model, fitted to earlier shots, was used to choose the next target and laser-pulse designs. Fusion yield rose to about three times the facility's previous record for cryogenic deuterium–tritium targets in [[direct-and-indirect-drive|direct drive]]. The model is a regression, not a neural network. It is held here as an early, experimentally tested case of learning from the gap between simulation and experiment. A later NIF forecast that does the same by different methods is held in [[spears-2025-nif-ignition-prediction]].

## The idea

- OMEGA implosions are designed with LILAC, a one-dimensional radiation-hydrodynamics code. It does not predict measured yields in advance. One reason is that it leaves out three-dimensional imperfections.
- Rather than repair the code first, the authors look for a statistical relationship between what the code outputs and what the experiment measures. The working assumption is that the imperfections the code ignores are mostly the same from shot to shot on a given facility.
- The relationship takes the form of power laws in a few simulated quantities, with coefficients found by Bayesian inference. To design a shot, candidate designs are simulated, the fitted relationship is applied, and the design predicted to perform best is chosen.

## Reported results

- **First test.** A model built from 15 implosions fielded between October 2016 and April 2017 predicted yield from the simulated implosion velocity and stagnating mass. It was tested on four new implosions in July 2017. Three gave yields within 5% of the prediction. The fourth came in 15% low: its target sat 38 µm off centre, against a typical 5 µm.
- **Growing the model.** As shots accumulated, the regression took in more simulated quantities and a measured indicator of asymmetry.
- **The campaign.** The first phase raised yield to about 1.4 × 10¹⁴ fusion reactions at an [[areal-density|areal density]] of 100 mg/cm² (shot 87266). The second phase raised areal density by 60% to 160 mg/cm² at a yield of about 1.6 × 10¹⁴ (shot 90288). The authors describe that as the highest yield to date for direct-drive cryogenic targets, about three times the previous OMEGA record, using 26 to 28 kJ of laser energy.

## Where the evidence stops

- **The NIF number is an extrapolation.** The OMEGA yields are measurements. The figure of about 500 kJ is what the same implosions would produce if scaled hydrodynamically to 1.9 MJ of *symmetric* illumination. The authors call it an upper bound: [[nif|NIF]]'s beams are arranged for indirect drive, and the scaling assumes the same laser-to-capsule coupling and laser–plasma physics at the larger size. By simple arithmetic, 500 kJ from 1.9 MJ is a target gain of about 0.26, well short of [[ignition]].
- **Valid where it was fitted.** The mapping is empirical. It describes one facility and the range of designs in its training shots, and it assumes experiments are reproducible. The July 2017 outlier shows what happens when a random event, such as a target offset, falls outside that assumption.
- **It corrects the code without explaining the error.** The authors say it is not clear whether the code's lack of predictive power comes from inaccurate physics models, incomplete inputs or, most likely, both.
- **Design between shots, not control.** Choices are made from one experiment to the next. Nothing acts during an implosion.

The ladder in [[40-ai-for-fusion-transferable-control|Document 40]] was written for tokamak control. In its terms this is prediction made ahead of the experiment and checked by it, used to steer a campaign.

DOI: **10.1038/s41586-019-0877-0**. Read on 22 December 2026 via the OSTI record (1493448) and the accepted manuscript held there (main text). The manuscript's title is “Tripling the yield in direct-drive laser fusion via predictive statistical modeling”; the published title is used above.
