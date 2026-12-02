<script lang="ts">
	import { images, nav } from '$lib/content/site';
	import WixImage from './WixImage.svelte';

	let { cartCount = 0, pathname = '' }: { cartCount?: number; pathname?: string } = $props();

	const isCurrent = (href: string) => pathname === href || pathname.startsWith(href + '/');
</script>

<header>
	<a class="logo" href="/" aria-label="ʻŌpala Art — home">
		<WixImage media={images.logo} png widths={[184, 368]} sizes="92px" eager />
	</a>
	<nav aria-label="Main">
		{#each nav as link (link.href)}
			<a href={link.href} aria-current={isCurrent(link.href) ? 'page' : undefined}>{link.label}</a>
		{/each}
		{#if cartCount > 0}
			<a href="/cart" aria-current={isCurrent('/cart') ? 'page' : undefined}>Cart ({cartCount})</a>
		{/if}
	</nav>
</header>

<style>
	header {
		display: flex;
		flex-wrap: wrap;
		gap: 12px 20px;
		align-items: center;
		justify-content: space-between;
		padding: 30px 48px;
		background: var(--paper);
		border-bottom: 1px solid #dcdfe2;
	}
	.logo {
		display: block;
		line-height: 0;
	}
	.logo :global(img) {
		width: 92px;
		height: auto;
	}
	nav {
		display: flex;
		flex-wrap: wrap;
		gap: 4px 36px;
		align-items: center;
		font-family: var(--sans);
		font-weight: 300;
		font-size: 11px;
		letter-spacing: 0.32em;
		text-transform: uppercase;
	}
	nav a {
		display: inline-flex;
		align-items: center;
		min-height: 44px;
		padding: 10px 0;
		text-decoration: none;
		border-bottom: 1px solid transparent;
	}
	nav a[aria-current='page'] {
		border-bottom-color: var(--ink);
	}

	@media (max-width: 640px) {
		header {
			padding: 20px 6vw;
		}
		nav {
			gap: 0 22px;
			letter-spacing: 0.24em;
		}
	}

	/* Five links on one row on a phone. */
	@media (max-width: 480px) {
		nav {
			gap: 0 14px;
			letter-spacing: 0.18em;
		}
	}
</style>
