(() => {
  'use strict';

  const chapters = [
    {
      id: 'start', group: 'FOUNDATIONS', title: 'Start here', short: 'Start here', time: 4,
      summary: 'The central question: which structure makes a shorter description possible?',
      html: `<div class="lesson-kicker"><span class="kicker-number">01</span><span>FOUNDATIONS</span><span class="kicker-rule"></span><span>4 MIN READ</span></div>
        <h1>When does a pattern become a shorter description?</h1>
        <p class="lesson-deck">Compression starts with a choice of representation. The mathematics asks which structure can be removed, which information must be preserved, and what evidence would justify the result.</p>
        <div class="hero-note"><span class="note-glyph">Δ</span><div><strong>A useful distinction</strong><p>An invertible transform can rearrange information. A coding method must still represent the transformed values, parameters, and framing in fewer bits to make a file smaller.</p></div></div>
        <p>A sequence of values can look complicated in one coordinate system and simple in another. A finite difference, for example, can turn steady growth into a constant sequence. The inverse formula proves that the original integers can be recovered.</p>
        <p>That is only the first part of compression. The encoded description also has to store the transform choice, the first value, the residuals, and any framing. A benchmark then asks whether that complete description beats named alternatives on a specified sample.</p>
        <div class="two-col"><div class="concept-card"><span class="card-mark">01 / MATHEMATICS</span><h3>What can be proved?</h3><p>An identity can establish exact reconstruction or an error bound under stated assumptions.</p></div><div class="concept-card"><span class="card-mark">02 / MEASUREMENT</span><h3>What must be measured?</h3><p>Size, time, memory, robustness, and task-specific quality on named data and implementations.</p></div></div>
        <h2>A map of the book</h2><p>Begin with <strong>finite differences</strong> and <strong>quantization</strong>. Then learn how to read a matched benchmark before exploring the workspace studies in arrays, time series, network streams, images, geometry, audio, and video.</p>
        <div class="callout" data-tone="gold"><strong>Research status</strong><p>The public notes describe independent, experimental work. Prototype results are labeled by sample and method; no peer review or universal performance claim is implied.</p></div>
        <p><a class="inline-link" href="/research-atlas/">Open the existing Research Atlas</a> for its source-linked index, interactive checks, and browser-local annotations.</p>`
    },
    {
      id: 'differences', group: 'FOUNDATIONS', title: 'Finite differences', short: 'Finite differences', time: 6,
      summary: 'An exact, invertible integer transform and an interactive reconstruction lab.',
      html: `<div class="lesson-kicker"><span class="kicker-number">02</span><span>FOUNDATIONS</span><span class="kicker-rule"></span><span>6 MIN READ</span></div>
        <h1>Differences turn change into data.</h1>
        <p class="lesson-deck">A finite difference compares neighboring values. For integer sequences the transform is exactly reversible, and its structure can be inspected without floating-point rounding.</p>
        <h2>The first-difference transform</h2><p>For a sequence <code>x = (x₀, x₁, …, xₙ₋₁)</code>, keep the first value and replace each later value with its change from the preceding one.</p>
        <div class="math-block">D(x)₀ = x₀<br>D(x)ᵢ = xᵢ − xᵢ₋₁ &nbsp; for i ≥ 1</div>
        <p>The inverse is cumulative addition. If <code>d = D(x)</code>, then <code>xᵢ = Σⱼ₌₀ᶦ dⱼ</code>. Expanding the sum makes the intermediate terms cancel: <code>x₀ + (x₁−x₀) + … + (xᵢ−xᵢ₋₁) = xᵢ</code>.</p>
        <div class="callout" data-tone="green"><strong>Exact statement</strong><p>Over integers with exact arithmetic, first differences and cumulative sums are inverse maps. This is an algebraic fact; it does not say how many bytes any particular encoder will use.</p></div>
        <h2>Repeated differences reveal polynomial structure</h2><p>If the values come from a degree-<em>k</em> polynomial sampled at equally spaced integer indices, the <em>k</em>-th difference is constant (when the arithmetic is exact). For example, constant first differences identify a linear sequence; constant second differences identify a quadratic sequence.</p>
        <div class="interactive-lab" data-lab="differences"></div>
        <h2>When can this help?</h2><p>A predictor is useful when nearby samples are related and the residuals cost less to encode than the original values. Real codecs must count the transform order, block boundaries, headers, signed residual coding, and any fallback representation. A sequence of small differences may still need more bits if its exception or framing cost is high.</p>
        <p>Try alternating values or random integers in the lab. The reconstruction remains exact in either case. Only a complete, measured encoding can answer whether the transformed description is shorter.</p>`
    },
    {
      id: 'quantization', group: 'FOUNDATIONS', title: 'Quantization & error', short: 'Quantization & error', time: 7,
      summary: 'A scalar quantizer, a mathematical error bound, and its finite-precision caveats.',
      html: `<div class="lesson-kicker"><span class="kicker-number">03</span><span>FOUNDATIONS</span><span class="kicker-rule"></span><span>7 MIN READ</span></div>
        <h1>Lossy compression needs a declared budget.</h1>
        <p class="lesson-deck">Quantization maps a continuum of values to a finite set. The step size gives a direct error bound in real arithmetic, while an implementation still has to check rounding and exceptional values.</p>
        <h2>Uniform scalar quantization</h2><p>For a positive step <code>Δ</code>, round each finite value to the nearest multiple of that step:</p>
        <div class="math-block">QΔ(x) = Δ · round(x / Δ)<br>|QΔ(x) − x| ≤ Δ / 2</div>
        <p>With a requested absolute-error tolerance <code>ε</code>, choose <code>Δ = 2ε</code>. In exact real arithmetic, nearest-grid reconstruction then differs from the input by at most <code>ε</code>. Ties depend on the declared rounding rule.</p>
        <div class="interactive-lab" data-lab="quantizer"></div>
        <h2>The real decoder has more cases</h2><p>Floating-point arithmetic is finite. A production codec should specify how it handles rounding at ties, overflow, underflow, infinities, NaNs, and signed zero. Values that cannot safely be quantized can be carried as exact exceptions. After decoding, verify the actual maximum error on each finite input.</p>
        <div class="callout" data-tone="gold"><strong>The guarantee has a scope</strong><p>A per-value absolute-error limit does not automatically preserve a sum, gradient, conservation law, threshold decision, or downstream simulation result. Those properties need their own validation.</p></div>
        <p>The numeric lab reports the maximum observed scalar error for its inputs. It is a teaching example, not a complete compressor: it omits headers, metadata, exceptions, and any entropy coding.</p>`
    },
    {
      id: 'evidence', group: 'MEASURING', title: 'How to compare methods', short: 'How to compare methods', time: 6,
      summary: 'A practical checklist for matched data, fair byte accounting, and bounded claims.',
      html: `<div class="lesson-kicker"><span class="kicker-number">04</span><span>MEASURING</span><span class="kicker-rule"></span><span>6 MIN READ</span></div>
        <h1>Every compression number has a denominator.</h1>
        <p class="lesson-deck">A useful result names its data, file format, baseline, decoder, quality constraint, and accounting rules. Without those details, two percentages may describe different questions.</p>
        <h2>Separate the modes first</h2><div class="two-col"><div class="concept-card"><span class="card-mark">LOSSLESS</span><h3>Exact bytes</h3><p>The decoder must restore the complete original representation, including the properties the format promises to preserve.</p></div><div class="concept-card"><span class="card-mark">LOSSY</span><h3>Bounded change</h3><p>Methods should receive the same quality target and be checked against the actual reconstructed error and task needs.</p></div></div>
        <h2>Account for the whole representation</h2><p>Compare complete archives or streams. Count block headers, shapes, data types, quantizer settings, indexes, checksums, exception values, and metadata required to decode. For a streaming protocol, count framing and the same block boundaries for each method.</p>
        <h2>Make the sample and protocol visible</h2><ul><li>Freeze source files, licenses, splits, and sampling rules before tuning.</li><li>Use matched input bytes and decoder checks for every method.</li><li>Report paired outcomes and distributions, not just a pooled winner.</li><li>Measure encode and decode time, memory, and access behavior separately.</li><li>Keep synthetic controls, encrypted or pre-compressed data, and failed runs visible.</li><li>Reserve held-out data when profile selection is part of the experiment.</li></ul>
        <div class="callout"><strong>A practical rule</strong><p>Never turn “smaller on this frozen sample” into “better for every workload.” State the tested scope in the same sentence as the result.</p></div>
        <p>The research notes that follow use this vocabulary. The original project documents contain the study parameters and caveats for each reported result.</p>`
    },
    {
      id: 'arrays', group: 'RESEARCH STUDIES', title: 'Scientific arrays', short: 'Scientific arrays', time: 5,
      summary: 'A frozen, matched study of reversible and bounded-error numeric array compression.',
      html: `<div class="lesson-kicker"><span class="kicker-number">05</span><span>RESEARCH STUDIES</span><span class="kicker-rule"></span><span>5 MIN READ</span></div>
        <h1>Scientific arrays: structure under a fixed budget.</h1>
        <p class="lesson-deck">The array study compares reversible transforms and bounded-error methods on a documented, sampled scientific collection. Its central lesson is that the lossless and lossy tracks have different winners.</p>
        <div class="metric-strip"><div class="metric"><strong>91</strong><span>sampled arrays in the frozen collection</span></div><div class="metric"><strong>12</strong><span>scientific domains represented</span></div><div class="metric"><strong>2,225</strong><span>codec measurement rows in the main run</span></div></div>
        <h2>Lossless track</h2><p>The reported high-compression/fast-decoding MathProfile used 9.54 weighted bits per value on this sample. Its paired median archive was 6.33% smaller than Blosc2 bitshuffle plus Zstandard, with slower median timing. The study did not find a 30% size gain over its strongest tested general lossless baseline.</p>
        <h2>Bounded-error track</h2><p>Under the study's shared per-array absolute tolerance, SZ3 used 2.29 weighted bits per value and the highest-compression MathProfile used 3.35. The MathProfile was smaller than ZFP accuracy on the paired sample and larger than SZ3. That is a trade-off on this comparison, not a general ranking of lossy codecs.</p>
        <div class="callout" data-tone="gold"><strong>Application validation remains open</strong><p>The sample and artifacts do not carry enough solver metadata, mesh weights, conservation measures, or downstream checkpoints to establish physical or simulation equivalence. MGARD was not run in the local Windows environment.</p></div>
        <h2>What to take from the study</h2><p>Separate byte-exact reconstruction from bounded-error coding. Include headers in the byte count. Treat numerical diagnostics as diagnostics unless the downstream scientific property has been tested directly.</p>
        <p><a class="source-link" href="/sources/scientific-arrays.md">Read the source note and study limits →</a></p>`
    },
    {
      id: 'time-series', group: 'RESEARCH STUDIES', title: 'Time series', short: 'Time series', time: 5,
      summary: 'An indexed prototype that separates exact preservation from approximate numeric values.',
      html: `<div class="lesson-kicker"><span class="kicker-number">06</span><span>RESEARCH STUDIES</span><span class="kicker-rule"></span><span>5 MIN READ</span></div>
        <h1>Time series keep time as well as values.</h1>
        <p class="lesson-deck">A useful time-series format must describe timestamps, missing samples, blocks, and access behavior in addition to numeric payloads.</p>
        <p>MOSAIC-TS is an experimental block-indexed codec. Its lossless mode preserves timestamp integers, missing-value markers, and IEEE-754 value bits exactly. A separately identified bounded-error mode quantizes finite values while carrying values that cannot safely satisfy the requested bound as exact exceptions.</p>
        <div class="metric-strip"><div class="metric"><strong>7</strong><span>seeded source slices in the reported summary</span></div><div class="metric"><strong>224</strong><span>measurement rows</span></div><div class="metric"><strong>6 / 7</strong><span>slices meeting the reported size threshold against the best fixed baseline</span></div></div>
        <h2>Rate is not the only time-series metric</h2><p>On the reported sample at a 1% range tolerance, trend-sign accuracy was as low as 0.572 and recall for the largest 5% of changes as low as 0.650. A numeric error limit can be satisfied while some downstream signals change meaningfully.</p>
        <div class="callout"><strong>Interpretation</strong><p>The result belongs to the listed data slices, implementation, profiles, and tolerance. Several comparator implementations are inspectable Python references; their timings should not be compared with optimized upstream software.</p></div>
        <p><a class="source-link" href="/sources/time-series-network.md">Read the source note and study limits →</a></p>`
    },
    {
      id: 'network', group: 'RESEARCH STUDIES', title: 'Network streams', short: 'Network streams', time: 5,
      summary: 'Exact payload reconstruction with separate full-file and streaming protocols.',
      html: `<div class="lesson-kicker"><span class="kicker-number">07</span><span>RESEARCH STUDIES</span><span class="kicker-rule"></span><span>5 MIN READ</span></div>
        <h1>For a network codec, framing is part of the math.</h1>
        <p class="lesson-deck">Network compression adds packet boundaries, independent blocks, dictionaries, headers, and control fields to the coding problem. Full-file and streaming results answer different questions.</p>
        <div class="metric-strip"><div class="metric"><strong>18</strong><span>full-file workloads</span></div><div class="metric"><strong>19</strong><span>streaming workloads</span></div><div class="metric"><strong>Exact</strong><span>reconstruction for the counted rows</span></div></div>
        <p>The NCP study reports aggregate size savings against raw of 65.6% for the full-file set and 65.2% for the streaming set. On the matched payload summary, profile 3 saved 65.22% versus raw and was smaller than Zstandard 3; Brotli 11 was smaller still.</p>
        <h2>Negative controls matter</h2><p>Random, encrypted, and already-compressed controls are included. They show where structure-aware preprocessing should not be expected to help and where simple raw framing can be the better choice.</p>
        <div class="callout" data-tone="gold"><strong>Study boundaries</strong><p>The file and stream protocols remain separate. MAWI payload data were unavailable because of packet snap length, and throughput reflects local, machine-load-sensitive runs. The network model is analytical, not a live network trial.</p></div>
        <p><a class="source-link" href="/sources/time-series-network.md">Read the source note and study limits →</a></p>`
    },
    {
      id: 'visual', group: 'RESEARCH STUDIES', title: 'Images & geometry', short: 'Images & geometry', time: 6,
      summary: 'Small image-development results and a correlated geometry sample, with held-out limits.',
      html: `<div class="lesson-kicker"><span class="kicker-number">08</span><span>RESEARCH STUDIES</span><span class="kicker-rule"></span><span>6 MIN READ</span></div>
        <h1>Spatial predictors must earn their bytes.</h1>
        <p class="lesson-deck">Neighboring pixels and mesh vertices can be predictable, but spatial order, channels, tile shape, and bitstream overhead all affect the complete representation.</p>
        <h2>VRIC image prototype</h2><p>The VRIC study reports 13 candidate settings over four development images. Exact reconstruction checks passed. Tile adaptation averaged 14.02 bits per pixel compared with 14.23 for the default highest-compression profile on this small sample. CLIC and Kodak were held out from profile calibration.</p>
        <h2>VRC geometry study</h2><p>The recorded frozen sample contains 14 related PLY assets from one Stanford Bunny family. Exact reconstruction checks passed. Reported size advantages vary by comparator and subset, while the assets themselves are related scans or resolutions of one object. That correlation limits generalization.</p>
        <div class="two-col"><div class="concept-card"><span class="card-mark">IMAGE</span><h3>Development result</h3><p>A modest average change across four development images is a hypothesis to carry into held-out evaluation.</p></div><div class="concept-card"><span class="card-mark">GEOMETRY</span><h3>Correlated family</h3><p>Repeated versions of one object family cannot stand in for a broad mesh corpus.</p></div></div>
        <p><a class="source-link" href="/sources/images-geometry-media.md">Read the source note and study limits →</a></p>`
    },
    {
      id: 'media', group: 'RESEARCH STUDIES', title: 'Audio & video', short: 'Audio & video', time: 5,
      summary: 'Exact PCM checks and a synthetic video prototype; no broad performance claim.',
      html: `<div class="lesson-kicker"><span class="kicker-number">09</span><span>RESEARCH STUDIES</span><span class="kicker-rule"></span><span>5 MIN READ</span></div>
        <h1>Media codecs add formats, timing, and perception.</h1>
        <p class="lesson-deck">Audio and video are structured signals, but exact sample recovery, perceptual quality, and practical playback are separate goals.</p>
        <h2>EARC audio</h2><p>The EARC v1 prototype passed 28 exact PCM/profile checks covering several integer widths, channel layouts, and profiles. Initial FFmpeg checks also decoded FLAC, WavPack, and ALAC exactly. The smoke measurement did not show a 30% size improvement. It is not a controlled listening study, and the prototype lacks streaming and metadata preservation.</p>
        <h2>MATH-VC video</h2><p>MATH-VC is an inspectable Python prototype for 8-bit planar YUV 4:2:0. Current smoke and exploratory rate-distortion artifacts use small synthetic sequences. No standard-dataset comparison establishes superiority over existing video codecs.</p>
        <div class="callout" data-tone="gold"><strong>Do not conflate the metrics</strong><p>Exact PCM reconstruction, audio perception, video frame quality, bitrate, decode speed, and device compatibility each need their own measurement.</p></div>
        <p><a class="source-link" href="/sources/images-geometry-media.md">Read the source note and study limits →</a></p>`
    },
    {
      id: 'open', group: 'MEASURING', title: 'Open questions', short: 'Open questions', time: 5,
      summary: 'What the current evidence does not establish and what the next studies need.',
      html: `<div class="lesson-kicker"><span class="kicker-number">10</span><span>MEASURING</span><span class="kicker-rule"></span><span>5 MIN READ</span></div>
        <h1>Good research makes the next experiment clearer.</h1>
        <p class="lesson-deck">A useful prototype gives more than a favorable number. It exposes its model, falsifiable assumptions, test conditions, failed cases, and the measurements that would change the conclusion.</p>
        <h2>Questions to carry forward</h2><ol><li>Which predictor choices still help on previously untouched data after all framing costs are counted?</li><li>How do size, encoding work, decoding work, memory, random access, and robustness trade off for a known use?</li><li>Which downstream scientific properties must remain stable for a lossy representation to be useful?</li><li>Can another implementation and another machine reproduce the result?</li><li>Where should an adaptive system use a general-purpose codec instead?</li></ol>
        <h2>Evidence vocabulary</h2><div class="two-col"><div class="concept-card"><span class="card-mark">PROOF</span><h3>Assumptions and derivation</h3><p>A general mathematical statement established for the stated domain and conditions.</p></div><div class="concept-card"><span class="card-mark">CHECK</span><h3>Tested implementation paths</h3><p>Evidence that specified cases passed; finite testing alone is not an all-input proof.</p></div><div class="concept-card"><span class="card-mark">BENCHMARK</span><h3>Measured comparison</h3><p>Evidence for named data, software, configuration, metric, and run conditions.</p></div><div class="concept-card"><span class="card-mark">PROPOSAL</span><h3>Still to be evaluated</h3><p>A hypothesis or architecture whose useful performance remains open.</p></div></div>
        <div class="callout"><strong>Share results with their limits attached</strong><p>Small, explicit conclusions are easier to reproduce and improve than universal claims that the available data cannot support.</p></div>
        <p><a class="source-link" href="/sources/open-research.md">Read the research status and open questions →</a></p>
        <div class="study-heading"><h2>Research notebook</h2><span class="evidence-label" data-kind="prototype">scope-labelled studies</span></div>
        <div class="study-grid">
          <article class="study-card"><div class="study-top"><span class="study-index">01 / ARRAYS</span><span class="evidence-label" data-kind="checked">matched study</span></div><h3>Scientific arrays</h3><p>Exact and bounded-error paths evaluated on 91 sampled arrays across 12 domains.</p><a href="#" data-go="arrays">Open study →</a></article>
          <article class="study-card"><div class="study-top"><span class="study-index">02 / TIME SERIES</span><span class="evidence-label" data-kind="prototype">prototype</span></div><h3>MOSAIC-TS</h3><p>Block indexing, timestamps, missing markers, exact values, and bounded-error trials.</p><a href="#" data-go="time-series">Open study →</a></article>
          <article class="study-card"><div class="study-top"><span class="study-index">03 / NETWORK</span><span class="evidence-label" data-kind="checked">exact rows</span></div><h3>NCP</h3><p>Full-file and streaming workload sets are reported as separate protocols.</p><a href="#" data-go="network">Open study →</a></article>
          <article class="study-card"><div class="study-top"><span class="study-index">04 / IMAGE + GEOMETRY</span><span class="evidence-label" data-kind="prototype">small samples</span></div><h3>Spatial predictors</h3><p>Development image results and a correlated mesh family study.</p><a href="#" data-go="visual">Open study →</a></article>
          <article class="study-card"><div class="study-top"><span class="study-index">05 / MEDIA</span><span class="evidence-label" data-kind="prototype">early evidence</span></div><h3>PCM + video</h3><p>Exact PCM checks and a small synthetic YUV codec prototype.</p><a href="#" data-go="media">Open study →</a></article>
          <article class="study-card"><div class="study-top"><span class="study-index">06 / SOURCES</span><span class="evidence-label">workspace notes</span></div><h3>Study records</h3><p>Public summaries with original workspace document paths and limitations.</p><a href="/sources/">Read source guide →</a></article>
        </div>`
    }
  ];

  const nav = document.querySelector('#chapter-nav');
  const page = document.querySelector('#lesson-page');
  const search = document.querySelector('#site-search');
  const searchResults = document.querySelector('#search-results');
  const groups = [...new Set(chapters.map(ch => ch.group))];
  let activeId = 'start';
  let searchHits = [];
  let complete = readStore('mathbook-complete', []);
  if (!Array.isArray(complete)) complete = [];

  function readStore(key, fallback) {
    try { const value = localStorage.getItem(key); return value ? JSON.parse(value) : fallback; }
    catch (_) { return fallback; }
  }
  function writeStore(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (_) { /* Reading still works without storage. */ }
  }
  function chapterNumber(chapter) { return String(chapters.indexOf(chapter) + 1).padStart(2, '0'); }

  function drawNav() {
    nav.innerHTML = groups.map(group => `<div class="nav-group-label">${group}</div>${chapters.filter(ch => ch.group === group).map(ch => `<button class="nav-chapter" type="button" data-id="${ch.id}" aria-current="${ch.id === activeId ? 'page' : 'false'}"><span class="nav-number">${chapterNumber(ch)}</span><span>${ch.short}</span><span class="nav-check">${complete.includes(ch.id) ? '✓' : ''}</span></button>`).join('')}`).join('');
  }

  function drawFooter() {
    const index = chapters.findIndex(ch => ch.id === activeId);
    const prev = document.querySelector('#prev-chapter');
    const next = document.querySelector('#next-chapter');
    const done = complete.includes(activeId);
    prev.disabled = index <= 0;
    next.disabled = index >= chapters.length - 1;
    document.querySelector('#done-label').textContent = done ? 'Lesson complete' : 'Mark lesson complete';
    document.querySelector('#mark-done').classList.toggle('is-done', done);
    document.querySelector('#mark-done').setAttribute('aria-pressed', String(done));
  }

  function showChapter(id, updateHash = true) {
    const chapter = chapters.find(ch => ch.id === id) || chapters[0];
    activeId = chapter.id;
    page.innerHTML = chapter.html + `<div class="lesson-end"><span>End of lesson ${chapterNumber(chapter)} · ${chapter.time} minute read</span><button type="button" data-next-lesson>${chapters.indexOf(chapter) === chapters.length - 1 ? 'Back to start ↑' : 'Continue to next lesson →'}</button></div>`;
    document.querySelector('#crumb-title').textContent = chapter.title;
    document.querySelector('.reading-fill').style.width = '0%';
    drawNav();
    drawFooter();
    if (updateHash && location.hash !== `#lesson/${chapter.id}`) history.replaceState(null, '', `#lesson/${chapter.id}`);
    if (location.hash && location.hash !== `#lesson/${chapter.id}` && updateHash) history.replaceState(null, '', `#lesson/${chapter.id}`);
    document.body.classList.remove('nav-open');
    document.querySelector('#menu-toggle').setAttribute('aria-expanded', 'false');
    document.querySelector('#mobile-shade').hidden = true;
    initLab();
    window.scrollTo({ top: 0, behavior: 'auto' });
    if (document.activeElement?.classList?.contains('nav-chapter')) document.querySelector('#reader').focus({ preventScroll: true });
  }

  function makeLabShell(root, title, intro, tag, controls, footnote) {
    root.innerHTML = `<div class="lab-header"><div><h3 class="lab-title">${title}</h3><p>${intro}</p></div><span class="lab-tag">${tag}</span></div>${controls}<div class="lab-output" aria-live="polite"></div><p class="lab-footnote">${footnote}</p>`;
    return root.querySelector('.lab-output');
  }

  function initLab() {
    const diffRoot = page.querySelector('[data-lab="differences"]');
    if (diffRoot) {
      const output = makeLabShell(diffRoot, 'Difference lab', 'Change the integer sequence and compare first and second differences.', 'EXACT INTEGER EXAMPLE', `<div class="lab-controls"><div class="lab-field"><label for="diff-values">Integer sequence (comma separated)</label><input id="diff-values" value="1000, 1001, 999, 1000, 1008" inputmode="numeric"></div><div class="lab-field"><label for="diff-order">Difference order</label><select id="diff-order"><option value="1">First order</option><option value="2">Second order</option></select></div><button class="button button-primary" type="button" id="run-diff">Transform and invert</button></div>`, 'This is an exact transform demonstration, not a byte-size benchmark. A codec would also count the first sample, residual coding, parameters, framing, and metadata.');
      const run = () => {
        const raw = document.querySelector('#diff-values').value.split(',').map(x => x.trim()).filter(Boolean);
        if (raw.length < 2 || raw.length > 40 || raw.some(x => !/^[+-]?\d+$/.test(x))) { output.innerHTML = '<p class="lab-status is-error">Enter between 2 and 40 whole integers, separated by commas.</p>'; return; }
        let values;
        try { values = raw.map(BigInt); } catch (_) { output.innerHTML = '<p class="lab-status is-error">One value is outside the accepted integer format.</p>'; return; }
        const order = Number(document.querySelector('#diff-order').value);
        const rows = [];
        let transformed = values.slice();
        for (let pass = 1; pass <= order; pass++) {
          transformed = transformed.map((x, i) => i === 0 ? x : x - transformed[i - 1]);
          rows.push(transformed.slice());
        }
        let reconstructed = transformed.slice();
        for (let pass = 0; pass < order; pass++) reconstructed = reconstructed.map((x, i) => i === 0 ? x : reconstructed[i - 1] + x);
        const fmt = list => list.map(String).join(', ');
        const rowHtml = rows.map((row, i) => `<div class="output-cell"><small>${i === 0 ? 'First differences' : 'Second differences'}</small><code>${fmt(row)}</code></div>`).join('');
        output.innerHTML = `<div class="lab-output-grid"><div class="output-cell"><small>Original values</small><code>${fmt(values)}</code></div>${rowHtml}<div class="output-cell"><small>Reconstructed values</small><code>${fmt(reconstructed)}</code></div></div><p class="lab-status">${reconstructed.every((x, i) => x === values[i]) ? 'Exact reconstruction verified for this integer example.' : 'The inverse did not match.'}</p>`;
      };
      document.querySelector('#run-diff').addEventListener('click', run);
      run();
    }

    const quantRoot = page.querySelector('[data-lab="quantizer"]');
    if (quantRoot) {
      const output = makeLabShell(quantRoot, 'Error-bound lab', 'Set a positive quantization step and inspect the reconstructed values.', 'SCALAR MODEL', `<div class="lab-controls"><div class="lab-field"><label for="quant-values">Finite values (comma separated)</label><input id="quant-values" value="-2.4, -0.7, 0, 0.8, 1.9, 4.25" inputmode="decimal"></div><div class="lab-field"><label for="quant-step">Step Δ</label><input id="quant-step" type="number" min="0.000001" step="any" value="1"></div><button class="button button-primary" type="button" id="run-quant">Quantize and check</button></div>`, 'Finite scalar values only. No framing, exceptions, or entropy coder are included.');
      const run = () => {
        const raw = document.querySelector('#quant-values').value.split(',').map(x => x.trim()).filter(Boolean);
        const step = Number(document.querySelector('#quant-step').value);
        const values = raw.map(Number);
        if (!raw.length || raw.length > 40 || !Number.isFinite(step) || step <= 0 || values.some(x => !Number.isFinite(x))) { output.innerHTML = '<p class="lab-status is-error">Enter 1–40 finite values and a positive step size.</p>'; return; }
        const rows = values.map(x => { const reconstructed = Math.round(x / step) * step; const error = Math.abs(reconstructed - x); return { x, reconstructed, error, bound: step / 2 }; });
        if (rows.some(row => !Number.isFinite(row.reconstructed) || !Number.isFinite(row.error) || !Number.isFinite(row.bound))) { output.innerHTML = '<p class="lab-status is-error">These values and step overflow ordinary floating-point arithmetic. Try a smaller range.</p>'; return; }
        const maxError = Math.max(...rows.map(row => row.error));
        const tolerance = Number.EPSILON * Math.max(1, Math.abs(step)) * 8;
        const passes = rows.every(row => row.error <= row.bound + tolerance);
        const table = `<div class="output-cell"><small>Maximum observed error · requested half-step bound ${formatNum(step / 2)}</small><table class="quant-table"><thead><tr><th>Input</th><th>Reconstructed</th><th>|error|</th><th>Check</th></tr></thead><tbody>${rows.map(row => `<tr><td>${formatNum(row.x)}</td><td>${formatNum(row.reconstructed)}</td><td>${formatNum(row.error)}</td><td class="${row.error <= row.bound + tolerance ? 'bound-pass' : 'bound-fail'}">${row.error <= row.bound + tolerance ? '≤ bound' : '> bound'}</td></tr>`).join('')}</tbody></table></div>`;
        output.innerHTML = `${table}<p class="lab-status ${passes ? '' : 'is-error'}">Maximum observed error: ${formatNum(maxError)}. ${passes ? 'Every value meets the half-step bound within floating-point tolerance for this example.' : 'A value exceeded the bound.'}</p>`;
      };
      document.querySelector('#run-quant').addEventListener('click', run);
      run();
    }
  }

  function formatNum(n) { return Number(n.toPrecision(8)).toString(); }

  function updateSearch(query) {
    const q = query.trim().toLowerCase();
    if (!q) { searchResults.hidden = true; searchHits = []; return; }
    searchHits = chapters.filter(ch => `${ch.title} ${ch.summary} ${ch.group} ${ch.html.replace(/<[^>]+>/g, ' ')}`.toLowerCase().includes(q));
    searchResults.innerHTML = searchHits.length ? searchHits.map(ch => `<button class="search-hit" type="button" role="option" data-id="${ch.id}"><span class="hit-number">${chapterNumber(ch)}</span><span><strong>${ch.title}</strong><small>${ch.summary}</small></span></button>`).join('') : `<div class="search-empty">No lesson matches “${escapeHtml(q)}”. Try a topic such as differences, error, arrays, or network.</div>`;
    searchResults.hidden = false;
  }

  function escapeHtml(value) { return value.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }

  nav.addEventListener('click', event => {
    const button = event.target.closest('[data-id]');
    if (button) showChapter(button.dataset.id);
  });
  page.addEventListener('click', event => {
    const goto = event.target.closest('[data-go]');
    if (goto) { event.preventDefault(); showChapter(goto.dataset.go); return; }
    if (event.target.closest('[data-next-lesson]')) {
      const index = chapters.findIndex(ch => ch.id === activeId);
      showChapter(chapters[index + 1]?.id || chapters[0].id);
    }
  });
  document.querySelector('#prev-chapter').addEventListener('click', () => { const index = chapters.findIndex(ch => ch.id === activeId); if (index > 0) showChapter(chapters[index - 1].id); });
  document.querySelector('#next-chapter').addEventListener('click', () => { const index = chapters.findIndex(ch => ch.id === activeId); if (index < chapters.length - 1) showChapter(chapters[index + 1].id); });
  document.querySelector('#mark-done').addEventListener('click', () => {
    complete = complete.includes(activeId) ? complete.filter(id => id !== activeId) : [...complete, activeId];
    writeStore('mathbook-complete', complete); drawNav(); drawFooter();
  });
  search.addEventListener('input', () => updateSearch(search.value));
  searchResults.addEventListener('click', event => {
    const button = event.target.closest('[data-id]');
    if (button) { showChapter(button.dataset.id); search.value = ''; searchResults.hidden = true; }
  });
  search.addEventListener('keydown', event => { if (event.key === 'Escape') { search.value = ''; searchResults.hidden = true; search.blur(); } });
  document.addEventListener('click', event => { if (!event.target.closest('.search-box') && !event.target.closest('.search-results')) searchResults.hidden = true; });
  document.addEventListener('keydown', event => { if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); search.focus(); } });
  document.querySelector('#theme-toggle').addEventListener('click', event => {
    const dark = document.documentElement.dataset.theme !== 'dark';
    if (dark) document.documentElement.dataset.theme = 'dark'; else delete document.documentElement.dataset.theme;
    try { localStorage.setItem('mathbook-theme', dark ? 'dark' : 'light'); } catch (_) { /* Theme can still change for this visit. */ }
    event.currentTarget.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
  });
  if (document.documentElement.dataset.theme === 'dark') document.querySelector('#theme-toggle').setAttribute('aria-label', 'Switch to light theme');
  const menu = document.querySelector('#menu-toggle');
  const shade = document.querySelector('#mobile-shade');
  const closeMenu = () => { document.body.classList.remove('nav-open'); menu.setAttribute('aria-expanded', 'false'); shade.hidden = true; };
  menu.addEventListener('click', () => { const open = !document.body.classList.contains('nav-open'); document.body.classList.toggle('nav-open', open); menu.setAttribute('aria-expanded', String(open)); shade.hidden = !open; });
  shade.addEventListener('click', closeMenu);
  window.addEventListener('hashchange', () => { const id = location.hash.startsWith('#lesson/') ? location.hash.slice(8) : 'start'; if (id !== activeId) showChapter(id, false); });
  function updateReadProgress() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max <= 0 ? 100 : Math.min(100, Math.max(0, (window.scrollY / max) * 100));
    document.querySelector('#reading-fill').style.width = `${pct}%`;
  }
  window.addEventListener('scroll', updateReadProgress, { passive: true });

  drawNav();
  const initialId = location.hash.startsWith('#lesson/') ? location.hash.slice(8) : 'start';
  if (initialId !== 'start') showChapter(initialId, false);
  else { drawFooter(); initLab(); }
})();
