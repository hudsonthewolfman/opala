<script lang="ts">
	import WixImage from '$lib/components/WixImage.svelte';
	import { artistFilm, images } from '$lib/content/site';
	import { wixImg } from '$lib/image';

	const pillars = [
		{
			title: 'The craft',
			text: 'Allegra studied Film and Media Arts at Biola University in Los Angeles and has been sculpting, creating and designing all her life. Her art uses raw, uncut and uncolored marine debris to tell stories through image, color, texture and shape.'
		},
		{
			title: 'The studio',
			text: 'Based in Lāwai, Kauaʻi, she makes original artwork, custom commissions and large-scale installations. Her work is available through select locally owned galleries on Kauaʻi and through commissioned projects.'
		}
	];

	const recognition = [
		{ what: 'Kauaʻi Society of Artists, 2025', as: 'Two awards' },
		{ what: 'Manu-o-Kū, Capitol Modern, Honolulu, 2026', as: 'Featured artist' },
		{ what: 'Outrigger Kauaʻi Beach Resort', as: 'Resident artist' },
		{ what: 'Journey TV, S5E3, NMG Network', as: 'Featured' }
	];

	const pastimes = [
		{ label: 'Surfing', d: 'M6 32 C 14 20, 24 16, 34 18 C 40 19, 44 24, 42 28 C 36 26, 30 28, 28 34 M4 40 C 12 36, 20 44, 28 40 S 40 36, 44 40' },
		{ label: 'Jiu-jitsu', d: 'M10 14 L38 14 L34 40 L14 40 Z M10 14 L24 26 L38 14 M18 30 L30 30 M24 26 L24 40' },
		{ label: 'Fishing', d: 'M8 40 L30 8 M30 8 C 34 18, 34 26, 30 32 M30 32 C 26 30, 24 34, 28 36 M4 42 C 12 40, 20 44, 28 42' },
		{ label: 'Family & friends', d: 'M16 18 m-5 0 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0 M32 18 m-5 0 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0 M6 40 C 8 30, 24 30, 26 40 M22 40 C 24 30, 40 30, 42 40' }
	];
</script>

<section class="intro">
	<div class="portrait">
		<div class="offset" aria-hidden="true"></div>
		<WixImage
			media={images.portrait}
			ratio={4 / 5}
			widths={[440, 880, 1320]}
			sizes="(max-width: 600px) 82vw, 440px"
			eager
		/>
	</div>
	<div class="bio">
		<div class="eyebrow r1">The artist</div>
		<h1 class="display r1">Allegra<br />Kanna Scribner</h1>
		<p class="r2">
			Born and raised on Kauaʻi, in one of Hawaiʻi’s large traditional extended families — the Kanna
			family. Like her family, she draws on values from both Hawaiian and Japanese culture: duty,
			personal responsibility, civic engagement and stewardship.
		</p>
		<p class="r2">
			Drawing on those values of mālama pono, Allegra pairs environmental care with original craft.
			Her work invites reflection on ocean stewardship, preservation of place, and the hidden impact
			of plastic pollution.
		</p>
	</div>
</section>

