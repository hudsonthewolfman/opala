<script lang="ts">
	import chipData from '$lib/data/wave-chips.json';
	import { images } from '$lib/content/site';
	import { wixImg } from '$lib/image';

	/**
	 * "From shoreline to fine art": 505 pieces of plastic that start scattered as found,
	 * sort themselves into bands of colour, then compose a wave under a setting sun,
	 * driven by how far the visitor has scrolled through the section.
	 */

	// [target x %, target y %, colour, size px (at a 760px field), rotation, clip polygon | 'round', group]
	type Chip = [number, number, string, number, number, string, number];
	const T = chipData as Chip[];

	const ORDER = [
		'#1F3050', '#2A4570', '#335E92', '#3F79A8', '#4796BE', '#5BB0C8', '#8FD1C8', '#BFE3DC',
		'#E2ECE6', '#F4F0E6', '#F6D04D', '#F2B23E', '#EF8A2F', '#E66A2C', '#D64532', '#B8342A'
	];

	// Stage 1: every piece takes a slot in a grid ordered by colour.
	const ROWS = 17;
	const COLS = Math.ceil(T.length / ROWS);
	const grid: [number, number][] = [];
	T.map((_, i) => i)
		.sort((a, b) => ORDER.indexOf(T[a][2]) - ORDER.indexOf(T[b][2]) || T[a][1] - T[b][1])
		.forEach((i, k) => {
			grid[i] = [2.5 + Math.floor(k / ROWS) * (95 / (COLS - 1)), 5 + (k % ROWS) * (90 / (ROWS - 1))];
		});

	// Stage 0: a fixed pseudo-random scatter, identical on the server and in the browser.
	let seed = 23;
	const rand = () => {
		seed = (seed * 9301 + 49297) % 233280;
		return seed / 233280;
	};
	const scatter = T.map(() => ({
		x: 4 + rand() * 92,
		y: 6 + rand() * 88,
		rot: rand() * 360,
		scale: 0.5 + rand() * 0.3,
		jitter: rand()
	}));

	// A second fixed sequence, so the weathering below never changes where the pieces scatter.
	let wearSeed = 71;
	const wear = () => {
		wearSeed = (wearSeed * 9301 + 49297) % 233280;
		return wearSeed / 233280;
	};

	const channels = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

	/** `a` moved part of the way towards `b`. */
	function mix(a: string, b: string, k: number): string {
		const [x, y] = [channels(a), channels(b)];
		return '#' + x.map((v, i) => Math.round(v * (1 - k) + y[i] * k).toString(16).padStart(2, '0')).join('');
	}

	/**
	 * One small texture shared by every piece: fine pitting, plus larger pale patches where
	 * salt and sun have bleached the surface.
	 */
	const grain =
		'url("data:image/svg+xml,' +
		encodeURIComponent(
			"<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'>" +
				"<filter id='m' x='0' y='0' width='100%' height='100%'><feTurbulence type='fractalNoise' baseFrequency='0.03' numOctaves='3' seed='8'/>" +
				"<feColorMatrix values='0 0 0 0 1  0 0 0 0 0.98  0 0 0 0 0.94  1.5 0 0 0 -0.72'/></filter>" +
				"<filter id='g' x='0' y='0' width='100%' height='100%'><feTurbulence type='fractalNoise' baseFrequency='1.2' numOctaves='2' seed='3'/>" +
				"<feColorMatrix values='1.4 1.4 1.4 0 -1.6  1.4 1.4 1.4 0 -1.6  1.4 1.4 1.4 0 -1.6  0 0 0 0 0.17'/></filter>" +
				"<rect width='160' height='160' filter='url(#m)'/><rect width='160' height='160' filter='url(#g)'/></svg>"
		) +
		'")';

	/** The same colour a little lighter or darker: no two pieces of found plastic match. */
	function shade(hex: string, amount: number): string {
		const mix = amount > 0 ? 255 : 0;
		const k = Math.abs(amount);
		const part = (i: number) =>
			Math.round(parseInt(hex.slice(i, i + 2), 16) * (1 - k) + mix * k)
				.toString(16)
				.padStart(2, '0');
		return `#${part(1)}${part(3)}${part(5)}`;
	}

	/**
	 * Sea-tumbled edges: each corner of the fragment is replaced with a short curve.
	 * Browsers without `shape()` keep the straight-edged polygon declared before it.
	 */
	function tumbled(points: [number, number][]): string {
		const along = (a: [number, number], b: [number, number], t: number) =>
			`${(a[0] + (b[0] - a[0]) * t).toFixed(1)}% ${(a[1] + (b[1] - a[1]) * t).toFixed(1)}%`;
		const n = points.length;
		const parts = points.map((p, i) => {
			const prev = points[(i + n - 1) % n];
			const next = points[(i + 1) % n];
			const start = along(p, prev, 0.17);
			return `${i ? 'line to' : 'from'} ${start},curve to ${along(p, next, 0.17)} with ${p[0]}% ${p[1]}%`;
		});
		return `shape(${parts.join(',')},close)`;
	}

	const FIELD = 7.6; // 1cqw at the design's 760px field width
	const base = T.map(([, , col, sz, tr, poly, g]) => {
		const round = poly === 'round';
		const h = round ? sz : sz * 0.7;
		let clip = '';
		if (!round) {
			const nums = poly.split(' ').map((v) => parseFloat(v));
			const points: [number, number][] = [];
			for (let j = 0; j < nums.length; j += 2) points.push([nums[j], nums[j + 1]]);
			clip = `clip-path:polygon(${points.map(([x, y]) => `${x}% ${y}%`).join(',')});clip-path:${tumbled(points)};`;
		}

		// Weathering, as on plastic that has spent years at sea: a pitted, matte surface (the
		// shared grain texture, started at a different spot on every piece), colour faded by
		// the sun to a different degree on each one, and soft light from the upper left once
		// the piece is in place.
		const layers = [`var(--grain) ${(wear() * 160).toFixed(0)}px ${(wear() * 160).toFixed(0)}px / 160px 160px`];
		if (round) {
			layers.push('radial-gradient(circle at 36% 32%,rgba(255,255,255,.16),rgba(0,0,0,.14) 95%)');
		} else {
			layers.push(
				`linear-gradient(${(150 - tr).toFixed(0)}deg,rgba(255,255,255,.14),rgba(255,255,255,0) 38%,rgba(0,0,0,0) 60%,rgba(0,0,0,.16))`
			);
		}
		const faded = mix(col, '#d8d2c4', 0.02 + wear() * 0.12);
		const tint = shade(faded, (wear() - 0.5) * 0.14);

		return (
			`width:${(sz / FIELD).toFixed(3)}cqw;height:${(h / FIELD).toFixed(3)}cqw;` +
			`margin:${(-h / 2 / FIELD).toFixed(3)}cqw 0 0 ${(-sz / 2 / FIELD).toFixed(3)}cqw;` +
			`background:${[...layers, tint].join(',')};${round ? 'border-radius:50%;' : ''}${clip}z-index:${g === 1 ? 2 : 1};`
		);
	});

	const steps = [
		{ n: 'i.', label: 'Collected', text: 'Gathered by hand from Kauaʻi’s beaches, exactly as the tide leaves it.' },
		{ n: 'ii.', label: 'Sorted by color', text: 'Cleaned, then sorted piece by piece into families of color.' },
		{ n: 'iii.', label: 'Reimagined', text: 'Composed into a work of art. No cutting, no coloring, no manipulating.' }
	];
	const fieldLabels = [
		'Pieces of ocean plastic scattered as found on the beach',
		'The same pieces sorted into bands of color',
		'The pieces composed into a curling wave with the sun setting behind it'
	];

	let stage = $state(0);
	let section = $state<HTMLElement>();

	function stageStyle(n: number, s: number): string {
		const [tx, ty, col, , tr, poly, g] = T[n];
		const sc = scatter[n];
		const round = poly === 'round';
		const [x, y] = s === 0 ? [sc.x, sc.y] : s === 1 ? grid[n] : [tx, ty];
		const rot = s === 0 ? sc.rot : s === 1 ? 0 : tr;
		const scale = s === 0 ? sc.scale : s === 1 ? (round ? 0.9 : 0.62) : 1;
		const delay =
			s === 1
				? ORDER.indexOf(col) * 0.035 + (n % 9) * 0.01
				: s === 2
					? g === 0
						? 0.05 + ty * 0.005
						: g === 2
							? 0.5 + sc.jitter * 0.3
							: 0.3 + (100 - ty) * 0.007 + (n % 25) * 0.003
					: (n % 40) * 0.006;
		return (
			`left:${x.toFixed(2)}%;top:${y.toFixed(2)}%;transform:rotate(${rot.toFixed(1)}deg) scale(${scale.toFixed(2)});` +
			`opacity:${s === 0 ? 0.8 : 1};transition-delay:${delay.toFixed(3)}s;`
		);
	}

	const chips = $derived(T.map((_, n) => base[n] + stageStyle(n, stage)));

	function onScroll() {
		if (!section) return;
		const rect = section.getBoundingClientRect();
		const total = rect.height - window.innerHeight;
		if (total <= 0) return;
		const p = Math.min(1, Math.max(0, -rect.top / total));
		// A screen of scrolling for the first and last stages, a screen and a half for the sorted one.
		stage = p < 0.286 ? 0 : p < 0.714 ? 1 : 2;
	}

	/** Clicking a step scrolls to the part of the section that shows it. */
	function go(i: number) {
		if (!section) return;
		const total = section.offsetHeight - window.innerHeight;
		const top = section.getBoundingClientRect().top + window.scrollY;
		const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
		window.scrollTo({ top: top + total * [0.1, 0.5, 0.9][i], behavior: reduce ? 'auto' : 'smooth' });
	}
