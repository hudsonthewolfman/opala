import type { Media, Product, Project } from '$lib/types';

/**
 * A copy of the portfolio and shop content as published on opalaart.com on 1 Dec 2026.
 *
 * The site reads this content live from Wix (see `$lib/server`). This snapshot is only shown
 * when Wix cannot be reached or the connected Wix site has no portfolio / store, so the pages
 * never render empty. Images are still served from Wix Media.
 */

const m = (id: string, w: number, h: number, alt: string): Media => ({ id, w, h, alt });

export const projectSnapshot: Project[] = [
	{
		id: 'snapshot-na-moku-hoomau',
		slug: 'na-moku-hoomau-the-enduring-islands',
		title: 'Nā Moku Hoʻomau',
		subtitle: 'The Enduring Islands',
		year: '2026',
		details: [
			{ label: 'Client', value: 'Outrigger Kauaʻi Beach Resort' },
			{ label: 'Where', value: 'Permanent installation, resort lobby' },
			{ label: 'Materials', value: 'Marine debris collected on Hawaiʻi’s shorelines' }
		],
		paragraphs: [
			'Nā Moku Hoʻomau (“The Enduring Islands”) is a mixed-media installation celebrating the enduring stories, landscapes, and cultural heritage of the Hawaiian Islands, made for Outrigger Kauaʻi Beach Resort. Each island is handcrafted entirely from marine debris collected along Hawaiʻi’s shorelines, transforming discarded plastics into works that honor both the beauty of these places and the responsibility we share in caring for them.',
			'Each sculpture is thoughtfully designed to reflect the unique geography and climate of its island. Prominent mountain ranges rise from the surface in three dimensions, while the colors of the collected plastics mirror Hawaiʻi’s diverse landscapes; the lighter tones represent the dry leeward regions and deeper greens and are placed in areas of lush windward forests.',
			'Weaved into each individual island by island color are the moʻolelo, wahi pana, and cultural history unique to each island. The collection invites viewers to explore Hawaiʻi through a lens of stewardship, resilience, and connection. By pairing ancestral stories with the realities of modern marine pollution, Nā Moku Hoʻomau seeks to inspire a deeper appreciation for the islands and a renewed commitment to protecting them for future generations.'
		],
		cover: m(
			'dd320b_7e4b94ecec324d92a51f34f032403771~mv2.jpg',
			6000,
			4000,
			'Nā Moku Hoʻomau — the Hawaiian Islands in marine debris on the Outrigger Kauaʻi Beach Resort lobby wall'
		),
		images: [
			m(
				'dd320b_6ce8d77daa90433a8dafcecd9443087d~mv2.jpg',
				6000,
				4000,
				'The installation above a seating area in the resort lobby'
			),
			m(
				'dd320b_1c979d05aa884cb7ae6eb7b6f10f9e92~mv2.jpg',
				6000,
				4000,
				'Allegra pointing out an island on the lobby wall to a guest'
			),
			m(
				'dd320b_2bbab3fff6544a9b9d1eef9c6b63e1e7~mv2.png',
				1500,
				2000,
				'The island chain seen along the wall under lobby downlights'
			),
			m(
				'dd320b_efd404fdeb2c46489e7be9e37669c788~mv2.png',
				2000,
				1500,
				'The full island chain on the wood-panelled lobby wall'
			)
		]
	},
	{
		id: 'snapshot-three-panel-gradient-wave',
		slug: 'three-panel-gradient-wave',
		title: 'Three Panel Gradient Wave',
		year: '2026',
		paragraphs: [
			'This commissioned three-panel piece was customized to fit an intended space in the client’s home. This gradient image is made to represent calm and the ocean, and be an artistic interpretation of the client’s passion for sustainability, artistry, and the ocean.',
			'Framed in custom clear fir wood.'
		],
		details: [],
		cover: m(
			'dd320b_cab84957a0bf4f3a93581798c14e4f60~mv2.jpeg',
			3024,
			4032,
			'Three Panel Gradient Wave'
		),
		images: [
			m('dd320b_28de9c6c17834455bcb8e3b7e8afe8ef~mv2.png', 1400, 1800, 'Three Panel Gradient Wave — first panel'),
			m('dd320b_14376ce255bb4dd487c16b2ee0cbc5e1~mv2.png', 1390, 1800, 'Three Panel Gradient Wave — second panel'),
			m('dd320b_06a6ab86334f4e0c92869545dcec3d7e~mv2.png', 1392, 1800, 'Three Panel Gradient Wave — third panel'),
			m('dd320b_52549e07e3b4404f91978d32718520d0~mv2.jpeg', 1500, 2000, 'Three Panel Gradient Wave — another view'),
			m('dd320b_b72b8953d1ff4e50a3dfbcd0e9dce75f~mv2.jpeg', 1500, 2000, 'Three Panel Gradient Wave — another view')
		]
	},
	{
		id: 'snapshot-fire-horse',
		slug: 'fire-horse',
		title: 'Fire Horse',
		year: '2026',
		paragraphs: [
			'This piece was made in just a day, on the lunar year of the Fire Horse. I dismantled my Law of Attraction piece and recreated it into this symbol of power, momentum, and energy that I hope to carry with me through this next year.'
		],
		details: [],
		cover: m('dd320b_2d1b959bfbe449abbb368c25e73343ea~mv2.jpeg', 1080, 1920, 'Fire Horse'),
		images: [m('dd320b_0740170cac6b457ca31ab3c3e88227ae~mv2.png', 1400, 1800, 'Fire Horse — another view')]
	},
	{
		id: 'snapshot-perpetual-state-of-bloom',
		slug: 'perpetual-state-of-bloom',
		title: 'Perpetual State of Bloom',
		year: '2024',
		paragraphs: [
			'Intricately arranged typography and design made of found ocean plastic, nets, and ropes removed from Kauaʻi beaches on 36x48" cotton canvas.',
			'This phrase is borrowed from a line in one of writer Beau Flemister’s Surfing articles about the North Shore of Oahu. As a surfer and a writer, I have always been inspired by Flemister’s work- how his prose is conversational and inviting, but also thoughtful and intentional. I always hoped to somehow reflect that balance in something I create, whether with words or images.',
			'Finding the “right” shaped ocean plastic to fit an image is always difficult, but finding the right shapes, curves, and edges to form letters of a font is a true challenge!'
		],
		details: [],
		cover: m('dd320b_02ab5584d05e47cfaf10e4c5f4099711~mv2.jpeg', 3024, 4032, 'Perpetual State of Bloom'),
		images: [
			m('dd320b_e545fe650d654171a15650507fb18e45~mv2.jpeg', 1500, 2000, 'Perpetual State of Bloom — another view'),
			m('dd320b_4cd1544df29b4a98858083f36f9c288e~mv2.jpg', 1500, 2000, 'Perpetual State of Bloom — another view')
		]
	},
	{
		id: 'snapshot-steep',
		slug: 'steep',
		title: 'Steep',
		year: '2025',
		paragraphs: [
			'A gradient made up of varying hues of blue ocean plastics collected off the beaches of Kauaʻi.',
			'As usual, no materials are cut or colored.'
		],
		details: [],
		cover: m('dd320b_9eceb85fbe524db29bf919243faaf9ab~mv2.jpg', 2168, 1716, 'Steep'),
		images: [m('dd320b_4c212230fef046c0b2beecfc2649b7e4~mv2.jpeg', 1500, 2000, 'Working on Steep')]
	},
	{
		id: 'snapshot-deep-mauka',
		slug: 'deep-mauka',
		title: 'Deep Mauka',
		year: '2024',
		paragraphs: [
			'This 20x60" work draws from scenes around Kauaʻi- the pali full of ridges and texture, shadow and light. Though plastic pollution is a problem in the ocean, this piece speaks to a broader message of caring for all earth, and connects the bridge between mauka and makai. I’ve made two versions of DEEP MAUKA and it’s always fun to hide “easter eggs” of random identifiable materials within the mountain image.',
			'DEEP MAUKA is framed in a custom handmade walnut wood frame, and its medium is integrated exactly as it was found in color, shape, and size. Included in this piece are many unknown objects but some identifiable ones as well- including hagfish traps, bottle caps, pens, toy wheels, and combs.'
		],
		details: [],
		cover: m('dd320b_a921e2f8780a4d62be9fcaa44e978017~mv2.jpeg', 3876, 2375, 'Deep Mauka'),
		images: [
			m(
				'dd320b_691dc0fa06d84b3d95cfc8455bcfe9e0~mv2.jpeg',
				1500,
				2000,
				'The artist, Allegra, in front of her work at her show at ʻOhanalei Gallery'
			)
		]
	},
	{
		id: 'snapshot-law-of-attraction',
		slug: 'law-of-attraction',
		title: 'Law of Attraction',
		year: '2025',
		paragraphs: [
			'Law of Attraction is composed entirely of ocean plastics gathered from Kauaʻi’s shores and mounted onto 12x24" canvas. Uncut and unaltered, each piece was arranged by hand into a flowing gradient of color, moving from yellow to deep red and back again.',
			'The design features two forms drifting toward each other- at their closest point, the red is most concentrated. I chose red to evoke the emotional warmth of connection, and how nearness -physical or emotional- can intensify feeling. The farther the forms are from each other, the more that warmth fades.',
			'Though the material comes from ocean pollution, the piece speaks to connection- how even what’s been cast off can shape our lives. It’s a reflection on longing, proximity, and how we carry what we leave behind.'
		],
		details: [],
		cover: m('dd320b_cf892a12f98d418e82a6cd4d19853233~mv2.jpeg', 3024, 4032, 'Law of Attraction'),
		images: []
	},
	{
		id: 'snapshot-kieran-says',
		slug: 'kieran-says',
		title: 'Kieran Says',
		year: '2023',
		paragraphs: [
			'This 24x30" original was one of my first large pieces. It’s named after a friend who believed in my work more than I did, and encouraged me to go big. I have since created multiple versions of this design. It is set in a custom, handmade clear fir wood frame with a pickled wash.',
			'KIERAN SAYS is made entirely of found objects from Kauaʻi beaches. All material are used in the exact condition as they were discovered; no added or removed color, and no cutting, shaving, or manipulating of the medium.'
		],
		details: [],
		cover: m('dd320b_2791fd1cc53e4206ac2d159e8a107c9c~mv2.jpg', 2476, 1981, 'Kieran Says'),
		images: [
			m('dd320b_094658408a9b4ccd9d1b4786881d6ba7~mv2.jpeg', 1500, 2000, 'Another version of Kieran Says')
		]
	}
];

