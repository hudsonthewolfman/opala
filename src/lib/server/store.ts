import type { AstroCookies as Cookies } from 'astro';
import { productSnapshot } from '$lib/content/snapshot';
import { mediaFromWix } from '$lib/image';
import type { Cart, Media, Product, Source } from '$lib/types';
import { cached, hasVisitorSession, warnOnce, withVisitor, wixConfigured, wixRequest } from './wix';

/** Wix Stores (catalogue) and Wix eCommerce (cart, checkout). */

const STORES_APP_ID = '215238eb-22a5-4c36-9e7b-e7c08025e04e';
const COUNT_COOKIE = 'opala_cart';

type Price = { amount?: string; formattedAmount?: string };
type WixChoices = { choicesSettings?: { choices?: { key?: string; name?: string; visible?: boolean }[] } };
type WixImage = { image?: unknown };

/** A product as returned by the Wix Stores Catalog V3 API. */
type WixProduct = {
	id: string;
	name?: string;
	slug?: string;
	visible?: boolean;
	plainDescription?: string;
	currency?: string;
	actualPriceRange?: { minValue?: Price };
	inventory?: { availabilityStatus?: string };
	options?: ({ name?: string; key?: string } & WixChoices)[];
	modifiers?: ({ name?: string; key?: string } & WixChoices)[];
	media?: { main?: WixImage; itemsInfo?: { items?: WixImage[] } };
	variantsInfo?: {
		variants?: {
			id: string;
			visible?: boolean;
			choices?: { optionChoiceNames?: { optionName?: string; choiceName?: string } }[];
			price?: { actualPrice?: Price };
			inventoryStatus?: { inStock?: boolean };
		}[];
	};
};

const FIELDS = ['CURRENCY', 'MEDIA_ITEMS_INFO', 'PLAIN_DESCRIPTION', 'VARIANT_OPTION_CHOICE_NAMES'];