</script>

<svelte:window onscroll={onScroll} onresize={onScroll} />

<section bind:this={section} class="practice" aria-labelledby="practice-title">
	<div class="stick">
		<img
			class="backdrop"
			src={wixImg(images.shoreline, { w: 1280, q: 60 })}
			alt=""
			loading="lazy"
			decoding="async"
		/>
		<div class="veil"></div>

		<div class="copy">
			<div class="eyebrow">03 — The practice</div>
			<h2 id="practice-title" class="display">From shoreline<br /><i>to fine art.</i></h2>
			<ol>
				{#each steps as step, i (step.n)}
					<li>
						<button
							type="button"
							class:on={i === stage}
							aria-current={i === stage ? 'step' : undefined}
							onclick={() => go(i)}
						>
							<span class="num">{step.n}</span>
							<span class="txt">
								<span class="label">{step.label}</span>
								<span class="detail">{step.text}</span>
							</span>
						</button>
					</li>
				{/each}
			</ol>
			<div class="progress eyebrow sm">
				<span class="track"><span class="bar" style="width:{((stage + 1) / 3) * 100}%"></span></span>
				0{stage + 1} / 03
			</div>
		</div>

		<div class="field" role="img" aria-label={fieldLabels[stage]}>
			<div class="canvas" class:shown={stage === 2}></div>
			<div class="chips" style="--grain:{grain}">
				{#each chips as style, n (n)}
					<div class="chip" {style}></div>
				{/each}
			</div>
		</div>
	</div>
</section>

<style>
	.practice {
		position: relative;
		/* Room to take in each stage; the sorted stage holds for half as long again as the others. */
		height: 450vh;
		background: #d0b48a;
	}
	.stick {
		position: sticky;
		top: 0;
		height: 100vh;
		min-height: 560px;
		padding: 0 4vw 0 6vw;
		display: flex;
		gap: clamp(40px, 5vw, 88px);
		align-items: center;
		justify-content: center;
		overflow: hidden;
	}
	.backdrop {
		position: absolute;
		inset: -12px;
		width: calc(100% + 24px);
		height: calc(100% + 24px);
		max-width: none;
		object-fit: cover;
		object-position: 50% 70%;
		filter: blur(3px) saturate(0.65);
	}
	.veil {
		position: absolute;
		inset: 0;
		background: rgba(243, 242, 238, 0.62);
	}

	.copy {
		position: relative;
		flex: 0 1 380px;
		min-width: 300px;
		display: flex;
		flex-direction: column;
		gap: 28px;
	}
	.copy .eyebrow {
		color: var(--slate);
	}
	h2 {
		font-size: clamp(38px, 3.6vw, 54px);
		line-height: 1.12;
	}
	h2 i {
		color: var(--slate);
	}
	ol {
		margin: 8px 0 0;
		padding: 0;
		list-style: none;
		border-top: 1px solid rgba(15, 26, 42, 0.22);
	}
	li {
		border-bottom: 1px solid rgba(15, 26, 42, 0.22);
	}
	button {
		width: 100%;
		display: flex;
		gap: 28px;
		align-items: flex-start;
		padding: 22px 0;
		min-height: 44px;
		background: none;
		border: 0;
		cursor: pointer;
		color: inherit;
		font: inherit;
		text-align: left;
	}
	.num {
		font-family: var(--display);
		font-style: italic;
		font-size: 18px;
		width: 28px;
		color: #5b6676;
		transition: color 0.6s;
	}
	.txt {
		display: flex;
		flex-direction: column;
		gap: 6px;
	}
	.label {
		font-family: var(--display);
		font-size: 22px;
		color: #4f5a69;
		transition: color 0.6s;
	}
	.detail {
		font-size: 15px;
		line-height: 1.7;
		color: #5b6676;
		max-height: 0;
		overflow: hidden;
		transition:
			max-height 0.7s ease,
			color 0.6s;
	}
	.on .num,
	.on .label {
		color: var(--ink);
	}
	.on .detail {
		color: #2b3a4e;
		max-height: 80px;
	}
	.progress {
		display: flex;
		align-items: center;
		gap: 14px;
		color: var(--slate);
	}
	.track {
		position: relative;
		display: block;
		width: 120px;
		height: 1px;
		background: rgba(15, 26, 42, 0.22);
	}
	.bar {
		position: absolute;
		left: 0;
		top: 0;
		height: 1px;
		background: var(--ink);
		transition: width 0.8s ease;
	}

	.field {
		flex: 0 1 760px;
		min-width: 0;
		max-width: 760px;
		position: relative;
		aspect-ratio: 1000 / 600;
		container-type: inline-size;
	}
	.chips {
		position: absolute;
		inset: 0;
		/* A soft cast shadow and no drawn outline, so the pieces read as objects lying on a surface. */
		filter: drop-shadow(0 0.6px 0.6px rgba(45, 34, 20, 0.5)) drop-shadow(0 2.5px 3px rgba(45, 34, 20, 0.28));
	}
	/*
	 * The framed white canvas the finished wave rests on. It arrives once the pieces have
	 * settled. The element itself is the white frame; ::before is the canvas set into it.
	 */
	.canvas {
		--frame: 2.8cqw;
		position: absolute;
		inset: 2% -6% -16%;
		background: linear-gradient(145deg, #ffffff, #f1f0ec);
		box-shadow:
			inset 0 0 0 1px rgba(255, 255, 255, 0.9),
			0 0 0 1px rgba(15, 26, 42, 0.1),
			0 2px 4px rgba(60, 45, 25, 0.18),
			0 30px 60px -14px rgba(60, 45, 25, 0.5);
		opacity: 0;
		transform: scale(0.985);
		transition:
			opacity 0.5s ease,
			transform 0.5s ease;
	}
	.canvas::before {
		content: '';
		position: absolute;
		inset: var(--frame);
		background: #faf8f3;
		/* The canvas sits a little behind the face of the frame. */
		box-shadow:
			inset 0 0 0 1px rgba(60, 45, 25, 0.16),
			inset 0 3px 7px rgba(60, 45, 25, 0.26),
			inset 3px 0 6px -3px rgba(60, 45, 25, 0.18);
	}
	.canvas.shown {
		opacity: 1;
		transform: none;
		transition:
			opacity 1.4s ease 1.2s,
			transform 1.6s var(--ease) 1.2s;
	}
	.chip {
		position: absolute;
		transition:
			left 1.3s cubic-bezier(0.65, 0, 0.25, 1),
			top 1.3s cubic-bezier(0.65, 0, 0.25, 1),
			transform 1.3s cubic-bezier(0.65, 0, 0.25, 1),
			opacity 0.9s;
	}

	@media (max-width: 1000px) {
		.stick {
			flex-direction: column;
			justify-content: center;
			align-items: stretch;
			gap: 28px;
			padding: 24px 6vw;
		}
		.copy {
			flex: none;
			min-width: 0;
			gap: 16px;
		}
		h2 {
			font-size: 32px;
		}
		ol {
			margin-top: 0;
		}
		button {
			padding: 12px 0;
			gap: 18px;
		}
		.label {
			font-size: 18px;
		}
		.field {
			flex: none;
			/* Narrower than the text column, leaving room for the frame around the finished piece. */
			width: 86%;
			max-width: 620px;
			margin: 0 auto;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.chip,
		.canvas,
		.canvas.shown,
		.num,
		.label,
		.detail,
		.bar {
			transition: none;
		}
	}
</style>
