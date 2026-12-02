import type { Media } from '$lib/types';

/**
 * Original studio works shown on Home ("Selected Works") and Work ("From the studio").
 * The photos live in Wix Media; the colour family is art direction for this site.
 *
 * Each palette is four colours sampled from the artwork itself (the plastic, rope or net the
 * piece is made of), never from the paper, the frame or whatever is behind it in the photo.
 */

export type Family = 'blue' | 'green' | 'warm' | 'neutral';

export type StudioWork = {
	/** Leave out for a piece with no title: it is then shown as the photo alone. */
	title?: string;
	family: Family;
	palette: [string, string, string, string];
	image: Media;
	/** Position in the Home "Selected Works" sequence (1 is shown first). Leave out to keep a piece off Home. */
	home?: number;
};

const m = (id: string, w: number, h: number, alt: string): Media => ({ id, w, h, alt });

export const studioWorks: StudioWork[] = [
	{
		title: 'colors of the sea',
		family: 'blue',
		palette: ['#205582', '#1882D4', '#4AA3DA', '#A0D0E9'],
		image: m(
			'dd320b_01b0189c2c5c4cea8a705bba051db9d9~mv2.jpeg',
			3024,
			4032,
			'Blue marine debris arranged on fabric, crossed by a band of light'
		)
	},
	{
		title: 'bottlecap jellyfish & bottlecap honu with fish',
		family: 'warm',
		palette: ['#A43A1F', '#D18057', '#1F7057', '#8ACEC2'],
		image: m(
			'dd320b_7daf1ecd1ea04722a71b4457ca42c39f~mv2.jpg',
			1200,
			870,
			'A jellyfish made from a bottle cap and drift line, beside a sea turtle and small fish, in two white frames'
		),
		home: 5
	},
	{
		title: 'one color wave',
		family: 'blue',
		palette: ['#07185F', '#103882', '#1652AA', '#3580CB'],
		image: m(
			'dd320b_13128a0f1689476ab0733424342176e7~mv2.jpg',
			1200,
			1196,
			'A breaking wave made entirely of blue marine debris, framed in white'
		),
		home: 3
	},
	{
		title: 'red heliconia',
		family: 'green',
		palette: ['#A8363F', '#C64951', '#40A985', '#B4D9BE'],
		image: m(
			'dd320b_cbbc1598470c488d997bd4910bd64ecd~mv2.jpg',
			1143,
			1800,
			'A red heliconia flower of green and red plastic, framed and held up in a garden'
		),
		home: 7
	},
	{
		title: 'dragon',
		family: 'green',
		palette: ['#2B7E78', '#69A39A', '#C8553A', '#797A73'],
		image: m(
			'dd320b_d8a821a3f7a4405e8e3bb374390f40a8~mv2.jpg',
			1180,
			1200,
			'A teal dragon of plastic shards and rope breathing coral fire over a grey building, framed in white'
		),
		home: 8
	},
	{
		title: 'sunrise shell',
		family: 'warm',
		palette: ['#AE2507', '#C0790E', '#DEB316', '#EBCB78'],
		image: m(
			'dd320b_1a41aebf91f94f6daa38f99269ef6e1a~mv2.jpeg',
			3024,
			4032,
			'A scallop shell of yellow, orange and coral plastic strips, framed in white'
		),
		home: 6
	},
	{
		title: 'shark chasing fish',
		family: 'blue',
		palette: ['#162C49', '#265980', '#227CC1', '#AF6350'],
		image: m(
			'dd320b_f4e47c0ce0cb4b01b235f3f6c9f5ff04~mv2.jpg',
			1266,
			1800,
			'A blue shark of plastic shards chasing a small orange fish on blue watercolor paper'
		),
		home: 1
	},
	{
		title: 'bird of paradise',
		family: 'green',
		palette: ['#1E7B6E', '#4CAFAF', '#E3716C', '#CCA123'],
		image: m(
			'dd320b_5bc7fc6abe444231b23f864053828dba~mv2.jpg',
			1440,
			1800,
			'A bird of paradise flower in teal, yellow, blue and coral plastic, framed in white'
		),
		home: 2
	},
	{
		title: 'uncut beige wave',
		family: 'neutral',
		palette: ['#846B49', '#A1896D', '#CBB8A0', '#8FC4A8'],
		image: m(
			'dd320b_b5dfffe9cfb144bab9ae8357b67320ee~mv2.jpg',
			1200,
			1196,
			'A round wave of coiled beige rope with a thread of sea green, framed in white'
		),
		home: 4
	},
	{
		title: 'favorite yota',
		family: 'neutral',
		palette: ['#151A20', '#272B30', '#3B3E42', '#525455'],
		image: m(
			'dd320b_59a765576ac74116a54adfc694f83140~mv2.jpg',
			2250,
			2546,
			'A pickup truck built from black plastic fragments and toy wheels on white paper'
		)
	},
	{
		title: 'custom for peter',
		family: 'blue',
		palette: ['#131318', '#3B5B9D', '#79A3C6', '#D9CCC2'],
		image: m(
			'dd320b_8946c5acd168483b94360896a62ba2b0~mv2.jpg',
			2235,
			2228,
			'A dragonfly with a blue and black body and wings of small white fragments, framed in white'
		)
	},
	{
		title: 'paradise yota',
		family: 'neutral',
		palette: ['#1E252F', '#333A44', '#4D555E', '#576069'],
		image: m(
			'dd320b_9807a68ab8544155be63165ae7ea2503~mv2.jpeg',
			3024,
			4032,
			'A black pickup truck made of plastic fragments, framed in white and held up in front of bird of paradise flowers'
		)
	},
	{
		family: 'green',
		palette: ['#1F4233', '#2F5B46', '#054EC2', '#DDD78A'],
		image: m(
			'dd320b_53606df7ff90469ab81e7de3c7daf40a~mv2.jpeg',
			3024,
			4032,
			'A green mountain with a pale sun and a strip of blue water, framed in white and held up in front of garden leaves'
		)
	},
	{
		family: 'blue',
		palette: ['#1665BC', '#539EE6', '#85BAEF', '#B8CFE9'],
		image: m(
			'dd320b_7c7c36d22f73492b8bed1bf12c6cf577~mv2.jpeg',
			3024,
			4032,
			'A wave pieced from blue plastic fragments, framed in white and resting on blue fishing net'
		)
	},
	{
		family: 'neutral',
		palette: ['#B3A082', '#CFBFA2', '#E6D4B7', '#F1E4C9'],
		image: m(
			'dd320b_ea5567fe9371425fba64aced85288684~mv2.jpeg',
			3024,
			4032,
			'A small wave made of cream-colored plastic fragments on a blue watercolor card, resting on a bed of blue marine debris'
		)
	}
];

export const families: { id: Family | 'all'; label: string }[] = [
	{ id: 'all', label: 'All' },
	{ id: 'blue', label: 'Blues' },
	{ id: 'green', label: 'Greens' },
	{ id: 'warm', label: 'Warms' },
	{ id: 'neutral', label: 'Neutrals' }
];
