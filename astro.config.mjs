// @ts-check
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import { loadEnv } from 'vite';
import svelte from '@astrojs/svelte';
import wix from '@wix/astro';
import wixPages from '@wix/astro-pages';
import wixHostingAdapter from '@wix/astro-wix-hosting-adapter';

// Wix's integration needs the settings that `npx wix env pull` writes to `.env.local` (it asks
// you to log in to Wix first). Until that has been run, the site still starts without it:
// the pages talk to Wix through the client ID in src/lib/config.ts.
const linked = Boolean(loadEnv('production', process.cwd(), '').WIX_CLIENT_SECRET);
if (!linked) console.warn('[wix] Not linked to Wix yet (run `npx wix env pull`). Starting without the Wix integration.');

// https://astro.build/config
export default defineConfig({
	integrations: [...(linked ? [wix(), wixPages()] : []), svelte()],
	security: { checkOrigin: false },
	adapter: wixHostingAdapter(),
	image: { domains: ['static.wixstatic.com'] },
	output: 'server',
	vite: {
		resolve: { alias: { $lib: fileURLToPath(new URL('./src/lib', import.meta.url)) } }
	}
});
