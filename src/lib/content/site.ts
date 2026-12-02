import type { Media } from '$lib/types';

/** Fixed site details and the Wix Media images used for page furniture. */

export const site = {
	name: 'ʻŌpala Art',
	artist: 'Allegra Kanna Scribner',
	email: 'opalaartkauai@gmail.com',
	instagram: { handle: '@opala_art', url: 'https://www.instagram.com/opala_art/' },
	studio: 'Lāwai, Kauaʻi',
	description: 'Marine debris repurposed and reimagined into fine art, Kauaʻi Hawaiʻi.'
};

export const nav = [
	{ href: '/', label: 'Home' },
	{ href: '/work', label: 'Work' },
	{ href: '/artist', label: 'Artist' },
	{ href: '/collect', label: 'Collect' },
	{ href: '/enquire', label: 'Enquire' }
];

const m = (id: string, w: number, h: number, alt: string): Media => ({ id, w, h, alt });

export const images = {
	logo: m('dd320b_d3ef1e6655324c7ba62ee9359561ff3e~mv2.png', 600, 257, 'ʻŌpala Art'),
	/** Opening photo of the home page (untitled in the live site's home gallery, IMG_0600). */
	waveStudy: m(
		'dd320b_ea5567fe9371425fba64aced85288684~mv2.jpeg',
		3024,
		4032,
		'A small wave made of cream-colored plastic fragments on a blue watercolor card, resting on a bed of blue marine debris'
	),
	colorsOfTheSea: m(
		'dd320b_01b0189c2c5c4cea8a705bba051db9d9~mv2.jpeg',
		3024,
		4032,
		'Colors of the Sea — blue marine debris arranged on fabric, crossed by a band of light'
	),
	/** Opening frame of `artistFilm`; also the softened backdrop of section 03 on the home page. */
	shoreline: m('dd320b_64c719276c5b4160bc9fd6c247ac06b8f000.jpg', 1920, 1080, ''),
	lobby: m(
		'dd320b_42882f260e794f72baa2a5aa05c61175~mv2.jpg',
		6000,
		4000,
		'Nā Moku Hoʻomau — the Hawaiian Islands in marine debris, installed in the Outrigger Kauaʻi Beach Resort lobby'
	),
	/** Photo for the Nā Moku Hoʻomau commission on the home page (section 04). */
	islandsUpClose: m(
		'dd320b_1c979d05aa884cb7ae6eb7b6f10f9e92~mv2.jpg',
		6000,
		4000,
		'Nā Moku Hoʻomau — a guest reaches up to one of the islands on the lobby wall while another takes a photo'
	),
	portrait: m(
		'dd320b_b68f45f9b14e4089a1a797460c2aa04a~mv2.jpg',
		1080,
		1920,
		'Allegra Kanna Scribner wearing lei, in front of banana leaves'
	),
	sorting: m(
		'dd320b_222bfaa10720448fb368e03b25c33c49~mv2.png',
		1800,
		1020,
		'Allegra sorting marine debris by color into a wooden tray'
	),
	sortedDebris: m(
		'dd320b_8595da32c0544876a380342170016cca~mv2.jpeg',
		3024,
		4032,
		'Marine debris sorted by color in a wooden type tray'
	),
	galleryWall: m(
		'dd320b_7ddd67ea8af8499494b707bfcd5e210e~mv2.jpeg',
		4032,
		3024,
		'A gallery wall of framed ʻŌpala Art originals'
	)
};

/**
 * ───── HOME PAGE OPENING PHOTO ─────
 * Two choices. To switch, put `//` in front of the one in use and remove the `//` from the
 * other, so that exactly one `export const homeHero` line is active. Then save.
 *
 * `title` is the caption shown over the photo (leave '' for none); `focus` is the part of
 * the photo kept in view when it is cropped (across, down).
 */
// export const homeHero = { image: images.waveStudy, title: '', focus: '50% 48%' };
export const homeHero = { image: images.colorsOfTheSea, title: 'Colors of the Sea', focus: '50% 40%' };

/**
 * The five-minute film from the original home page, shown on the Artist page. It has sound,
 * so it waits for the visitor to press play. Addresses are listed best quality first.
 */
export const artistFilm = [
	'https://video.wixstatic.com/video/dd320b_64c719276c5b4160bc9fd6c247ac06b8/1080p/mp4/file.mp4',
	'https://video.wixstatic.com/video/dd320b_64c719276c5b4160bc9fd6c247ac06b8/720p/mp4/file.mp4'
];
