---
title: "DisruptionBench and Complementary New Models for Disruption Prediction"
type: source
source_type: paper
authors: "Spangher, L., Bonotto, M., Arnold, W., Chayapathy, D., Gallingani, T., Spangher, A., Cannarile, F., Bigoni, D., de Marchi, E. & Rea, C."
publisher: "Journal of Fusion Energy 44, 26"
source_date: 2025-05-24
ingested: 2026-12-14
tags:
  - fusion/source
  - fusion/computation
  - fusion/operations
status: stable
confidence: high
related:
  - "[[40-ai-for-fusion-transferable-control]]"
  - "[[17-diagnostics-control-disruption]]"
  - "[[disruption]]"
  - "[[alcator-c-mod]]"
  - "[[diii-d]]"
  - "[[east]]"
  - "[[kates-harbeck-2019-frnn-disruption-prediction]]"
created: 2026-12-14
updated: 2026-12-14
---
DisruptionBench is a shared way to train and score machine-learning [[disruption]] predictors, from a team led by Cristina Rea, with funding from Eni through the MIT Energy Initiative. Its purpose is comparability: before it, papers used different data cuts, warning rules and metrics, so their headline numbers could not be set side by side. (The published title spells it “Complimentary”.)

## How the benchmark is set up

- **Machines:** [[alcator-c-mod|Alcator C-Mod]], [[diii-d|DIII-D]] and [[east|EAST]]. About 10% of discharges end in disruption.
- **Transfer settings:** *zero-shot* (no data from the new machine in training), *few-shot* (20 or fewer new-machine discharges) and *many-shot* (all available new-machine data).
- **Alarm rule:** an alarm fires when predicted disruptivity stays above a high threshold for a set time without dropping below a low threshold. A disruption only counts as caught if the alarm comes early enough to be useful; any alarm on a discharge that does not disrupt counts as a false positive. Data are cut 40 ms before the end of a disruptive pulse, matching the time cited for the mitigation system to act.
- **Scores:** area under the ROC curve (AUC), F2 (which weights missed disruptions more than false alarms), recall and precision.
- **Models:** re-implementations of a random forest and the Hybrid Deep Learner, plus two new models: a continuous convolutional network (CCNN, 2,664 parameters in its best form) and a GPT-2-style transformer.

## Reported results

- With C-Mod as the “new” machine and its own data included, the CCNN reaches an AUC of up to **0.97**.
- The best transfer approach reaches an AUC of **0.83** and F2 of **0.62**. The transformer and the Hybrid Deep Learner beat the CCNN in some transfer cases, so no single model wins everywhere.
- On average, the transformer raised its alarm 110–350 ms before the end of the discharge, the CCNN 90–200 ms, and the random forest and Hybrid Deep Learner 40–60 ms.
- Shortening the transformer's input window noticeably lowered recall, which the authors read as evidence that longer plasma history carries useful information.
- The dataset is public and the benchmark code is open source.

## Where the evidence stops

Everything is offline. Only the case with C-Mod as the new machine was fully evaluated; DIII-D and EAST as targets are future work. The models use global scalar signals only, not profiles or images. The authors call their single disruption-time labelling rule non-physical, note that equilibrium features can be missing, and report correcting a sampling artefact in the original dataset that had inflated performance. The transformer has the highest latency and may overfit at this data size.

DisruptionBench does not show that any predictor is ready for a plant's protection system. Its value is that later claims about disruption prediction can be scored against a common yardstick. In the ladder of [[40-ai-for-fusion-transferable-control|Document 40]] it sits at offline and cross-machine prediction (rungs 2–4).

DOI: **10.1007/s10894-025-00495-2** (open access, CC BY 4.0). Read via Springer and the MIT DSpace record on 14 December 2026.
