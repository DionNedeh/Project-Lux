---
title: "Predicting Disruptive Instabilities in Controlled Fusion Plasmas through Deep Learning"
type: source
source_type: paper
authors: "Kates-Harbeck, J., Svyatkovskiy, A. & Tang, W. (Harvard University, Princeton University, Princeton Plasma Physics Laboratory)"
publisher: "Nature 568, 526"
source_date: 2019-04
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
  - "[[disruption]]"
  - "[[jet]]"
  - "[[diii-d]]"
  - "[[iter]]"
  - "[[tokamak-agnostic-elm-crossref-metadata-2026]]"
created: 2026-12-13
updated: 2026-12-13
---
This paper introduced the **Fusion Recurrent Neural Network (FRNN)**, a deep-learning [[disruption]] predictor that combines convolutional layers for radial profiles with recurrent (LSTM) layers for time series. Its central claim is about transfer: a predictor trained on one machine keeps useful skill on another.

## Data and target

- About 2 TB of data from [[jet|JET]] and [[diii-d|DIII-D]]. The DIII-D training set held 1,734 shots (407 disruptive); the JET carbon-wall training set held 2,894 shots (215 disruptive); the JET ITER-like-wall test set held 1,191 shots (174 disruptive).
- Performance is scored at a **30 ms warning time**, which the authors cite as current guidance for the minimum warning needed to mitigate a disruption on [[iter|ITER]].
- Baselines were classical machine-learning models (support vector machines, multilayer perceptrons, random forests and gradient-boosted trees) using hand-engineered features from a 32 ms window.

## Reported results (area under the ROC curve, 30 ms before disruption)

| Train → test | Best classical | FRNN, scalar signals | FRNN, with profiles |
|---|---:|---:|---:|
| DIII-D → DIII-D | 0.937 | 0.890 | 0.922 |
| JET carbon wall → JET ITER-like wall | 0.893 | 0.952 | not reported |
| DIII-D → JET ITER-like wall | 0.616 | 0.817 | 0.836 |
| DIII-D → JET, plus 5 disruptive and 16 non-disruptive JET shots | 0.851 | 0.879 | 0.911 |

On a single machine, classical methods were competitive and slightly better. FRNN's advantage appeared when the wall material or the machine changed.

Training scaled to at least **6,000 GPUs** on the Titan supercomputer at Oak Ridge, and the code was released as open source.

## Where the evidence stops

All results are offline. The authors state that “only a closed-loop implementation during live experimental operation” can give definitive evidence of a predictor's merit, and they report no real-time deployment. Profile data were sparse (every 20 ms on DIII-D and 50 ms on JET) and often poorly reconstructed. Shots ended by disruption-mitigation systems make labels ambiguous. The data themselves require permission from EUROfusion and General Atomics.

In the ladder of [[40-ai-for-fusion-transferable-control|Document 40]], this is cross-machine offline prediction (rung 4), and an early marker for the transfer problem the 2025–26 work is still addressing.

DOI: **10.1038/s41586-019-1116-4**. Read via the accepted manuscript on OSTI (record 1507546) on 13 December 2026.
