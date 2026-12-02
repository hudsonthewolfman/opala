/** An image stored in the site's Wix Media Manager. */
export type Media = {
	/** Wix media file name, e.g. `dd320b_…~mv2.jpg` */
	id: string;
	w: number;
	h: number;
	alt: string;
	/**
	 * Set when this is a video: `id`, `w` and `h` then describe its still frame, and these are
	 * the addresses of the film itself, best quality first.
	 */
	video?: string[];
};

export type Project = {
	id: string;
	slug: string;
	title: string;
	subtitle?: string;
	year?: string;
	paragraphs: string[];
	details: { label: string; value: string }[];
	cover: Media | null;
	images: Media[];
};

export type ProductOption = {
	name: string;
	/** Key Wix expects when this choice is sent to the cart. */
	key: string;
	/** `variant` options pick a priced variant; `modifier` options are free-form customisations. */
	kind: 'variant' | 'modifier';
	choices: string[];
};

export type ProductVariant = {
	id: string;
	choices: Record<string, string>;
	price: number;
	formattedPrice: string;
	inStock: boolean;
};

export type Product = {
	id: string;
	slug: string;
	name: string;
	description: string;
	currency: string;
	price: number;
	formattedPrice: string;
	inStock: boolean;
	options: ProductOption[];
	variants: ProductVariant[];
	media: Media[];
};

export type CartLine = {
	id: string;
	name: string;
	quantity: number;
	price: string;
	lineTotal: string;
	options: { name: string; value: string }[];
	image: Media | null;
};

export type Cart = {
	lines: CartLine[];
	subtotal: string;
	count: number;
};

/** Where a piece of content came from on this request. */
export type Source = 'wix' | 'snapshot';