const stripHtml = (html: string) =>
	html
		.replace(/<[^>]+>/g, ' ')
		.replace(/&nbsp;/g, ' ')
		.replace(/&amp;/g, '&')
		.replace(/&#39;|&apos;/g, '’')
		.replace(/&quot;/g, '"')
		.replace(/\s+/g, ' ')
		.trim();

function normalise(p: WixProduct): Product {
	const name = p.name ?? '';
	const from = p.actualPriceRange?.minValue ?? {};
	const price = Number(from.amount) || 0;
	const items = p.media?.itemsInfo?.items?.length
		? p.media.itemsInfo.items
		: p.media?.main
			? [p.media.main]
			: [];

	const toOptions = (list: WixProduct['options'], kind: 'variant' | 'modifier') =>
		(list ?? []).map((o) => ({
			name: o.name ?? '',
			key: o.key ?? o.name ?? '',
			kind,
			choices: (o.choicesSettings?.choices ?? [])
				.filter((c) => c.visible !== false)
				.map((c) => c.name ?? c.key ?? '')
		}));

	return {
		id: p.id,
		slug: p.slug ?? '',
		name,
		description: stripHtml(p.plainDescription ?? ''),
		currency: p.currency ?? 'USD',
		price,
		formattedPrice: from.formattedAmount ?? `$${price}`,
		inStock: p.inventory?.availabilityStatus !== 'OUT_OF_STOCK',
		options: [...toOptions(p.options, 'variant'), ...toOptions(p.modifiers, 'modifier')],
		variants: (p.variantsInfo?.variants ?? [])
			.filter((v) => v.visible !== false)
			.map((v) => ({
				id: v.id,
				choices: Object.fromEntries(
					(v.choices ?? []).map((c) => [
						c.optionChoiceNames?.optionName ?? '',
						c.optionChoiceNames?.choiceName ?? ''
					])
				),
				price: Number(v.price?.actualPrice?.amount) || price,
				formattedPrice: v.price?.actualPrice?.formattedAmount ?? from.formattedAmount ?? '',
				inStock: v.inventoryStatus?.inStock ?? true
			})),
		media: items.map((i) => mediaFromWix(i.image, name)).filter((i): i is Media => i !== null)
	};
}

/**
 * The shop sells one made-to-order piece. Until there are more, the Collect page shows the
 * first visible product in the Wix Stores catalogue.
 */
export const getProduct = cached(60_000, async (): Promise<{ product: Product; source: Source }> => {
	if (wixConfigured()) {
		try {
			const { products = [] } = await wixRequest<{ products?: WixProduct[] }>(
				'/stores/v3/products/query',
				{ body: { query: { cursorPaging: { limit: 100 } } } }
			);
			const first = products.find((p) => p.visible !== false);
			if (first) {
				// The list leaves out variants, so read the full product for the price of each size.
				const query = FIELDS.map((f) => `fields=${f}`).join('&');
				const { product } = await wixRequest<{ product: WixProduct }>(
					`/stores/v3/products/${first.id}?${query}`
				);
				return { product: normalise(product), source: 'wix' };
			}
			warnOnce('store-empty', 'Wix Stores returned no products; showing the saved snapshot.');
		} catch (e) {
			warnOnce('store', `Store unavailable (${(e as Error).message}); showing the saved snapshot.`);
		}
	}
	return { product: productSnapshot, source: 'snapshot' };
});

/* ---------- cart ---------- */

type WixCart = {
	lineItems?: {
		id: string;
		quantity?: number;
		productName?: { translated?: string; original?: string };
		price?: { formattedAmount?: string; amount?: string };
		lineItemPrice?: { formattedAmount?: string };
		image?: unknown;
		descriptionLines?: {
			name?: { translated?: string; original?: string };
			plainText?: { translated?: string; original?: string };
			colorInfo?: { translated?: string; original?: string };
		}[];
	}[];
	subtotal?: { formattedAmount?: string };
};

const emptyCart: Cart = { lines: [], subtotal: '', count: 0 };

function toCart(cart: WixCart | undefined): Cart {
	const lines = (cart?.lineItems ?? []).map((l) => {
		const name = l.productName?.translated ?? l.productName?.original ?? '';
		return {
			id: l.id,
			name,
			quantity: l.quantity ?? 1,
			price: l.price?.formattedAmount ?? '',
			lineTotal: l.lineItemPrice?.formattedAmount ?? l.price?.formattedAmount ?? '',
			options: (l.descriptionLines ?? []).map((d) => ({
				name: d.name?.translated ?? d.name?.original ?? '',
				value:
					d.plainText?.translated ??
					d.plainText?.original ??
					d.colorInfo?.translated ??
					d.colorInfo?.original ??
					''
			})),
			image: mediaFromWix(l.image, name)
		};
	});
	return {
		lines,
		subtotal: cart?.subtotal?.formattedAmount ?? '',
		count: lines.reduce((n, l) => n + l.quantity, 0)
	};
}

function remember(cookies: Cookies, cart: Cart) {
	cookies.set(COUNT_COOKIE, String(cart.count), {
		path: '/',
		httpOnly: true,
		sameSite: 'lax',
		maxAge: 60 * 60 * 24 * 90
	});
	return cart;
}

/** Item count for the header, read from a cookie so ordinary page views make no Wix call. */
export const cartCount = (cookies: Cookies) => Number(cookies.get(COUNT_COOKIE)?.value) || 0;

export async function getCart(cookies: Cookies): Promise<Cart> {
	if (!wixConfigured() || !hasVisitorSession(cookies)) return emptyCart;
	return withVisitor(cookies, async (client) => {
		try {
			const { cart } = await wixRequest<{ cart?: WixCart }>('/ecom/v1/carts/current', { client });
			return remember(cookies, toCart(cart));
		} catch (e) {
			// Wix answers 404 when this visitor has no cart yet.
			if ((e as { status?: number }).status === 404) return remember(cookies, emptyCart);
			throw e;
		}
	});
}

export async function addToCart(
	cookies: Cookies,
	product: Product,
	choices: Record<string, string>,
	quantity: number
): Promise<Cart> {
	const variant = product.variants.find((v) =>
		Object.entries(v.choices).every(([name, value]) => choices[name] === value)
	);
	// Variant options (size) select a priced variant; modifiers (colour, shape) ride along.
	const modifiers = Object.fromEntries(
		product.options.filter((o) => o.kind === 'modifier').map((o) => [o.key, choices[o.name]])
	);
	const options: Record<string, unknown> = { options: modifiers };
	if (variant) options.variantId = variant.id;

	return withVisitor(cookies, async (client) => {
		const { cart } = await wixRequest<{ cart?: WixCart }>('/ecom/v1/carts/current/add-to-cart', {
			client,
			body: {
				lineItems: [
					{
						catalogReference: { appId: STORES_APP_ID, catalogItemId: product.id, options },
						quantity
					}
				]
			}
		});
		return remember(cookies, toCart(cart));
	});
}

export async function setQuantity(cookies: Cookies, lineId: string, quantity: number): Promise<Cart> {
	return withVisitor(cookies, async (client) => {
		const { cart } = await wixRequest<{ cart?: WixCart }>(
			quantity > 0
				? '/ecom/v1/carts/current/update-line-items-quantity'
				: '/ecom/v1/carts/current/remove-line-items',
			{
				client,
				body: quantity > 0 ? { lineItems: [{ id: lineId, quantity }] } : { lineItemIds: [lineId] }
			}
		);
		return remember(cookies, toCart(cart));
	});
}

/** Create a checkout from the visitor's cart and return the Wix-hosted checkout URL. */
export async function checkoutUrl(cookies: Cookies, origin: string): Promise<string> {
	return withVisitor(cookies, async (client) => {
		const { checkoutId } = await wixRequest<{ checkoutId: string }>(
			'/ecom/v1/carts/current/create-checkout',
			{ client, body: { channelType: 'WEB' } }
		);
		const { redirectSession } = await wixRequest<{ redirectSession: { fullUrl: string } }>(
			'/redirect-session/v1/redirect-session',
			{
				client,
				body: {
					ecomCheckout: { checkoutId },
					callbacks: {
						postFlowUrl: `${origin}/collect`,
						thankYouPageUrl: `${origin}/collect/thank-you`,
						cartPageUrl: `${origin}/cart`
					}
				}
			}
		);
		return redirectSession.fullUrl;
	});
}

export function clearCartCount(cookies: Cookies) {
	cookies.delete(COUNT_COOKIE, { path: '/' });
}
