---
title: "Predicting Fusion Ignition at the National Ignition Facility with Physics-Informed Deep Learning"
type: source
source_type: paper
authors: "Spears, B.K., Brandon, S., Casey, D.T., Field, J.E., Gaffney, J.A., Humbird, K.D., Kritcher, A.L., Kruse, M.K.G., Kur, E., Kustowski, B., Langer, S., Munro, D., Nora, R., Peterson, J.L., Schlossberg, D.J., Springer, P. & Zylstra, A. (Lawrence Livermore National Laboratory; Focused Energy; Pacific Fusion)"
publisher: "Science 389 (6761)"
source_date: 2025-08-14
ingested: 2026-12-22
tags:
  - fusion/source
  - fusion/computation
  - fusion/icf
status: stable
confidence: high
related:
  - "[[nif]]"
  - "[[llnl]]"
  - "[[ignition]]"
  - "[[inertial-confinement]]"
  - "[[q-gain-definitions]]"
  - "[[05-inertial-confinement-fusion]]"
  - "[[19-simulation-codes-nuclear-data]]"
  - "[[40-ai-for-fusion-transferable-control]]"
  - "[[gopalaswamy-2019-omega-statistical-yield-model]]"
created: 2026-12-22
updated: 2026-12-22
---
This paper describes a forecast made before the experiment it concerns. A week before [[nif|NIF]] shot N221204 on 5 December 2022, a model built at [[llnl|Lawrence Livermore National Laboratory]] gave the design a **74% chance** of releasing more fusion energy than the laser delivered. The shot produced 3.15 MJ from 2.05 MJ of laser energy, the first laboratory [[ignition]] by the US National Academies' definition of target gain above 1.

## How the forecast was built

1. **A simulation database.** More than 150,000 two-dimensional runs of the radiation-hydrodynamics code HYDRA, centred on the August 2021 design (shot N210808) and varying eight uncertain inputs. Each run took about 900 CPU-hours on the Trinity supercomputer at Los Alamos.
2. **An emulator.** A deep neural network trained to reproduce HYDRA's outputs across those eight inputs, fast enough to use inside a statistical analysis.
3. **Variability learned from experiments.** Bayesian inference on N210808 and its repeat shots found which input conditions are consistent with seven quantities measured on each shot. The result is a 44-parameter “variability model” of how much real shots scatter around their design.
4. **A step to the new design.** N221204 used a capsule whose outer layer (the ablator) was 6 µm thicker, and 2.05 MJ of laser energy instead of 1.9 MJ. Rather than build a new database, the team ran 57 new simulations and used transfer learning to adapt the emulator.
5. **The prediction.** Passing the variability model through the adapted emulator gives a probability distribution for yield and other measurements, rather than a single number.

## Reported results

- **Probability of ignition:** 0.5% for the N210808 design and 74% for the N221204 design. The abstract states the result as “greater than 70%”.
- **Predicted yield:** a 50% interval of 2 to 7.2 MJ. The measured 3.15 MJ fell in the fourth decile of the predicted distribution.
- **Checks against other shots:** the variability model was fitted only to 1.9 MJ shots and was not updated afterwards. All five 2.05 MJ shots listed in the paper fall inside its 95% interval: one from September 2022, before the forecast, then N221204 itself and three later repeats.
- **Use since:** the authors say the method is now routinely included in planning for high-performance shots, alongside traditional design methods.

## Where the evidence stops

- **A probability cannot be confirmed by one shot.** A 74% forecast leaves roughly one chance in four of falling short. The supporting evidence is the set of five shots inside the predicted interval, and the authors note that, taken one at a time, those shots might suggest a slight overprediction of yield.
- **The forecast is wide.** On yield alone the authors put the range of possible outcomes at roughly 0.1 to 15 MJ; using the correlations between measurements is what narrows it.
- **The adapted emulator is less accurate** than the original (average R² of 0.88 against 0.96). The authors judge that error small beside the uncertainty in the input conditions.
- **One design family at one facility.** The method is presented as general, but the test is the Hybrid-E design series at NIF.
- **Not openly reproducible.** HYDRA and its simulation output fall under US export controls. The relevant experimental data are in the paper's supplement.
- **Two published numbers for the same forecast.** A Lawrence Livermore article dated 21 June 2023 describes the pre-shot odds as “just a shade over 50%”, with a figure caption giving 50.2% for N221204 and 17.3% for N210808. The paper gives 74% and 0.5%. Neither the article nor the main text read here explains the difference, and this note does not try to reconcile them. The peer-reviewed figures are used above.
- **Forecasting, not control.** The model informs design choices between shots. Nothing in it acts during an implosion.
- **Ignition is not net energy.** Target gain compares fusion yield with laser energy on target, not with electricity drawn from the grid. See [[q-gain-definitions]].

The ladder in [[40-ai-for-fusion-transferable-control|Document 40]] was written for tokamak control and does not map cleanly onto this work. The nearest description is prediction made ahead of the event and then scored against experiments (rungs 2 and 3), used to guide design. An earlier and separate case of using statistics to close the gap between a code and experiment, on the OMEGA laser, is held in [[gopalaswamy-2019-omega-statistical-yield-model]].

DOI: **10.1126/science.adm8201**. Read on 22 December 2026 via the OSTI record (2589559) and the accepted manuscript held there: main text and figures, not the full supplement. The publisher's page could not be opened for this read.
