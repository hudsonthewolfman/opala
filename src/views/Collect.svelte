<script lang="ts">
	import WavePreview, { paletteFor } from '$lib/components/WavePreview.svelte';
	import WixImage from '$lib/components/WixImage.svelte';
	import { images } from '$lib/content/site';

	import type { Product } from '$lib/types';

	type Props = {
		data: { product: Product; canBuy: boolean };
		/** Outcome of the last Add to cart / Buy now, if this page is the answer to one. */
		form?: { error?: string; added?: boolean; count?: number } | null;
	};

	let { data, form = null }: Props = $props();

	const product = $derived(data.product);

	const kind = (name: string) =>
		/shape/i.test(name) ? 'shape' : /colou?r/i.test(name) ? 'color' : 'select';

	// Start on the rainbow wave when it is offered, otherwise each option's first choice.
	// svelte-ignore state_referenced_locally
	let chosen = $state<Record<string, string>>(
		Object.fromEntries(
			data.product.options.map((o) => [
				o.name,
				(kind(o.name) === 'color' && o.choices.find((c) => /rainbow/i.test(c))) || o.choices[0] || ''
			])
		)
	);

	const colorOption = $derived(product.options.find((o) => kind(o.name) === 'color'));
	const shapeOption = $derived(product.options.find((o) => kind(o.name) === 'shape'));

	const variant = $derived(
		product.variants.find((v) => Object.entries(v.choices).every(([name, value]) => chosen[name] === value))
	);
	const price = $derived(variant?.formattedPrice || product.formattedPrice);
	const shownPrice = $derived(price.replace(/\.00$/, ''));

	/** "Almond Barrel (landscape)" → title + small caption */
	const split = (choice: string) => {
		const m = choice.match(/^(.*?)\s*\((.*)\)\s*$/);
		return m ? { label: m[1], sub: m[2] } : { label: choice, sub: '' };
	};
	const swatch = (choice: string) => {
		const p = paletteFor(choice);
		return `conic-gradient(${p.map((c, j) => `${c} ${(j * 100) / p.length}% ${((j + 1) * 100) / p.length}%`).join(',')})`;
	};

	let busy = $state(false);
</script>

