<script lang="ts">
	import WixImage from '$lib/components/WixImage.svelte';

	import type { Cart } from '$lib/types';

	type Props = {
		data: { cart: Cart; unavailable: boolean };
		form?: { error?: string } | null;
	};

	let { data, form = null }: Props = $props();
</script>

<section>
	<div class="eyebrow r1">Collect</div>
	<h1 class="display r1">Your cart</h1>

	{#if form?.error}
		<p class="status" role="alert">{form.error}</p>
	{/if}

	{#if data.unavailable}
		<p class="body">Your cart could not be loaded just now. Please refresh in a moment.</p>
	{:else if data.cart.lines.length === 0}
		<p class="body">Your cart is empty.</p>
		<a class="line-link" href="/collect">Choose a wave</a>
	{:else}
		<ul>
			{#each data.cart.lines as line (line.id)}
				<li>
					<div class="thumb">
						{#if line.image}
							<WixImage media={line.image} ratio={1} widths={[120, 240]} sizes="120px" />
						{/if}
					</div>
					<div class="what">
						<span class="name">{line.name}</span>
						{#each line.options as option (option.name)}
							<span class="eyebrow sm">{option.name} · {option.value}</span>
						{/each}
						<span class="each">{line.price} each</span>
					</div>
					<form method="POST">
						<input type="hidden" name="intent" value="quantity" />
						<input type="hidden" name="id" value={line.id} />
						<label class="field">
							Quantity
							<input
								type="number"
								name="quantity"
								min="0"
								max="20"
								value={line.quantity}
								inputmode="numeric"
								onchange={(e) => e.currentTarget.form?.requestSubmit()}
							/>
						</label>
						<button class="remove" name="remove" value="1" aria-label="Remove {line.name}">
							Remove
						</button>
					</form>
					<div class="total">{line.lineTotal}</div>
				</li>
			{/each}
		</ul>

		<div class="summary">
			<div class="subtotal">
				<span class="eyebrow">Subtotal</span>
				<span class="amount">{data.cart.subtotal}</span>
			</div>
			<p class="fine">Shipping and tax are calculated at checkout.</p>
			<form method="POST">
				<input type="hidden" name="intent" value="checkout" />
				<button class="btn">Checkout</button>
			</form>
		</div>
	{/if}
</section>

<style>
	section {
		max-width: 1040px;
		margin: 0 auto;
		min-height: 55vh;
		padding: 96px var(--gutter) 140px;
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 26px;
	}
	h1 {
		font-size: clamp(44px, 5vw, 76px);
		line-height: 1.04;
	}
	ul {
		width: 100%;
		margin: 20px 0 0;
		padding: 0;
		list-style: none;
		border-top: 1px solid var(--line);
	}
	li {
		display: grid;
		grid-template-columns: 120px 1fr auto auto;
		gap: 32px;
		align-items: center;
		padding: 28px 0;
		border-bottom: 1px solid var(--line);
	}
	.thumb {
		aspect-ratio: 1;
		background: var(--panel);
	}
	.thumb :global(img) {
		width: 100%;
		height: 100%;
		object-fit: cover;
		display: block;
	}
	.what {
		display: flex;
		flex-direction: column;
		gap: 8px;
	}
	.name {
		font-family: var(--display);
		font-size: 22px;
	}
	.each {
		font-size: 15px;
		color: var(--slate);
	}
	li form {
		display: flex;
		align-items: flex-end;
		gap: 20px;
	}
	li .field {
		width: 84px;
	}
	.remove {
		background: none;
		border: 0;
		border-bottom: 1px solid var(--ink);
		padding: 8px 0;
		min-height: 44px;
		cursor: pointer;
		font-family: var(--sans);
		font-size: 10px;
		letter-spacing: 0.32em;
		text-transform: uppercase;
		color: var(--ink);
	}
	.total {
		font-family: var(--display);
		font-size: 20px;
		min-width: 80px;
		text-align: right;
	}
	.summary {
		align-self: flex-end;
		width: min(100%, 360px);
		display: flex;
		flex-direction: column;
		gap: 16px;
	}
	.subtotal {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
	}
	.amount {
		font-family: var(--display);
		font-size: 26px;
	}
	.fine {
		font-size: 15px;
		color: var(--mist);
	}
	.summary .btn {
		width: 100%;
	}
	.status {
		color: #8a2f1f;
	}

	@media (max-width: 760px) {
		section {
			padding: 56px var(--gutter) 96px;
		}
		li {
			grid-template-columns: 88px 1fr;
			gap: 18px 20px;
		}
		li form {
			grid-column: 2;
		}
		.total {
			grid-column: 2;
			text-align: left;
		}
	}
</style>
