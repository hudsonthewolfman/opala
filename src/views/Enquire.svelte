<script lang="ts">
	import WixImage from '$lib/components/WixImage.svelte';
	import { images, site } from '$lib/content/site';

	type Values = { topic: string; first: string; last: string; email: string; message: string };

	type Props = {
		data: { topic: string; piece: string; sent: boolean };
		/** Set when a submission came back with a problem, so the visitor's words are kept. */
		form?: { values?: Values; error?: string } | null;
	};

	let { data, form = null }: Props = $props();

	const topics = [
		{ id: 'commission', label: 'A commission', hint: 'Tell us about the space, the size you have in mind, and any colors or stories you would love woven in…' },
		{ id: 'purchase', label: 'A purchase', hint: 'Which piece caught your eye?' },
		{ id: 'workshop', label: 'A workshop', hint: 'How many guests, and when are you visiting?' },
		{ id: 'press', label: 'Press', hint: 'Who you are with and what you are working on…' },
		{ id: 'aloha', label: 'Just aloha', hint: 'Aloha!' }
	];

	// svelte-ignore state_referenced_locally
	let topic = $state(form?.values?.topic || data.topic);
	const hint = $derived(topics.find((t) => t.id === topic)?.hint ?? '');

	let sending = $state(false);
	const sent = $derived(data.sent);
</script>

<section>
	<div class="side">
		<div class="eyebrow r1">Enquire</div>
		<h1 class="display r1">Let’s talk<br /><i>story.</i></h1>
		<p class="body r2">
			Commissions, purchases, workshops at Outrigger, or simply to say aloha — Allegra would love to
			hear from you.
		</p>
		<dl>
			<div><dt class="eyebrow sm">Email</dt><dd><a href="mailto:{site.email}">{site.email}</a></dd></div>
			<div>
				<dt class="eyebrow sm">Instagram</dt>
				<dd><a href={site.instagram.url}>{site.instagram.handle}</a></dd>
			</div>
			<div><dt class="eyebrow sm">Studio</dt><dd>{site.studio}, Hawaiʻi</dd></div>
		</dl>
		<div class="zoom shot">
			<WixImage
				media={images.sortedDebris}
				ratio={4 / 3}
				widths={[440, 880, 1320]}
				sizes="(max-width: 700px) 88vw, 440px"
			/>
		</div>
	</div>

	<div class="card">
		{#if sent}
			<div class="thanks" role="status">
				<WixImage media={images.logo} alt="" png widths={[120, 240]} sizes="120px" />
				<div class="mahalo">Mahalo.</div>
				<p class="body">Your message is on its way. Allegra will be in touch soon.</p>
				<a class="another" href="/enquire">Send another</a>
			</div>
		{:else}
			<form
				method="POST"
				onsubmit={() => setTimeout(() => (sending = true))}
			>
				<fieldset>
					<legend class="eyebrow sm">Regarding</legend>
					<div class="topics">
						{#each topics as t (t.id)}
							<label>
								<input class="visually-hidden" type="radio" name="topic" value={t.id} bind:group={topic} />
								<span>{t.label}</span>
							</label>
						{/each}
					</div>
				</fieldset>

				<div class="pair">
					<label class="field">
						First name *
						<input required name="first" autocomplete="given-name" value={form?.values?.first ?? ''} />
					</label>
					<label class="field">
						Last name *
						<input required name="last" autocomplete="family-name" value={form?.values?.last ?? ''} />
					</label>
				</div>
				<label class="field">
					Email *
					<input required type="email" name="email" autocomplete="email" value={form?.values?.email ?? ''} />
				</label>
				<label class="field">
					Message
					<textarea name="message" rows="5" placeholder={hint}
						>{form?.values?.message ?? (data.piece ? `I’m interested in: ${data.piece}\n\n` : '')}</textarea
					>
				</label>
				<label class="visually-hidden" aria-hidden="true">
					Website
					<input name="website" tabindex="-1" autocomplete="off" />
				</label>

				{#if form?.error}
					<p class="error" role="alert">
						{#if form.error === 'send-failed'}
							Your message could not be sent just now. Please try again, or email
							<a href="mailto:{site.email}">{site.email}</a>.
						{:else}
							{form.error}
						{/if}
					</p>
				{/if}

				<button class="btn" aria-disabled={sending}>{sending ? 'Sending…' : 'Send'}</button>
			</form>
		{/if}
	</div>
</section>

<style>
	section {
		padding: 96px var(--gutter) 140px;
		display: flex;
		flex-wrap: wrap;
		gap: 96px;
		justify-content: center;
		align-items: flex-start;
	}
	.side {
		flex: 1 1 360px;
		max-width: 440px;
		display: flex;
		flex-direction: column;
		gap: 30px;
	}
	h1 {
		font-size: clamp(48px, 5vw, 76px);
		line-height: 1.04;
	}
	dl {
		margin: 0;
		border-top: 1px solid var(--line);
	}
	dl div {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		gap: 16px;
		padding: 18px 0;
		border-bottom: 1px solid var(--line);
	}
	dd {
		margin: 0;
		text-align: right;
		overflow-wrap: anywhere;
	}
	dd a {
		text-decoration: none;
	}
	.shot {
		aspect-ratio: 4 / 3;
		background: #172131;
	}
	.shot :global(img) {
		width: 100%;
		height: 100%;
		object-fit: cover;
		display: block;
	}

	.card {
		flex: 1 1 480px;
		max-width: 620px;
		background: var(--card);
		padding: clamp(28px, 5vw, 56px);
		border: 1px solid #dcdfe2;
	}
	form {
		display: flex;
		flex-direction: column;
		gap: 30px;
	}
	fieldset {
		border: 0;
		margin: 0;
		padding: 0;
	}
	legend {
		padding: 0;
		margin-bottom: 8px;
		color: var(--slate);
	}
	.topics {
		display: flex;
		flex-wrap: wrap;
		gap: 6px 26px;
	}
	.topics span {
		display: inline-flex;
		align-items: center;
		min-height: 44px;
		padding: 10px 0;
		border-bottom: 1px solid transparent;
		cursor: pointer;
		font-family: var(--sans);
		font-size: 11px;
		letter-spacing: 0.3em;
		text-transform: uppercase;
		color: var(--mist);
	}
	.topics input:checked + span {
		color: var(--ink);
		border-bottom-color: var(--ink);
	}
	.topics input:focus-visible + span {
		outline: 2px solid var(--haze);
		outline-offset: 4px;
	}
	.pair {
		display: flex;
		flex-wrap: wrap;
		gap: 30px;
	}
	.pair .field {
		flex: 1 1 200px;
	}
	form .btn {
		align-self: flex-start;
		padding: 20px 40px;
		letter-spacing: 0.38em;
	}
	.error {
		font-size: 15px;
		line-height: 1.6;
		color: #8a2f1f;
	}

	.thanks {
		min-height: 560px;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 22px;
		text-align: center;
	}
	.thanks :global(img) {
		width: 120px;
		height: auto;
	}
	.mahalo {
		font-family: var(--display);
		font-style: italic;
		font-size: 44px;
	}
	.thanks p {
		max-width: 34ch;
	}
	.another {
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

	@media (max-width: 700px) {
		section {
			padding: 56px var(--gutter) 96px;
			gap: 56px;
		}
	}
</style>