<section class="film" aria-labelledby="film-title">
	<div class="film-head">
		<h2 id="film-title" class="eyebrow">Film</h2>
		<span class="eyebrow sm">5 min · with sound</span>
	</div>
	<!-- svelte-ignore a11y_media_has_caption -->
	<video controls playsinline preload="none" poster={wixImg(images.shoreline, { w: 1600, q: 80 })}>
		{#each artistFilm as src (src)}
			<source {src} type="video/mp4" />
		{/each}
	</video>
</section>

<section class="pillars">
	{#each pillars as pillar, i (pillar.title)}
		<div>
			<span class="eyebrow sm">0{i + 1}</span>
			<h2 class="display">{pillar.title}</h2>
			<p class="body">{pillar.text}</p>
		</div>
	{/each}
	<div>
		<span class="eyebrow sm">03</span>
		<h2 class="display">The residency</h2>
		<p class="body">
			As Resident Artist at Outrigger Kauaʻi Beach Resort, she leads hands-on art workshops, her
			reproductions hang in guest rooms, and her permanent installation,
			<a href="/work">Nā Moku Hoʻomau</a>, greets guests in the lobby.
		</p>
	</div>
</section>

<section class="recognition">
	<div class="zoom shot">
		<WixImage
			media={images.sorting}
			ratio={4 / 3}
			widths={[640, 1000, 1500]}
			sizes="(max-width: 900px) 88vw, 50vw"
		/>
	</div>
	<div class="list">
		<h2 class="eyebrow">Recognition</h2>
		<ul>
			{#each recognition as item (item.what)}
				<li><span>{item.what}</span><span class="eyebrow sm">{item.as}</span></li>
			{/each}
		</ul>
	</div>
</section>

<section class="away">
	<h2 class="display">When she’s not collecting ʻōpala…</h2>
	<ul>
		{#each pastimes as pastime (pastime.label)}
			<li>
				<span class="ring">
					<svg width="40" height="40" viewBox="0 0 48 48" aria-hidden="true">
						<path d={pastime.d} fill="none" stroke="#0F1A2A" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" />
					</svg>
				</span>
				<span class="eyebrow sm">{pastime.label}</span>
			</li>
		{/each}
	</ul>
	<a class="line-link" href="/enquire">Talk story with Allegra</a>
</section>

<style>
	.intro {
		padding: 96px var(--gutter) 140px;
		display: flex;
		flex-wrap: wrap;
		gap: 88px;
		align-items: center;
		justify-content: center;
	}
	.portrait {
		position: relative;
		flex: 0 1 440px;
		min-width: 0;
	}
	.offset {
		position: absolute;
		inset: 18px -18px -18px 18px;
		border: 1px solid var(--haze);
	}
	.portrait :global(img) {
		position: relative;
		display: block;
		width: 100%;
		height: auto;
		aspect-ratio: 4 / 5;
		object-fit: cover;
		background: #d9dee3;
	}
	.bio {
		flex: 1 1 420px;
		max-width: 560px;
		display: flex;
		flex-direction: column;
		gap: 26px;
	}
	h1 {
		font-size: clamp(44px, 5vw, 76px);
		line-height: 1.04;
	}
	.bio p {
		font-size: 18px;
		line-height: 1.85;
		color: var(--slate);
	}

	.pillars {
		padding: 140px var(--gutter);
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
		gap: 56px;
	}
	.pillars > div {
		display: flex;
		flex-direction: column;
		gap: 18px;
		padding-top: 28px;
		border-top: 1px solid var(--line-strong);
	}
	.pillars h2 {
		font-size: 28px;
	}

	.recognition {
		padding: 0 var(--gutter) 140px;
		display: flex;
		flex-wrap: wrap;
		gap: 80px;
		align-items: center;
	}
	.shot {
		flex: 1 1 520px;
		min-width: 0;
		aspect-ratio: 4 / 3;
		background: #172131;
	}
	.shot :global(img) {
		width: 100%;
		height: 100%;
		object-fit: cover;
		display: block;
	}
	.list {
		flex: 1 1 380px;
		max-width: 520px;
		display: flex;
		flex-direction: column;
		gap: 22px;
	}
	.list ul {
		margin: 0;
		padding: 0;
		list-style: none;
		border-top: 1px solid var(--line);
	}
	.list li {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		gap: 24px;
		padding: 20px 0;
		border-bottom: 1px solid var(--line);
		font-size: 17px;
	}
	.list li .eyebrow {
		text-align: right;
		flex: none;
	}

	.away {
		padding: 120px var(--gutter);
		background: var(--panel);
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 48px;
		text-align: center;
	}
	.away h2 {
		font-style: italic;
		font-size: clamp(28px, 2.8vw, 40px);
	}
	.away ul {
		margin: 0;
		padding: 0;
		list-style: none;
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: 40px;
	}
	.away li {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 16px;
		width: 150px;
	}
	.away li .eyebrow {
		color: var(--ink);
	}
	.ring {
		width: 88px;
		height: 88px;
		border: 1px solid var(--haze);
		border-radius: 50%;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	/* ---------- film ---------- */
	.film {
		padding: 0 var(--gutter) 20px;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 20px;
	}
	.film-head {
		width: min(100%, 1180px);
		display: flex;
		flex-wrap: wrap;
		gap: 8px 24px;
		justify-content: space-between;
		align-items: baseline;
	}
	.film video {
		display: block;
		width: min(100%, 1180px);
		aspect-ratio: 16 / 9;
		background: var(--night);
	}

	@media (max-width: 700px) {
		.intro {
			padding: 56px var(--gutter) 96px;
			gap: 64px;
		}
		.portrait {
			margin-right: 18px;
		}
		.away {
			padding: 88px var(--gutter);
		}
		.pillars {
			padding: 96px var(--gutter);
		}
		.recognition {
			gap: 48px;
			padding-bottom: 96px;
		}
		.list li {
			flex-direction: column;
			gap: 6px;
		}
		.list li .eyebrow {
			text-align: left;
		}
	}
</style>
