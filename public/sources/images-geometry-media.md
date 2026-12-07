# Images, geometry, audio, and video: study note

**Original sources:** `output/image_compression/README.md`, `video_codec/README.md`, `audio_compression/README.md`, and the geometry-compression study records in the Math workspace.

## VRIC images

VRIC is an experimental PNM/PAM codec. Its report evaluated 13 candidates over four development images; all counted exact checks passed. Tile adaptation averaged 14.02 bits per pixel against 14.23 for the default highest-compression profile on that small sample. Kodak and CLIC were held out from calibration. The report does not support a broad codec ranking or a claim of a 30% gain.

## VRC geometry

The recorded frozen sample contains 14 related PLY assets from one Stanford Bunny family. Exact reconstruction checks passed. The measured advantage counts vary by comparator and subset; these assets are correlated scans or resolutions of one object, not a broad geometry benchmark. Prior ablations found the Fibonacci shear larger than first differences on their tested data.

## EARC audio

EARC v1 passed 28 exact PCM/profile checks over several integer sample widths, channel layouts, and profiles. Initial FFmpeg checks decoded FLAC, WavPack, and ALAC exactly, but the smoke measurement did not show a 30% size improvement. It is not a perceptual quality study and lacks streaming, metadata preservation, and a controlled listening test.

## MATH-VC video

MATH-VC is an inspectable Python prototype for 8-bit planar YUV 4:2:0. Its smoke and exploratory rate-distortion artifacts use small synthetic sequences. No standard-dataset comparison establishes superiority over AVC, HEVC, AV1, VVC, VP9, or FFV1. Support for higher bit depth and other pixel formats is not implemented.