<section class="product">
	<div class="visual">
		{#if colorOption && shapeOption}
			<WavePreview color={chosen[colorOption.name]} shape={chosen[shapeOption.name]} />
			<div class="eyebrow sm note">Live preview — every wave is unique, so yours will differ</div>
		{/if}
		{#each product.media as photo (photo.id)}
			<figure>
				<div class="zoom">
					<WixImage media={photo} widths={[500, 900, 1320]} sizes="(max-width: 700px) 88vw, 46vw" />
				</div>
				<figcaption class="eyebrow sm">Waves made for other collectors</figcaption>
			</figure>
		{/each}
	</div>

	<div class="buy">
		<div class="lead">
			<div class="eyebrow r1">Collect · Made to order</div>
			<h1 class="display r1">{product.name}</h1>
			<div class="price" aria-live="polite">{shownPrice}</div>
			<p class="body">{product.description}</p>
		</div>

		<form
			method="POST"
			onsubmit={() => setTimeout(() => (busy = true))}
		>
			{#each product.options as option (option.name)}
				<input type="hidden" name="option:{option.name}" value={chosen[option.name]} />
			{/each}

			{#each product.options.filter((o) => kind(o.name) !== 'select') as option (option.name)}
				<fieldset>
					<legend class="eyebrow sm">
						{option.name}
						{#if kind(option.name) === 'color'}
							— <span class="picked">{chosen[option.name]}</span>
						{/if}
					</legend>
					{#if kind(option.name) === 'shape'}
						<div class="shapes">
							{#each option.choices as choice (choice)}
								{@const s = split(choice)}
								<button
									type="button"
									class="shape"
									aria-pressed={chosen[option.name] === choice}
									onclick={() => (chosen[option.name] = choice)}
								>
									<span class="sl">{s.label}</span>
									{#if s.sub}<span class="ss">{s.sub}</span>{/if}
								</button>
							{/each}
						</div>
					{:else}
						<div class="swatches">
							{#each option.choices as choice (choice)}
								<button
									type="button"
									class="swatch"
									aria-pressed={chosen[option.name] === choice}
									aria-label={choice}
									title={choice}
									onclick={() => (chosen[option.name] = choice)}
								>
									<span style="background:{swatch(choice)}"></span>
								</button>
							{/each}
						</div>
					{/if}
				</fieldset>
			{/each}

			<div class="row">
				{#each product.options.filter((o) => kind(o.name) === 'select') as option (option.name)}
					<label class="field grow">
						{option.name}
						<select bind:value={chosen[option.name]}>
							{#each option.choices as choice (choice)}
								<option value={choice}>{choice}</option>
							{/each}
						</select>
					</label>
				{/each}
				{#if data.canBuy}
					<label class="field qty">
						Quantity
						<input type="number" name="quantity" min="1" max="20" value="1" inputmode="numeric" />
					</label>
				{/if}
			</div>

			{#if data.canBuy}
				<div class="actions">
					<button class="btn" name="intent" value="add" aria-disabled={busy}>Add to cart</button>
					<button class="btn ghost" name="intent" value="buy" aria-disabled={busy}>Buy now</button>
				</div>
			{:else}
				<div class="actions">
					<a
						class="btn"
						href="/enquire?topic=purchase&piece={encodeURIComponent(
							`${product.name} — ${Object.values(chosen).join(', ')}`
						)}">Enquire to order</a
					>
				</div>
			{/if}

			<div aria-live="polite">
				{#if form?.error}
					<p class="status error">{form.error}</p>
				{:else if form?.added}
					<p class="status">
						Added to your cart. <a href="/cart">View cart ({form.count})</a>
					</p>
				{/if}
			</div>
		</form>

		<p class="custom">
			Something larger or fully custom? <a href="/enquire?topic=commission">Begin a commission</a>.
		</p>
	</div>
</section>

<section class="galleries">
	<div class="gh">
		<div class="eyebrow">Originals in person</div>
		<h2 class="display">Find her work<br /><i>in the gallery.</i></h2>
		<div class="zoom wall">
			<WixImage media={images.galleryWall} widths={[400, 700]} sizes="(max-width: 700px) 88vw, 340px" />
		</div>
	</div>
	<ul>
		<li><span>Aloha Exchange</span><span class="eyebrow sm">Kalāheo, Kauaʻi</span></li>
		<li><span>ʻOhanalei Gallery</span><span class="eyebrow sm">Kauaʻi</span></li>
		<li><span>Oliver Hawaii</span><span class="eyebrow sm">Oʻahu</span></li>
	</ul>
</section>

<style>
	.product {
		padding: 80px var(--gutter) 140px;
		display: flex;
		flex-wrap: wrap;
		gap: 88px;
		align-items: flex-start;
		justify-content: center;
	}
	.visual {
		flex: 1 1 520px;
		max-width: 660px;
		min-width: 0;
		display: flex;
		flex-direction: column;
		gap: 18px;
	}
	.note {
		text-align: center;
		line-height: 1.8;
	}
	figure {
		margin: 30px 0 0;
		display: flex;
		flex-direction: column;
		gap: 14px;
	}
	figure :global(img) {
		width: 100%;
		height: auto;
		display: block;
	}
	figcaption {
		text-align: center;
	}

	.buy {
		flex: 1 1 380px;
		max-width: 480px;
		display: flex;
		flex-direction: column;
		gap: 34px;
	}
	.lead {
		display: flex;
		flex-direction: column;
		gap: 16px;
	}
	h1 {
		font-size: clamp(38px, 4.2vw, 62px);
		line-height: 1.06;
	}
	.price {
		font-family: var(--display);
		font-size: 24px;
	}
	form {
		display: flex;
		flex-direction: column;
		gap: 34px;
	}
	fieldset {
		border: 0;
		margin: 0;
		padding: 0;
	}
	legend {
		padding: 0;
		margin-bottom: 14px;
		color: var(--slate);
	}
	.picked {
		font-family: var(--display);
		font-style: italic;
		font-size: 15px;
		letter-spacing: 0;
		text-transform: none;
		color: var(--ink);
	}
	.shapes {
		display: flex;
		flex-wrap: wrap;
		gap: 12px;
	}
	.shape {
		flex: 1 1 180px;
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 6px;
		padding: 18px 20px;
		min-height: 64px;
		cursor: pointer;
		text-align: left;
		background: transparent;
		color: var(--ink);
		border: 1px solid var(--ink);
		border-radius: 0;
	}
	.shape[aria-pressed='true'] {
		background: var(--ink);
		color: var(--paper);
	}
	.sl {
		font-family: var(--display);
		font-size: 18px;
	}
	.ss {
		font-family: var(--sans);
		font-size: 9px;
		letter-spacing: 0.32em;
		text-transform: uppercase;
	}
	.swatches {
		display: flex;
		flex-wrap: wrap;
		gap: 10px;
	}
	.swatch {
		width: 50px;
		height: 50px;
		padding: 4px;
		cursor: pointer;
		background: transparent;
		border: 1px solid transparent;
		border-radius: 50%;
	}
	.swatch[aria-pressed='true'] {
		border-color: var(--ink);
	}
	.swatch span {
		display: block;
		width: 100%;
		height: 100%;
		border-radius: 50%;
	}
	.row {
		display: flex;
		flex-wrap: wrap;
		gap: 28px;
	}
	.grow {
		flex: 1 1 200px;
	}
	.qty {
		flex: 0 1 100px;
	}
	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: 12px;
	}
	.actions .btn {
		flex: 1 1 180px;
	}
	.status {
		font-size: 15px;
		color: var(--slate);
	}
	.status.error {
		color: #8a2f1f;
	}
	.custom {
		font-size: 15px;
		color: var(--mist);
	}

	.galleries {
		padding: 120px var(--gutter);
		background: var(--panel);
		display: flex;
		flex-wrap: wrap;
		gap: 64px;
		align-items: flex-start;
	}
	.gh {
		flex: 0 1 340px;
		display: flex;
		flex-direction: column;
		gap: 18px;
	}
	h2 {
		font-size: clamp(32px, 3vw, 44px);
		line-height: 1.12;
	}
	.wall {
		margin-top: 14px;
	}
	.wall :global(img) {
		width: 100%;
		height: auto;
		display: block;
	}
	.galleries ul {
		flex: 1 1 520px;
		margin: 0;
		padding: 0;
		list-style: none;
		border-top: 1px solid var(--line-strong);
		font-family: var(--display);
		font-size: clamp(20px, 2.2vw, 26px);
	}
	.galleries li {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		gap: 16px;
		padding: 26px 0;
		border-bottom: 1px solid var(--line-strong);
	}

	@media (max-width: 700px) {
		.product {
			padding: 48px var(--gutter) 96px;
			gap: 56px;
		}
		.galleries {
			padding: 88px var(--gutter);
		}
	}
</style>
