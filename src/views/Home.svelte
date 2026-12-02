<script lang="ts">
	import type { Snippet } from 'svelte';
	import WaveMark from '$lib/components/WaveMark.svelte';
	import WixImage from '$lib/components/WixImage.svelte';
	import { homeHero, images, nav, site } from '$lib/content/site';
	import { studioWorks } from '$lib/content/studio';

	import type { Media } from '$lib/types';

	type Props = {
		data: {
			cartCount: number;
			featured: {
				slug: string;
				title: string;
				subtitle?: string;
				year?: string;
				image: Media | null;
				blurb: string;
			};
		};
		/** The "From shoreline to fine art" animation, placed between the intro and the commission. */
		children?: Snippet;
	};

	let { data, children }: Props = $props();

	const selected = studioWorks
		.filter((w) => w.home !== undefined)
		.sort((a, b) => (a.home ?? 0) - (b.home ?? 0));
	const number = (i: number) => String(i + 1).padStart(2, '0');
</script>

<section class="hero">
	<div class="photo">
		<WixImage
			media={homeHero.image}
			style="object-position:{homeHero.focus}"
			ratio={0.9}
			widths={[640, 1000, 1600]}
			sizes="(max-width: 900px) 100vw, 55vw"
			eager
			class="kb"
		/>
		<nav aria-label="Main">
			{#each nav as link (link.href)}
				<a href={link.href}>{link.label}</a>
			{/each}
			{#if data.cartCount > 0}
				<a href="/cart">Cart ({data.cartCount})</a>
			{/if}
		</nav>
		<div class="caption">
			{#if homeHero.title}<span>“{homeHero.title}”</span>{/if}
			<span class:dim={Boolean(homeHero.title)}>Marine debris · Kauaʻi</span>
		</div>
	</div>

	<div class="intro">
		<div class="logo">
			<WixImage media={images.logo} png widths={[192, 384]} sizes="96px" eager />
		</div>
		<div class="words">
			<WaveMark class="r1" />
			<h1 class="display r1">Ocean Plastics<br /><i>Reimagined.</i></h1>
			<p class="r2">
				Fine art composed entirely of marine debris gathered on Kauaʻi’s shore — uncut, uncolored,
				placed exactly as found.
			</p>
			<div class="cta r3"><a class="line-link" href="/work">View the work</a></div>
		</div>
		<div class="sections" aria-hidden="true">
			<span class="on"><span class="tick"></span>01</span><span>02</span><span>03</span><span>04</span>
		</div>
		<div class="scroll" aria-hidden="true">Scroll ↓</div>
	</div>
</section>

<section class="opala">
	<div class="eyebrow">02 — ʻŌpala</div>
	<div class="definition">
		<div class="word" lang="haw">ʻōpala:</div>
		<div class="meaning">Hawaiian word for trash, rubbish, litter, waste.</div>
	</div>
	<p>
		Kauaʻi — perfectly situated in the Pacific as the crown of the Hawaiian island chain and the
		Garden Isle of paradise. She is also perfectly situated to carry the burden of ʻōpala, washing
		in hourly from thousands of miles away. The consequences of plastic pollution, poor
		international fishing practices and foreign neglect wash up on Kauaʻi’s shores and threaten her
		ecosystems, species and sacred legacy.
	</p>
	<div class="eyebrow sm seen">As seen on Journey TV · S5E3 · NMG Network</div>
</section>

{@render children?.()}

<section class="commission">
	<div class="zoom shot">
		{#if data.featured.image}
			<WixImage
				media={data.featured.image}
				ratio={3 / 2}
				widths={[640, 1000, 1600]}
				sizes="(max-width: 900px) 88vw, 55vw"
			/>
		{/if}
	</div>
	<div class="about">
		<div class="eyebrow">
			04 — Commission{data.featured.year ? ` · ${data.featured.year}` : ''}
		</div>
		<h2 class="display">{data.featured.title}</h2>
		{#if data.featured.subtitle}
			<div class="sub">{data.featured.subtitle}</div>
		{/if}
		<p class="body">{data.featured.blurb}</p>
		<a class="line-link" href="/work/{data.featured.slug}">Read the story</a>
	</div>
</section>

<section class="works">
	<div class="works-head">
		<div>
			<div class="eyebrow">05 — Portfolio</div>
			<h2 class="display">Selected Works</h2>
			<p class="body">
				Browse a collection of original works, each piece reflecting a quiet dialogue between ocean,
				material and place.
			</p>
		</div>
		<a class="line-link" href="/work">All work</a>
	</div>

	<div class="sequence">
		{#each selected as work, i (work.image.id)}
			<article class:flip={i % 2 === 1}>
				<div class="zoom art">
					<WixImage
						media={work.image}
						widths={[400, 700, 1000]}
						sizes="(max-width: 760px) 88vw, 28vw"
					/>
				</div>
				<div class="palette" role="img" aria-label="Color palette drawn from {work.title}">
					{#each work.palette as color (color)}
						<span style="background:{color}"></span>
					{/each}
				</div>
				<div class="label">
					<span class="eyebrow sm num">{number(i)}</span>
					<span class="rule"></span>
					<span class="title">“{work.title}”</span>
					<span class="eyebrow sm">Marine debris</span>
				</div>
			</article>
		{/each}
	</div>

	<div class="follow">
		<WaveMark />
		<p>
			For new and recent designs, and the most up-to-date journal,<br />follow along on Instagram.
		</p>
		<a class="insta" href={site.instagram.url}>
			<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
				<rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="1.6" />
				<circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="1.6" />
				<circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" />
			</svg>
			{site.instagram.handle}
		</a>
	</div>
</section>

<style>
	/* ---------- hero ---------- */
	.hero {
		display: flex;
		/* The opening screen always fills the window, however tall it is. */
		height: max(640px, 100svh);
		overflow: hidden;
	}
	.photo {
		position: relative;
		flex: 1.2 1 600px;
		min-width: 0;
		overflow: hidden;
		background: #172131;
	}
	.photo :global(img) {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
	}
	@keyframes drift {
		from {
			transform: scale(1.08);
		}
		to {
			transform: scale(1);
		}
	}
	.photo :global(.kb) {
		animation: drift 9s var(--ease) both;
	}
	.photo nav {
		position: absolute;
		top: 24px;
		left: 48px;
		right: 24px;
		display: flex;
		flex-wrap: wrap;
		gap: 0 36px;
		font-family: var(--sans);
		font-weight: 300;
		font-size: 11px;
		letter-spacing: 0.32em;
		text-transform: uppercase;
	}
	.photo nav a {
		display: inline-flex;
		align-items: center;
		min-height: 44px;
		color: #fff;
		text-decoration: none;
	}
	.caption {
		position: absolute;
		left: 48px;
		bottom: 40px;
		display: flex;
		flex-direction: column;
		gap: 6px;
		font-family: var(--sans);
		font-weight: 300;
		font-size: 11px;
		letter-spacing: 0.24em;
		text-transform: uppercase;
		color: rgba(255, 255, 255, 0.88);
	}
	.caption .dim {
		color: rgba(255, 255, 255, 0.72);
	}
	/* A soft shade at the top and bottom of the photo, so the white menu and caption stay readable. */
	.photo::after {
		content: '';
		position: absolute;
		inset: 0;
		pointer-events: none;
		background:
			linear-gradient(to bottom, rgba(11, 20, 32, 0.55), rgba(11, 20, 32, 0) 120px),
			linear-gradient(to top, rgba(11, 20, 32, 0.5), rgba(11, 20, 32, 0) 110px);
	}
	.photo nav,
	.caption {
		z-index: 1;
	}

	.intro {
		position: relative;
		flex: 1 1 460px;
		min-width: 0;
		display: flex;
		flex-direction: column;
		justify-content: center;
		padding: 0 100px 0 4vw;
	}
	.logo {
		position: absolute;
		top: 40px;
		right: 48px;
		line-height: 0;
		opacity: 0.92;
	}
	.logo :global(img) {
		width: 96px;
		height: auto;
	}
	.words {
		display: flex;
		flex-direction: column;
		gap: 30px;
		max-width: 540px;
	}
	h1 {
		font-size: clamp(44px, 5.4vw, 82px);
		line-height: 1.04;
	}
	.words p {
		margin-left: 4vw;
		max-width: 290px;
		font-size: 15px;
		line-height: 1.75;
		color: var(--slate);
	}
	.cta {
		margin-left: 2vw;
	}
	.sections {
		position: absolute;
		right: 48px;
		top: 50%;
		transform: translateY(-50%);
		display: flex;
		flex-direction: column;
		gap: 22px;
		align-items: flex-end;
		font-family: var(--sans);
		font-weight: 300;
		font-size: 11px;
		letter-spacing: 0.12em;
		color: var(--haze);
	}
	.sections .on {
		color: var(--ink);
		display: flex;
		align-items: center;
		gap: 10px;
	}
	.tick {
		display: block;
		width: 44px;
		height: 1px;
		background: var(--ink);
	}
	.scroll {
		position: absolute;
		right: 48px;
		bottom: 40px;
		font-family: var(--sans);
		font-weight: 300;
		font-size: 11px;
		letter-spacing: 0.24em;
		color: var(--mist);
	}

	/* ---------- ʻōpala ---------- */
	.opala {
		padding: 150px 8vw 140px;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 44px;
	}
	.definition {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: center;
		gap: 16px 48px;
		font-family: var(--display);
		font-style: italic;
		color: var(--slate);
	}
	.word {
		font-size: clamp(64px, 7.4vw, 112px);
		line-height: 1;
		letter-spacing: 0.01em;
	}
	.meaning {
		max-width: 15ch;
		font-size: clamp(22px, 2vw, 30px);
		line-height: 1.4;
	}
	.opala p {
		max-width: 64ch;
		font-size: 18px;
		line-height: 1.85;
		letter-spacing: 0.02em;
		color: #4a5563;
		text-align: center;
	}
	.seen {
		color: var(--mist);
		text-align: center;
	}

	/* ---------- commission ---------- */
	.commission {
		padding: 150px var(--gutter);
		display: flex;
		flex-wrap: wrap;
		gap: 72px;
		align-items: center;
	}
	.shot {
		display: block;
		flex: 1.5 1 560px;
		min-width: 0;
		aspect-ratio: 3 / 2;
		background: #d9c9ae;
	}
	.shot :global(img) {
		width: 100%;
		height: 100%;
		object-fit: cover;
		display: block;
	}
	.about {
		flex: 1 1 340px;
		max-width: 440px;
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 26px;
	}
	.about h2 {
		font-size: clamp(40px, 3.8vw, 58px);
		line-height: 1.08;
		max-width: 8ch;
	}
	.sub {
		font-family: var(--display);
		font-style: italic;
		font-size: 20px;
		color: var(--slate);
	}

	/* ---------- selected works ---------- */
	.works {
		padding: 20px var(--gutter) 150px;
		display: flex;
		flex-direction: column;
		gap: 48px;
	}
	.works-head {
		display: flex;
		justify-content: space-between;
		align-items: flex-end;
		flex-wrap: wrap;
		gap: 20px;
	}
	.works-head > div {
		display: flex;
		flex-direction: column;
		gap: 18px;
	}
	.works-head h2 {
		font-size: clamp(36px, 3.4vw, 50px);
	}
	.works-head p {
		max-width: 46ch;
		line-height: 1.8;
	}
	.sequence {
		display: flex;
		flex-direction: column;
		gap: 120px;
		padding-top: 40px;
	}
	article {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		grid-template-areas: 'art palette label';
		gap: 4vw;
		align-items: center;
	}
	article.flip {
		grid-template-areas: 'label palette art';
	}
	.art {
		grid-area: art;
	}
	.art :global(img) {
		width: 100%;
		height: auto;
		display: block;
	}
	.palette {
		grid-area: palette;
		justify-self: center;
		display: flex;
		flex-direction: column;
		gap: 20px;
	}
	.palette span {
		display: block;
		width: 96px;
		height: 96px;
		border-radius: 50%;
	}
	.label {
		grid-area: label;
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 16px;
	}
	.flip .label {
		align-items: flex-end;
		text-align: right;
	}
	.num {
		color: var(--mist);
	}
	.rule {
		display: block;
		width: 28px;
		height: 1px;
		background: var(--haze);
	}
	.title {
		font-family: var(--display);
		font-style: italic;
		font-size: 24px;
		line-height: 1.35;
		max-width: 14ch;
	}

	.follow {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 14px;
		padding-top: 40px;
		text-align: center;
	}
	.follow p {
		font-family: var(--display);
		font-style: italic;
		font-size: 22px;
		line-height: 1.5;
	}
	.insta {
		display: inline-flex;
		align-items: center;
		gap: 12px;
		min-height: 44px;
		text-decoration: none;
		border-bottom: 1px solid var(--ink);
		font-family: var(--sans);
		font-size: 11px;
		letter-spacing: 0.36em;
		text-transform: uppercase;
	}

	/* ---------- small screens ---------- */
	@media (max-width: 900px) {
		.hero {
			flex-direction: column;
			height: auto;
			min-height: 100svh;
		}
		.photo {
			/* The photo takes whatever height the words leave, so the two together fill the screen. */
			flex: 1 0 340px;
		}
		.photo nav {
			left: 6vw;
			gap: 0 22px;
			letter-spacing: 0.24em;
		}
		.caption {
			left: 6vw;
			bottom: 24px;
		}
		.intro {
			flex: none;
			padding: 48px 6vw 56px;
		}
		.logo,
		.sections,
		.scroll {
			display: none;
		}
		.opala,
		.commission {
			padding-top: 96px;
			padding-bottom: 96px;
		}
		.commission {
			gap: 40px;
		}
	}

	@media (max-width: 760px) {
		.sequence {
			gap: 88px;
		}
		article,
		article.flip {
			grid-template-columns: 1fr;
			grid-template-areas: 'art' 'palette' 'label';
			gap: 24px;
		}
		.palette {
			flex-direction: row;
			justify-self: start;
			gap: 12px;
		}
		.palette span {
			width: 44px;
			height: 44px;
		}
		.flip .label {
			align-items: flex-start;
			text-align: left;
		}
		.title {
			max-width: none;
		}
		.follow p br {
			display: none;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.photo :global(.kb) {
			animation: none;
		}
	}

	/* Five links on one row on a phone. */
	@media (max-width: 480px) {
		.photo nav {
			gap: 0 14px;
			letter-spacing: 0.18em;
		}
	}
</style>
