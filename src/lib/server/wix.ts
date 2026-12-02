import { createClient, OAuthStrategy } from '@wix/sdk';
import type { AstroCookies } from 'astro';
import { WIX_CLIENT_ID } from '$lib/config';

type Cookies = AstroCookies;

/**
 * Thin server-side access to the Wix Headless REST API.
 *
 * Reads (portfolio, catalogue) share one anonymous visitor session. Anything tied to a person
 * (cart, checkout, form submissions) uses that visitor's own session, kept in a cookie.
 */

const API = 'https://www.wixapis.com';
const SESSION_COOKIE = 'opala_wix';
const TIMEOUT_MS = 10_000;

type Client = ReturnType<typeof makeClient>;

export class WixError extends Error {
	constructor(
		public status: number,
		public code: string | undefined,
		message: string
	) {
		super(message);
	}
}

export const wixConfigured = () => Boolean(WIX_CLIENT_ID);

function makeClient(refreshToken?: string) {
	const clientId = WIX_CLIENT_ID;
	if (!clientId) throw new WixError(0, 'NOT_CONFIGURED', 'The Wix client ID is not set');
	return createClient({
		auth: OAuthStrategy({
			clientId,
			tokens: refreshToken
				? {
						accessToken: { value: '', expiresAt: 0 },
						refreshToken: { value: refreshToken, role: 'visitor' as never }
					}
				: undefined
		})
	});
}

let shared: Client | undefined;

type RequestOptions = { method?: 'GET' | 'POST'; body?: unknown; client?: Client };

export async function wixRequest<T>(path: string, opts: RequestOptions = {}): Promise<T> {
	const client = opts.client ?? (shared ??= makeClient());
	const res = await client.fetchWithAuth(API + path, {
		method: opts.method ?? (opts.body ? 'POST' : 'GET'),
		headers: { 'Content-Type': 'application/json' },
		body: opts.body ? JSON.stringify(opts.body) : undefined,
		signal: AbortSignal.timeout(TIMEOUT_MS)
	});

	const text = await res.text();
	let data: unknown = {};
	try {
		data = text ? JSON.parse(text) : {};
	} catch {
		// Non-JSON body: keep the status and raw text for the error below.
	}

	if (!res.ok) {
		const d = data as { message?: string; details?: { applicationError?: { code?: string } } };
		throw new WixError(
			res.status,
			d.details?.applicationError?.code,
			d.message || text.slice(0, 200) || `Wix responded ${res.status}`
		);
	}
	return data as T;
}

/**
 * Run `fn` with the current visitor's Wix session, creating one on first use and saving it
 * back to the cookie so the same cart follows them between requests.
 */
export async function withVisitor<T>(cookies: Cookies, fn: (client: Client) => Promise<T>) {
	const client = makeClient(cookies.get(SESSION_COOKIE)?.value);
	try {
		return await fn(client);
	} finally {
		const refresh = client.auth.getTokens().refreshToken?.value;
		if (refresh) {
			cookies.set(SESSION_COOKIE, refresh, {
				path: '/',
				httpOnly: true,
				sameSite: 'lax',
				secure: !import.meta.env.DEV,
				maxAge: 60 * 60 * 24 * 90
			});
		}
	}
}

export const hasVisitorSession = (cookies: Cookies) => Boolean(cookies.get(SESSION_COOKIE)?.value);

/** Small time-based cache so every page view doesn't hit Wix, while dashboard edits still show up quickly. */
export function cached<T>(ttlMs: number, load: () => Promise<T>): () => Promise<T> {
	let value: { at: number; data: Promise<T> } | undefined;
	return () => {
		if (!value || Date.now() - value.at > ttlMs) {
			const data = load();
			value = { at: Date.now(), data };
			data.catch(() => {
				if (value?.data === data) value = undefined;
			});
		}
		return value.data;
	};
}

const warned = new Set<string>();
export function warnOnce(key: string, message: string) {
	if (warned.has(key)) return;
	warned.add(key);
	console.warn(`[wix] ${message}`);
}
