<script lang="ts">
	import WixImage from '$lib/components/WixImage.svelte';
	import { wixImg } from '$lib/image';

	import type { Media, Project } from '$lib/types';

	type Props = {
		data: { project: Project; next: { slug: string; title: string } | null };
	};

	let { data }: Props = $props();

	const project = $derived(data.project);
	const cover = $derived(project.cover);
	const ratio = (m: Media) => m.w / m.h;

	/**
	 * The page arranges itself around the photos a project has, so nothing is cropped and
	 * no photo is left stranded:
	 *
	 * - `split`  — an upright cover stands beside the title and the story. If the project
	 *              has just one other photo, it is set into the story column as well.
	 * - `aside`  — a wide cover runs across the page, and the project's one other (upright)
	 *              photo sits beside the story.
	 * - `wide`   — a wide cover runs across the page, with the story beneath it.
	 *
	 * Whatever photos remain are set in rows of equal height (see `rows`).
	 */
	const layout = $derived.by(() => {
		if (!cover) return 'wide';
		if (ratio(cover) < 1) return 'split';
		return project.images.length === 1 && ratio(project.images[0]) < 1 ? 'aside' : 'wide';
	});

	const beside = $derived(layout === 'aside' ? project.images[0] : null);
	const inset = $derived(layout === 'split' && project.images.length === 1 ? project.images[0] : null);
	const rest = $derived(beside || inset ? [] : project.images);

	/**
	 * Group the remaining photos into rows. A row is full once its photos are, together,
	 * a little over twice as wide as they are tall: two wide photos, or three upright ones.
	 */
	const rows = $derived.by(() => {
		const out: { images: Media[]; sum: number }[] = [];
		let row: Media[] = [];
		let sum = 0;
		for (const image of rest) {
			row.push(image);
			sum += ratio(image);
			if (sum >= 2.2) {
				out.push({ images: row, sum });
				row = [];
				sum = 0;
			}
		}
		if (row.length) out.push({ images: row, sum });
		return out;
	});

	// A short opening paragraph is set large, as the design's standfirst.
	const lede = $derived(
		project.paragraphs.length > 1 && project.paragraphs[0].length <= 240 ? project.paragraphs[0] : null
	);
	const body = $derived(lede ? project.paragraphs.slice(1) : project.paragraphs);

	const facts = $derived([
		...(project.year ? [{ label: 'Year', value: project.year }] : []),
		...project.details
	]);
</script>

