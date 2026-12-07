# How to read the research

This site presents work as an independent research program. The project papers in the local Math workspace identify themselves as experimental reports or prototypes; no peer review is claimed here.

## Keep evidence types separate

- A **proof** establishes a statement under its stated assumptions.
- A **correctness check** covers the tested cases and implementation paths. It is not automatically a proof for all inputs.
- A **benchmark** compares specified software, data, configurations, and hardware. It does not predict every workload.
- A **proposal** describes a design or hypothesis that still needs measurement.

An exact inverse transform proves recoverability for that transform. It does not prove that the transformed representation is smaller. A bounded-error decoder must verify the bound, and scientific equivalence may require domain-specific checks beyond the bound.

## Questions that remain open

1. Which predictors consistently help on held-out data after metadata and framing are counted?
2. How do rate, encode/decode work, memory, random access, and robustness trade off on the target workload?
3. Which downstream scientific properties must remain stable for a lossy representation to be useful?
4. Can the result be repeated with independent implementations, sources, and machines?
5. Where do negative controls show that the method should defer to a general-purpose codec?

## Data and scope

This public presentation contains text summaries and small, in-browser teaching examples. It does not bundle the workspace's downloaded datasets, raw medical images, human genomic reads, licensed audio corpora, or local software environments. Source descriptions and reuse terms remain with the respective datasets.
