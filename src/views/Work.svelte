<script lang="ts">
	import WixImage from '$lib/components/WixImage.svelte';
	import { images } from '$lib/content/site';
	import { families, studioWorks, type Family } from '$lib/content/studio';

	import type { Project } from '$lib/types';

	type Props = {
		data: {
			projects: (Pick<Project, 'slug' | 'title' | 'subtitle' | 'year' | 'cover'> & { blurb: string })[];
		};
	};

	let { data }: Props = $props();

	const featured = $derived(data.projects[0]);
	const number = (i: number) => String(i + 1).padStart(2, '0');

	/** Every project after the featured one, with the number it carries in the portfolio. */
	const others = $derived(
		data.projects.map((project, index) => ({ project, index })).filter(({ index }) => index > 0)
	);

	let family = $state<Family | 'all'>('all');
	const works = $derived(studioWorks.filter((w) => family === 'all' || w.family === family));
</script>

<section class="head">
	<div>
		<div class="eyebrow r1">The work</div>
		<h1 class="display r1">Portfolio</h1>
	</div>
	<p class="body r2">
		A small collection out of many larger projects — both inspirations and custom commissions. Every
		piece is made from ʻōpala collected on Kauaʻi’s shores.
	</p>
</section>

{#if featured?.cover}
	<section class="featured">
		<a href="/work/{featured.slug}">
			<div class="zoom">
				<WixImage media={featured.cover} ratio={21 / 9} widths={[800, 1400, 2200]} sizes="88vw" eager />
			</div>
			<div class="band">
				<div>
					<span class="eyebrow sm">
						Featured commission{featured.year ? ` · ${featured.year}` : ''}
					</span>
					<span class="name">
						{featured.title}
						{#if featured.subtitle}<i>{featured.subtitle}</i>{/if}
					</span>
				</div>
				<span class="more">Read the story →</span>
			</div>
		</a>
	</section>
{/if}

<section class="projects">
	<div class="intro">
		<div class="eyebrow">Large projects</div>
		<h2 class="display">Commissions &amp; installations</h2>
	</div>
	{#each others as { project, index }, i (project.slug)}
		<article class:flip={i % 2 === 1}>
			{#if project.cover}
				<a
					class="shot zoom"
					href="/work/{project.slug}"
					style="--ar:{(project.cover.w / project.cover.h).toFixed(4)}"
					tabindex="-1"
					aria-hidden="true"
				>
					<WixImage media={project.cover} alt="" widths={[400, 700, 1000]} sizes="(max-width: 800px) 88vw, 480px" />
				</a>
			{/if}
			<div class="about">
				<span class="eyebrow sm">{number(index)}{project.year ? ` · ${project.year}` : ''}</span>
				<h3 class="display">
					{project.title}{#if project.subtitle}&nbsp;<i>{project.subtitle}</i>{/if}
				</h3>
				{#if project.blurb}<p class="body">{project.blurb}</p>{/if}
				<a class="line-link" href="/work/{project.slug}" aria-label="Read the story of {project.title}">
					Read the story
				</a>
			</div>
		</article>
	{/each}
</section>

<section class="studio">
	<div class="studio-head">
		<div>
			<div class="eyebrow">Original works</div>
			<h2 class="display">From the studio</h2>
		</div>
		<div class="filters" role="group" aria-label="Filter by color">
			{#each families as f (f.id)}
				<button type="button" aria-pressed={family === f.id} onclick={() => (family = f.id)}>
					{f.label}
				</button>
			{/each}
		</div>
	</div>
	<div class="masonry">
		{#each works as work (work.image.id)}
			<figure>
				<div class="zoom">
					<WixImage media={work.image} widths={[400, 700, 1000]} sizes="(max-width: 700px) 88vw, 28vw" />
				</div>
				<figcaption>
					<div>
						{#if work.title}
							<span class="wt">“{work.title}”</span>
							<span class="eyebrow sm">Marine debris</span>
						{/if}
					</div>
					<div class="dots" aria-hidden="true">
						{#each work.palette as color (color)}<span style="background:{color}"></span>{/each}
					</div>
				</figcaption>
			</figure>
		{/each}
	</div>
</section>

<section class="commission">
	<WixImage media={images.colorsOfTheSea} alt="" ratio={2} widths={[800, 1600]} sizes="100vw" />
	<div class="eyebrow">Commissions</div>
	<h2 class="display">Commission a work<br /><i>for your space.</i></h2>
	<a class="line-link" href="/enquire?topic=commission">Begin a conversation</a>
</section>

<style>
	.head {
		padding: 96px var(--gutter) 72px;
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		align-items: flex-end;
		gap: 40px;
	}
	.head > div {
		display: flex;
		flex-direction: column;
		gap: 22px;
	}
	h1 {
		font-size: clamp(56px, 7.2vw, 112px);
		line-height: 0.98;
	}
	.head p {
		max-width: 40ch;
	}

	.featured {
		padding: 0 var(--gutter) 140px;
	}
	.featured a {
		display: block;
		position: relative;
		text-decoration: none;
		color: #fff;
	}
	.featured a:hover {
		opacity: 1;
	}
	.featured .zoom {
		/* Wide and shallow, but never shorter than 360px and never wider than the page. */
		width: 100%;
		height: max(360px, calc((100vw - 2 * var(--gutter)) * 9 / 21));
		background: #d9c9ae;
	}
	.featured :global(img) {
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: 50% 38%;
		display: block;
	}
	.band {
		position: absolute;
		left: 0;
		right: 0;
		bottom: 0;
		display: flex;
		justify-content: space-between;
		align-items: flex-end;
		flex-wrap: wrap;
		gap: 16px;
		padding: 40px 44px;
		background: rgba(15, 26, 42, 0.62);
	}
	.band > div {
		display: flex;
		flex-direction: column;
		gap: 10px;
	}
	.band .eyebrow {
		color: #dce6ee;
	}
	.name {
		font-family: var(--display);
		font-size: clamp(30px, 3.4vw, 52px);
		line-height: 1.05;
	}
	.name i {
		font-size: 0.6em;
		color: #dce6ee;
	}
	.more {
		font-family: var(--sans);
		font-size: 11px;
		letter-spacing: 0.42em;
		text-transform: uppercase;
	}

	/* One commission per row: a medium photo on one side, its story on the other, switching sides. */
	.projects {
		padding: 0 var(--gutter) 150px;
		display: flex;
		flex-direction: column;
		align-items: center;
	}
	.intro {
		width: min(100%, 1080px);
		display: flex;
		flex-direction: column;
		gap: 20px;
		padding-bottom: 56px;
	}
	h2 {
		font-size: clamp(34px, 3.2vw, 48px);
		line-height: 1.1;
	}
	article {
		width: min(100%, 1080px);
		display: flex;
		align-items: center;
		gap: clamp(36px, 6vw, 96px);
		padding: 64px 0;
		border-top: 1px solid var(--line);
	}
	article.flip {
		flex-direction: row-reverse;
	}
	/* The photo column is the same width in every row; the photo keeps its own shape inside it. */
	.shot {
		flex: 0 0 44%;
		display: flex;
		justify-content: center;
	}
	.shot :global(img) {
		display: block;
		width: min(100%, calc(430px * var(--ar)));
		height: auto;
		aspect-ratio: var(--ar);
		object-fit: cover;
	}
	.shot:hover {
		opacity: 1;
	}
	.about {
		flex: 1 1 0;
		min-width: 0;
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 16px;
	}
	h3 {
		font-size: clamp(28px, 2.8vw, 42px);
		line-height: 1.1;
		margin: 0;
	}
	h3 i {
		font-size: 0.66em;
	}
	.about p {
		max-width: 46ch;
		/* The opening lines of the story; the rest is on the project's page. */
		display: -webkit-box;
		-webkit-box-orient: vertical;
		-webkit-line-clamp: 3;
		line-clamp: 3;
		overflow: hidden;
	}
	.about .line-link {
		margin-top: 6px;
	}

	.studio {
		padding: 0 var(--gutter) 150px;
		display: flex;
		flex-direction: column;
		gap: 48px;
	}
	.studio-head {
		display: flex;
		justify-content: space-between;
		align-items: flex-end;
		flex-wrap: wrap;
		gap: 24px;
		border-bottom: 1px solid var(--line);
		padding-bottom: 28px;
	}
	.studio-head > div:first-child {
		display: flex;
		flex-direction: column;
		gap: 18px;
	}
	.filters {
		display: flex;
		flex-wrap: wrap;
		gap: 0 28px;
	}
	.filters button {
		background: none;
		border: 0;
		border-bottom: 1px solid transparent;
		padding: 10px 0;
		min-height: 44px;
		cursor: pointer;
		font-family: var(--sans);
		font-size: 11px;
		letter-spacing: 0.32em;
		text-transform: uppercase;
		color: var(--mist);
	}
	.filters button[aria-pressed='true'] {
		color: var(--ink);
		border-bottom-color: var(--ink);
	}
	.masonry {
		columns: 3 300px;
		column-gap: 44px;
	}
	figure {
		break-inside: avoid;
		display: flex;
		flex-direction: column;
		gap: 16px;
		margin: 0 0 56px;
	}
	figure :global(img) {
		width: 100%;
		height: auto;
		display: block;
	}
	figcaption {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 16px;
	}
	figcaption > div:first-child {
		display: flex;
		flex-direction: column;
		gap: 6px;
	}
	.wt {
		font-family: var(--display);
		font-style: italic;
		font-size: 18px;
		line-height: 1.35;
	}
	.dots {
		display: flex;
		gap: 5px;
		flex: none;
	}
	.dots span {
		display: block;
		width: 14px;
		height: 14px;
		border-radius: 50%;
	}

	.commission {
		position: relative;
		padding: 150px 8vw;
		overflow: hidden;
		background: var(--night);
		color: #edeeec;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 30px;
		text-align: center;
	}
	.commission :global(img) {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
		opacity: 0.28;
	}
	.commission > :global(:not(img)) {
		position: relative;
	}
	.commission .eyebrow {
		color: #a2c5dd;
	}
	.commission h2 {
		font-size: clamp(36px, 4.4vw, 68px);
		line-height: 1.08;
	}
	.commission h2 i {
		color: inherit;
	}
	.commission .line-link {
		color: #edeeec;
	}

	@media (max-width: 700px) {
		.head {
			padding-top: 64px;
		}
		.featured,
		.projects,
		.studio {
			padding-bottom: 96px;
		}
		.band {
			position: static;
			padding: 24px;
			background: var(--ink);
		}
		.featured .zoom {
			height: auto;
			aspect-ratio: 3 / 2;
		}
		article,
		article.flip {
			flex-direction: column;
			align-items: stretch;
			gap: 28px;
			padding: 48px 0;
		}
		.shot {
			flex: none;
		}
		.intro {
			padding-bottom: 40px;
		}
		.commission {
			padding: 96px 8vw;
		}
	}
</style>
