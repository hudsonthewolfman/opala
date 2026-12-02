<script lang="ts">
	import WaveMark from '$lib/components/WaveMark.svelte';
</script>

<section>
	<WaveMark />
	<h1 class="display"><i>Mahalo.</i></h1>
	<p class="body">
		Your order is in. A confirmation is on its way to your inbox, and Allegra will begin composing
		your wave.
	</p>
	<a class="line-link" href="/work">See more of the work</a>
</section>

<style>
	section {
		min-height: 60vh;
		padding: 120px var(--gutter);
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 26px;
		text-align: center;
	}
	h1 {
		font-size: clamp(48px, 5vw, 76px);
	}
	h1 i {
		color: var(--ink);
	}
	p {
		max-width: 44ch;
	}
</style>
