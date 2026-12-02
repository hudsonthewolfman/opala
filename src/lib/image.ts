import type { Media } from './types';

const HOST = 'https://static.wixstatic.com/media';

type Opts = {
	w: number;
	/** Omit to keep the image's own proportions. */
	h?: number;
	q?: number;
	/** Keep transparency (logos). */
	png?: boolean;
};

/** URL of a resized rendition of a Wix Media image. */
export function wixImg(media: Media, { w, h, q = 85, png = false }: Opts): string {
	const width = Math.round(w);
	const height = Math.round(h ?? (w * media.h) / media.w);
	const ext = png ? 'png' : 'jpg';
	const enc = png ? '' : ',enc_auto';
	return `${HOST}/${media.id}/v1/fill/w_${width},h_${height},al_c,q_${q}${enc}/file.${ext}`;
}

export function wixSrcset(media: Media, widths: number[], ratio?: number, png = false): string {
	return widths
		.map((w) => `${wixImg(media, { w, h: ratio ? w / ratio : undefined, png })} ${w}w`)
		.join(', ');
}

/**
 * Normalise the image shapes Wix returns: either a `wix:image://v1/<id>/<name>#originWidth=…`
 * string or an object with `id`/`url`, `width` and `height`.
 */
export function mediaFromWix(input: unknown, alt = ''): Media | null {
	if (!input) return null;

	if (typeof input === 'string') {
		const wix = input.match(/^wix:image:\/\/v1\/([^/#]+)/);
		if (wix) {
			const w = Number(input.match(/originWidth=(\d+)/)?.[1] ?? 0);
			const h = Number(input.match(/originHeight=(\d+)/)?.[1] ?? 0);
			return { id: wix[1], w: w || 1200, h: h || 1200, alt };
		}
		const fromUrl = input.match(/static\.wixstatic\.com\/media\/([^/?#]+)/);
		return fromUrl ? { id: fromUrl[1], w: 1200, h: 1200, alt } : null;
	}

	if (typeof input === 'object') {
		const o = input as Record<string, unknown>;
		const nested = o.imageInfo ?? o.image;
		if (nested && nested !== input) {
			const inner = mediaFromWix(nested, (o.altText as string) || alt);
			if (inner) return inner;
		}
		const url = typeof o.url === 'string' ? o.url : '';
		const id =
			url.match(/static\.wixstatic\.com\/media\/([^/?#]+)/)?.[1] ??
			(typeof o.id === 'string' && /\.(jpe?g|png|webp|gif)$/i.test(o.id) ? o.id : undefined);
		if (!id) return null;
		return {
			id,
			w: Number(o.width) || 1200,
			h: Number(o.height) || 1200,
			alt: (o.altText as string) || alt
		};
	}

	return null;
}