export const productSnapshot: Product = {
	id: '9f49e773-4d1d-49e0-af1e-7ad8eff12cce',
	slug: 'ceramic-totem-sculpture',
	name: 'Custom Mini Confetti Wave',
	description:
		'Pick the shape and color of your own mini custom confetti wave, made entirely out of microplastics collected from the sands of Kauaʻi. Each original design will come framed in solid white wood.',
	currency: 'USD',
	price: 82,
	formattedPrice: '$82.00',
	inStock: true,
	options: [
		{ name: 'Size', key: 'Size', kind: 'variant', choices: ['4x6', '5x7'] },
		{
			name: 'Color',
			key: 'Color',
			kind: 'modifier',
			choices: [
				'Blue Confetti',
				'Green Confetti',
				'Warm Confetti (yellow, red, oranges)',
				'Rainbow Confetti',
				'Black'
			]
		},
		{
			name: 'Shape of Wave',
			key: 'Shape of Wave',
			kind: 'modifier',
			choices: ['Almond Barrel (landscape)', 'Cartoon Barrel (portrait)']
		}
	],
	variants: [
		{
			id: '5a982bc0-9ee1-4971-ba60-f99e6e0b976a',
			choices: { Size: '4x6' },
			price: 82,
			formattedPrice: '$82.00',
			inStock: true
		},
		{
			id: '66c3a16c-b2f5-49a4-9f9c-f0ccfb22720e',
			choices: { Size: '5x7' },
			price: 88,
			formattedPrice: '$88.00',
			inStock: true
		}
	],
	media: [
		m(
			'dd320b_5668a350e2574e9c9865e8551031e086~mv2.jpeg',
			3024,
			4032,
			'Four mini confetti waves in blue, green and rainbow microplastics on white paper'
		)
	]
};
