<script lang="ts" module>
	/** Confetti palettes for the live preview, matched to the product's colour choices by name. */
	const PALETTES: { match: RegExp; colors: string[] }[] = [
		{ match: /rainbow/i, colors: ['#D9573F', '#E8893A', '#EBC33F', '#A3C04A', '#4E9A6E', '#5BB0C8', '#3F79A8', '#7E66B0', '#E07FA8'] },
		{ match: /blue/i, colors: ['#5E4A8E', '#335E92', '#3F79A8', '#4796BE', '#5BB0C8', '#8FD1C8', '#E2ECE6'] },
		{ match: /green/i, colors: ['#2F6B4F', '#4E9A6E', '#6FB07A', '#A3C04A', '#BFE3DC', '#E2ECE6'] },
		{ match: /warm|red|orange|yellow/i, colors: ['#B8402E', '#D9573F', '#E8893A', '#F0A656', '#EBC33F', '#F4F0E6'] },
		{ match: /black/i, colors: ['#1E2328', '#2C3238', '#3A4148', '#4A525A', '#23282D'] }
	];
	const FALLBACK = ['#3C5471', '#617B9A', '#89A0BF', '#BFE3DC', '#E2ECE6'];

	export function paletteFor(colorName: string): string[] {
		return PALETTES.find((p) => p.match.test(colorName))?.colors ?? FALLBACK;
	}

	export const isLandscape = (shapeName: string) => !/portrait|cartoon/i.test(shapeName);
</script>

<script lang="ts">
	let { color, shape }: { color: string; shape: string } = $props();

	// Outline of a barrelling wave, traced from one of Allegra's pieces.
	const POLY =
		'81.9% 98.9%,38.7% 98.9%,37.7% 97.7%,23.8% 96.8%,0.7% 98.5%,0.4% 86.6%,7.1% 81.7%,14.2% 72.1%,38.4% 24.4%,47.5% 9.9%,55.6% 3.2%,59.1% 2.7%,62.3% 0.6%,69.9% 0.6%,71.3% 1.1%,73.3% 5.3%,75.2% 4.4%,81.1% 8.2%,86.9% 19.3%,89.1% 29.0%,87.5% 30.0%,85.3% 27.9%,83.3% 27.9%,81.1% 25.4%,77.7% 25.4%,75.7% 21.6%,71.6% 22.9%,69.1% 26.3%,66.4% 26.7%,62.6% 31.5%,58.5% 41.6%,58.7% 46.6%,57.0% 50.0%,57.2% 55.0%,59.9% 66.8%,60.8% 68.3%,62.0% 67.4%,63.2% 68.7%,66.1% 76.9%,68.4% 80.9%,72.5% 83.0%,73.5% 85.5%,97.5% 86.3%,99.4% 88.7%,99.0% 94.7%,93.9% 96.0%,93.1% 97.3%,85.3% 97.3%,81.9% 98.9%';

	// Fixed pseudo-random layout so the confetti stays put while colours change.
	let seed = 7;
	const rand = () => {
		seed = (seed * 9301 + 49297) % 233280;
		return seed / 233280;
	};
	const pieces = Array.from({ length: 520 }, () => ({
		x: rand() * 100,
		y: rand() * 100,
		size: 4 + rand() * 9,
		round: rand() > 0.5,
		rot: rand() * 360,
		jitter: rand() - 0.5
	}));

	const palette = $derived(paletteFor(color));
	const rainbow = $derived(/rainbow/i.test(color));
	const land = $derived(isLandscape(shape));

	const dots = $derived(
		pieces.map((p) => {
			const along = rainbow ? p.x : 100 - p.y;
			const band = Math.min(palette.length - 1, Math.max(0, Math.floor((along / 100) * palette.length + p.jitter * 1.4)));
			return (
				`left:${p.x.toFixed(1)}%;top:${p.y.toFixed(1)}%;width:${p.size.toFixed(1)}px;height:${(p.size * 0.7).toFixed(1)}px;` +
				`margin-left:${(-p.size / 2).toFixed(1)}px;background:${palette[band]};` +
				`border-radius:${p.round ? '50%' : '2px'};transform:rotate(${p.rot.toFixed(0)}deg)`
			);
		})
	);
</script>

<div class="stage" role="img" aria-label="Preview of a {color} confetti wave, {shape}">
	<div class="frame" class:land>
		<div class="mat">
			<div class="wave" style="clip-path:polygon({POLY})">
				{#each dots as style, i (i)}
					<div class="dot" {style}></div>
				{/each}
			</div>
		</div>
	</div>
</div>

<style>
	.stage {
		background: #e6eaee;
		padding: clamp(20px, 6%, 48px);
		display: flex;
		align-items: center;
		justify-content: center;
		aspect-ratio: 1;
	}
	.frame {
		width: 60%;
		aspect-ratio: 3 / 4;
		background: var(--card);
		padding: 20px;
		border: 1px solid #e4e2da;
		box-shadow: 0 18px 40px rgba(15, 26, 42, 0.16);
		transition: all 0.5s ease;
	}
	.frame.land {
		width: 86%;
		aspect-ratio: 5 / 3;
	}
	.mat {
		width: 100%;
		height: 100%;
		background: #fff;
		box-shadow: inset 0 2px 6px rgba(0, 0, 0, 0.1);
		display: flex;
		align-items: center;
		justify-content: center;
	}
	.wave {
		position: relative;
		width: 86%;
		height: 52%;
		transform: rotate(-90deg) scale(1.35);
		transition: transform 0.5s ease;
	}
	.land .wave {
		width: 80%;
		height: 72%;
		transform: none;
	}
	.dot {
		position: absolute;
		transition: background 0.5s;
	}
	@media (prefers-reduced-motion: reduce) {
		.frame,
		.wave,
		.dot {
			transition: none;
		}
	}
</style>
