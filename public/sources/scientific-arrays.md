# Scientific arrays: study note

**Original sources:** `research/README.md` and `research/TECHNICAL_PAPER.md` in the Math workspace. The technical paper is labeled a local experimental report and is not peer reviewed.

## Study design

The frozen evaluation contains 91 sampled arrays (105.81 MB) across 12 scientific domains, with 2,225 measured codec rows. It compares byte-exact reconstruction methods and bounded-error methods on a common per-array absolute-error target. The lossless and bounded-error tracks use different comparisons and should not be combined.

## Result snapshot

For lossless coding, the reported high-compression/fast-decoding MathProfile used 9.54 weighted bits per value on the sample. Its paired median size was 6.33% below Blosc2 bitshuffle plus Zstandard, with slower median timing; the result did not show a 30% size gain over the strongest tested general lossless baseline.

For the bounded-error comparison, the tested MathProfile used 3.35 weighted bits per value while SZ3 used 2.29. The MathProfile was smaller than ZFP accuracy on the paired sample and larger than SZ3. Those results are tied to the selected arrays, tolerance, methods, software, and run conditions.

## Interpretation limits

The sample does not provide mesh connectivity for every irregular-grid field, solver checkpoints, conservation weights, or downstream validation. Generic reconstruction metrics do not establish physical, clinical, or simulation equivalence. One SPERR call failed and was excluded; MGARD was unavailable in the local Windows environment. Machine load affected timings.

## Mathematical idea

The study separates reversible transforms from coding. For an integer vector, a finite-difference transform is exactly invertible. That identity does not predict whether the residuals are cheaper to encode. Framing, metadata, transform cost, and the baseline all count.
