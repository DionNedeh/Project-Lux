---
title: "Disruption Prediction for Future Tokamaks Using Parameter-Based Transfer Learning"
type: source
source_type: paper
authors: "Zheng, W., Xue, F., Chen, Z., Chen, D., Guo, B., Shen, C., Ai, X., Wang, N., Zhang, M., Ding, Y., Chen, Z., Yang, Z., Shen, B., Xiao, B. & Pan, Y. (Huazhong University of Science and Technology; Institute of Plasma Physics, Chinese Academy of Sciences; Shenzhen University)"
publisher: "Communications Physics 6, 181"
source_date: 2023-07-17
ingested: 2026-12-22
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
  - "[[east]]"
  - "[[asipp]]"
  - "[[iter]]"
  - "[[kates-harbeck-2019-frnn-disruption-prediction]]"
  - "[[spangher-2025-disruptionbench]]"
created: 2026-12-22
updated: 2026-12-22
---
This paper tests whether a [[disruption]] predictor trained on a small tokamak can be adapted to a larger and very different one using only a handful of the larger machine's discharges. The source machine is J-TEXT at Huazhong University of Science and Technology in Wuhan. The target is [[east|EAST]] in Hefei. Every result is an offline test on archived data.

## The two machines

| | J-TEXT (source) | EAST (target) |
|---|---|---|
| Major and minor radius | 1.05 m and 0.25 m | 1.85 m and 0.45 m |
| Plasma shape | circular, limiter | elongated, divertor |
| Wall | carbon | metal |
| Typical pulse | about 0.8 s | about 10 s |

The authors chose this pair because the gap is wide. Size, shape, wall, pulse length and the usual causes of disruption all differ. They present that as a harder and more relevant test than transfer between similar tokamaks, given how far a reactor such as [[iter|ITER]] will sit from any existing machine.

## Method

- **Model:** a network the authors call the Fusion Feature Extractor. Parallel one-dimensional convolutions read 47 diagnostic channels, each at a sampling rate suited to that diagnostic, and feed an LSTM layer and a classifier.
- **Source training:** J-TEXT discharges from 2017 and 2018: 494 for training (189 disruptive), 140 for validation and 220 for testing. On the J-TEXT test set the model caught 92.73% of disruptions inside its useful warning window.
- **Transfer:** the convolution layers are kept fixed, and only the LSTM and classifier are retrained on **20 EAST discharges (10 disruptive)** drawn from earlier campaigns.
- **Test:** 360 EAST discharges (180 disruptive) from later campaigns, the same set for every case below.
- **Scores:** the *success alarm rate* is the share of disruptions flagged neither too late nor too early (on EAST, between 30 ms and 3 s ahead). The *false alarm rate* is the share of non-disruptive discharges that raise an alarm. *Balanced accuracy* averages the success rate and one minus the false alarm rate.

## Reported results on EAST

| How the predictor was trained | Success alarm rate | False alarm rate | Balanced accuracy |
|---|---:|---:|---:|
| All 1,896 EAST training discharges (355 disruptive), no transfer | 86.11% | 30.00% | 78.06% |
| J-TEXT model fine-tuned on 20 EAST discharges | 83.33% | 40.56% | 71.39% |
| J-TEXT data and the 20 EAST discharges mixed, trained from scratch | 78.89% | 48.89% | 65.00% |
| The 20 EAST discharges alone | 69.44% | 48.89% | 60.28% |
| J-TEXT model applied unchanged | 49.44% | 30.56% | 59.44% |

- Fine-tuning beat every other way of using the same 20 discharges, including simply mixing them into the J-TEXT data.
- Letting the convolution layers change during fine-tuning made results worse. Replacing the LSTM with an untrained one made almost no difference. The authors read this as the convolution layers learning features common to both machines, while the LSTM is tied to J-TEXT's time scales (a resistive time of about 25 ms, against 500 ms or more on EAST).

## Where the evidence stops

- **Offline only.** The paper calls its tests numerical experiments. Nothing ran in a control system and no mitigation system was triggered.
- **“Similar” has a visible gap.** The abstract says the transferred model reaches a similar performance to the one trained on about 1,900 EAST discharges. In the table it trails by nearly seven points of balanced accuracy and raises false alarms on 40.56% of non-disruptive discharges, against 30.00%. The full-data model itself flags three clean discharges in ten.
- **Not zero-shot.** Without any EAST data the J-TEXT model catches fewer than half of EAST's disruptions.
- **One pair, one direction.** A single source machine and a single target, with only the flat-top phase of each discharge included.
- **An inconsistency in the paper, preserved here.** The running text gives 67.50% balanced accuracy for the mixed-data case. Table 2 gives 65.00%, which agrees with that row's own success and false alarm rates. This note uses the table.
- **ITER is the motivation, not the test.** No ITER data or simulation is involved. The authors state that the method “still needs further improvement” before it could be applied directly to future tokamaks.
- **Data and code** are available from the corresponding author on request, not published.

In the ladder of [[40-ai-for-fusion-transferable-control|Document 40]], this is offline cross-machine transfer (rung 4). It differs from the approach in [[kates-harbeck-2019-frnn-disruption-prediction]], which mixed a few target-machine discharges into training: here the target data retrains only part of a network already trained elsewhere. [[spangher-2025-disruptionbench|DisruptionBench]] later gave the field a common way to score such few-shot claims.

DOI: **10.1038/s42005-023-01296-9** (open access). Received 2 December 2022, accepted 3 July 2023, published 17 July 2023. Read in full on the publisher's site on 22 December 2026.
