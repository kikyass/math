# Time series and network streams: study note

**Original sources:** `time_series_compression/README.md`, `time_series_compression/RESEARCH_PAPER.md`, `network_compression/README.md`, and `network_compression/results/final_benchmark_summary.md` in the Math workspace.

## MOSAIC-TS

MOSAIC-TS is a block-indexed research codec with exact timestamp, missing-marker, and IEEE-754 preservation in lossless mode, plus a separately identified bounded-error mode. Its seven profile names describe configured objectives rather than guaranteed winners. The recorded sample includes seven seeded slices and 224 measurement rows; the highest-compression profile was at least 30% smaller than the best fixed baseline on six of seven slices. At a 1% value-range tolerance, task metrics varied: trend-sign accuracy was as low as 0.572 and recall for the largest 5% of changes was as low as 0.650.

The comparison uses inspectable Python implementations for several comparator algorithms; their timings are not substitutes for optimized upstream implementations. The project explicitly records missing official baselines and the limits of its sample.

## NCP

The Network Compression Protocol study reports 18 full-file and 19 streaming workloads, with exact reconstruction for the counted rows. Aggregate size savings versus raw were 65.6% for full-file and 65.2% for the streaming workload set. The protocols are distinct. In the payload summary, NCP profile 3 saved 65.22% against raw and was smaller than Zstandard 3 on the matched aggregate, while Brotli 11 was smaller still. Random, encrypted, and already-compressed controls show that structure-aware methods need negative controls.

## Limits

The numbers describe different corpora and protocols, not one pooled result. MAWI payloads were unavailable because of packet snap length; the network model is analytical rather than a live trial. Throughput is machine-load sensitive. MOSAIC bounded-error task metrics can deteriorate even while the numeric error constraint is met.
