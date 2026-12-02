<script lang="ts">
	import { wixImg, wixSrcset } from '$lib/image';
	import type { Media } from '$lib/types';

	type Props = {
		media: Media;
		/** Override the alt text stored with the image. */
		alt?: string;
		/** Crop to this width / height ratio. Omit to keep the image's own shape. */
		ratio?: number;
		sizes?: string;
		widths?: number[];
		eager?: boolean;
		png?: boolean;
		class?: string;
		style?: string;
	};

	let {
		media,
		alt,
		ratio,
		sizes = '100vw',
		widths = [480, 800, 1200, 1800],
		eager = false,
		png = false,
		class: className = '',
		style = ''
	}: Props = $props();

	const largest = $derived(widths[widths.length - 1]);
	const height = $derived(Math.round(ratio ? largest / ratio : (largest * media.h) / media.w));
</script>

<img
	src={wixImg(media, { w: largest, h: ratio ? largest / ratio : undefined, png })}
	srcset={wixSrcset(media, widths, ratio, png)}
	{sizes}
	width={largest}
	{height}
	alt={alt ?? media.alt}
	loading={eager ? 'eager' : 'lazy'}
	fetchpriority={eager ? 'high' : undefined}
	decoding="async"
	class={className}
	{style}
/>
