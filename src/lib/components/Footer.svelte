<script lang="ts">
	import { images, site } from '$lib/content/site';
	import WixImage from './WixImage.svelte';
</script>

<footer>
	<WixImage media={images.logo} alt="ʻŌpala Art stamp logo" png widths={[200, 400]} sizes="200px" />
	<div class="motto">
		<p class="haw" lang="haw">
			Mālama kekahi i kekahi.<br />Mālama ka ʻāina.<br />Mālama i ke kai.
		</p>
		<p class="en">Care for each other. Care for the land. Care for the ocean.</p>
	</div>
	<div class="contact">
		<span>{site.artist}</span>
		<a href="mailto:{site.email}">{site.email}</a>
		<a href={site.instagram.url}>{site.instagram.handle}</a>
		<span>{site.studio}</span>
	</div>
	<nav aria-label="Footer">
		<a href="/">home</a>
		<a href="/work">work</a>
		<a href="/artist">about</a>
		<a href="/collect">shop</a>
		<a href="/enquire">contact</a>
	</nav>
</footer>

<style>
	footer {
		padding: 104px 5vw 44px;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 44px;
		text-align: center;
		color: #2f4a5c;
		background: var(--paper);
	}
	footer :global(img) {
		width: 200px;
		height: auto;
	}
	footer a {
		color: #2f4a5c;
	}
	.motto {
		display: flex;
		flex-direction: column;
		gap: 6px;
	}
	.haw {
		font-family: var(--display);
		font-style: italic;
		font-size: clamp(26px, 3vw, 40px);
		line-height: 1.4;
		color: #4e86ab;
	}
	.en {
		font-size: 16px;
		color: #616366;
	}
	.contact {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: 12px 36px;
		font-family: var(--sans);
		font-weight: 300;
		font-size: 15px;
		color: #616366;
	}
	nav {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: 4px 24px;
		font-family: var(--sans);
		font-weight: 200;
		font-size: 14px;
		letter-spacing: 0.08em;
	}
	nav a {
		display: inline-flex;
		align-items: center;
		min-height: 44px;
	}
</style>
