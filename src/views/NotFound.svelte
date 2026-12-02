<script lang="ts">
	import WaveMark from '$lib/components/WaveMark.svelte';

	let { status = 404 }: { status?: number } = $props();
</script>

<section>
	<WaveMark />
	<div class="eyebrow">{status}</div>
	<h1 class="display">
		{status === 404 ? 'Washed out to sea.' : 'Something went wrong.'}
	</h1>
	<p class="body">
		{status === 404
			? 'That page could not be found.'
			: 'Please try again in a moment.'}
	</p>
	<a class="line-link" href="/work">View the work</a>
</section>

<style>
	section {
		min-height: 60vh;
		padding: 120px var(--gutter);
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 24px;
		text-align: center;
	}
	h1 {
		font-size: clamp(40px, 5vw, 72px);
	}
</style>