<!-- One of the project's other photos or videos, filling the box its parent gives it. -->
{#snippet piece(media: Media, widths: number[], sizes: string)}
	{#if media.video}
		<!-- svelte-ignore a11y_media_has_caption -->
		<video
			controls
			playsinline
			preload="none"
			poster={wixImg(media, { w: 900 })}
			aria-label={media.alt}
		>
			{#each media.video as src (src)}
				<source {src} type="video/mp4" />
			{/each}
		</video>
	{:else}
		<WixImage {media} {widths} {sizes} />
	{/if}
{/snippet}

{#snippet heading()}
	<a class="eyebrow sm back" href="/work">← Portfolio</a>
	<h1 class="display r1">{project.title}</h1>
	{#if project.subtitle}
		<div class="sub r2">{project.subtitle}</div>
	{/if}
{/snippet}

{#snippet factList()}
	{#if facts.length}
		<dl>
			{#each facts as fact (fact.label)}
				<div>
					<dt class="eyebrow sm">{fact.label}</dt>
					<dd>{fact.value}</dd>
				</div>
			{/each}
		</dl>
	{/if}
{/snippet}

{#snippet story()}
	<div class="text">
		{#if lede}<p class="lede">{lede}</p>{/if}
		{#each body as paragraph, i (i)}
			<p>{paragraph}</p>
		{/each}
	</div>
{/snippet}

{#if layout === 'split' && cover}
	<section class="split">
		<div class="art" style="--ar:{ratio(cover)}">
			<WixImage media={cover} widths={[600, 1000, 1500]} sizes="(max-width: 900px) 88vw, 45vw" eager />
		</div>
		<div class="words">
			{@render heading()}
			{@render factList()}
			{@render story()}
			{#if inset}
				<div class="inset zoom" style="--ar:{ratio(inset)}">
					{@render piece(inset, [400, 700, 1000], '(max-width: 900px) 88vw, 400px')}
				</div>
			{/if}
		</div>
	</section>
{:else}
	<section class="head">
		{@render heading()}
	</section>

	{#if cover}
		<section class="cover">
			<div class="frame" style="--ar:{ratio(cover)}">
				<WixImage media={cover} widths={[800, 1400, 2200]} sizes="88vw" eager />
			</div>
		</section>
	{/if}

	<section class="story" class:aside={beside}>
		<div class="col">
			{@render factList()}
			{@render story()}
		</div>
		{#if beside}
			<div class="art" style="--ar:{ratio(beside)}">
				{@render piece(beside, [500, 900, 1400], '(max-width: 900px) 88vw, 38vw')}
			</div>
		{/if}
	</section>
{/if}

{#if rows.length}
	<section class="views" aria-label="More views of {project.title}">
		{#each rows as row, i (i)}
			<div class="row" style="--sum:{row.sum.toFixed(3)}">
				{#each row.images as image (image.id)}
					<div class="zoom" style="--ar:{ratio(image)}">
						{@render piece(
							image,
							[500, 900, 1400],
							`(max-width: 700px) 88vw, ${Math.round((ratio(image) / row.sum) * 88)}vw`
						)}
					</div>
				{/each}
			</div>
		{/each}
	</section>
{/if}

<section class="foot">
	<a class="line-link" href="/enquire?topic=commission">Commission something like this</a>
	{#if data.next}
		<a class="next" href="/work/{data.next.slug}">
			<span class="eyebrow sm">Next project</span>
			<span class="nt">{data.next.title} →</span>
		</a>
	{/if}
</section>

<style>
	/* ---------- shared pieces ---------- */
	.back {
		align-self: flex-start;
		display: inline-flex;
		align-items: center;
		min-height: 44px;
		text-decoration: none;
	}
	h1 {
		font-size: clamp(44px, 6.6vw, 104px);
		line-height: 1;
	}
	.sub {
		font-family: var(--display);
		font-style: italic;
		font-size: clamp(22px, 2.2vw, 32px);
		color: var(--dusk);
	}
	dl {
		margin: 0;
		display: flex;
		flex-wrap: wrap;
		gap: 0 48px;
		border-top: 1px solid var(--line);
		border-bottom: 1px solid var(--line);
	}
	dl div {
		display: flex;
		flex-direction: column;
		gap: 6px;
		padding: 18px 0;
	}
	dd {
		margin: 0;
		font-size: 17px;
	}
	.text {
		display: flex;
		flex-direction: column;
		gap: 24px;
		max-width: 660px;
		font-size: 18px;
		line-height: 1.85;
		color: var(--slate);
	}
	.lede {
		font-family: var(--display);
		font-style: italic;
		font-size: 26px;
		line-height: 1.5;
		color: var(--ink);
	}
	/* Photos are always shown whole, at their own shape. */
	.art :global(img),
	.inset :global(img),
	.frame :global(img),
	.row :global(img),
	video {
		display: block;
		width: 100%;
		height: 100%;
		object-fit: cover;
	}
	video {
		background: var(--night);
	}

	/* ---------- split: upright cover beside the words ---------- */
	.split {
		padding: 72px var(--gutter) 120px;
		display: flex;
		gap: clamp(40px, 6vw, 104px);
		align-items: center;
		justify-content: center;
	}
	.split .art {
		/* As tall as the window allows, and never more than half the page wide. */
		flex: 0 1 auto;
		width: min(calc(84svh * var(--ar)), 48%);
		aspect-ratio: var(--ar);
		position: sticky;
		top: 40px;
		align-self: flex-start;
	}
	.split .words {
		flex: 1 1 380px;
		max-width: 620px;
		display: flex;
		flex-direction: column;
		gap: 28px;
	}
	.split h1 {
		font-size: clamp(40px, 4.6vw, 76px);
		line-height: 1.04;
	}
	.split .sub {
		margin-top: -10px;
	}
	.inset {
		width: min(100%, 400px);
		aspect-ratio: var(--ar);
		margin-top: 20px;
	}

	/* ---------- wide cover across the page ---------- */
	.head {
		padding: 80px var(--gutter) 56px;
		display: flex;
		flex-direction: column;
		gap: 20px;
	}
	.cover {
		padding: 0 var(--gutter) 110px;
	}
	.frame {
		/* Full width, unless that would make it taller than the window. */
		width: min(100%, calc(82svh * var(--ar)));
		aspect-ratio: var(--ar);
		margin: 0 auto;
		background: var(--panel);
	}
	.story {
		padding: 0 var(--gutter) 130px;
		display: flex;
		justify-content: center;
	}
	.story .col {
		width: 100%;
		max-width: 760px;
		display: flex;
		flex-direction: column;
		gap: 44px;
	}
	.story .text {
		max-width: none;
	}
	/* The project's one other photo stands beside the story. */
	.story.aside {
		gap: clamp(40px, 6vw, 104px);
		align-items: center;
	}
	.story.aside .col {
		flex: 1 1 380px;
		max-width: 600px;
	}
	.story.aside .art {
		flex: 0 1 auto;
		width: min(calc(78svh * var(--ar)), 42%);
		aspect-ratio: var(--ar);
	}

	/* ---------- remaining photos, in rows of equal height ---------- */
	.views {
		padding: 110px var(--gutter);
		background: var(--panel);
		display: flex;
		flex-direction: column;
		gap: clamp(20px, 2.6vw, 44px);
	}
	.row {
		display: flex;
		gap: clamp(20px, 2.6vw, 44px);
		/* A row that is not full stays no taller than most of the window. */
		width: min(100%, calc(76svh * var(--sum)));
		margin: 0 auto;
	}
	.row .zoom {
		flex: var(--ar) 1 0%;
		min-width: 0;
		aspect-ratio: var(--ar);
	}

	/* ---------- foot ---------- */
	.foot {
		padding: 90px var(--gutter);
		display: flex;
		flex-wrap: wrap;
		gap: 28px;
		justify-content: space-between;
		align-items: center;
		border-bottom: 1px solid var(--line);
	}
	.next {
		display: flex;
		flex-direction: column;
		align-items: flex-end;
		gap: 8px;
		text-decoration: none;
		margin-left: auto;
	}
	.nt {
		font-family: var(--display);
		font-size: clamp(22px, 2.4vw, 30px);
		text-align: right;
	}

	/* ---------- small screens: everything in one column ---------- */
	@media (max-width: 900px) {
		.split,
		.story.aside {
			flex-direction: column;
			align-items: stretch;
		}
		.split {
			padding: 32px var(--gutter) 88px;
			gap: 40px;
		}
		.split .art,
		.story.aside .art {
			position: static;
			width: min(100%, calc(80svh * var(--ar)));
			margin: 0 auto;
		}
		.split .words,
		.story.aside .col {
			flex: none;
			max-width: none;
		}
		.inset {
			width: min(100%, calc(80svh * var(--ar)));
			margin: 20px auto 0;
		}
		.head {
			padding-top: 48px;
		}
		.cover {
			padding-bottom: 64px;
		}
		.story {
			padding-bottom: 88px;
		}
		.story.aside {
			gap: 48px;
		}
		.views {
			padding: 72px var(--gutter);
		}
	}
	@media (max-width: 700px) {
		.row {
			flex-direction: column;
			width: 100%;
		}
		.row .zoom {
			flex: none;
		}
	}
</style>
