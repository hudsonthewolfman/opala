import { projectSnapshot } from '$lib/content/snapshot';
import { mediaFromWix } from '$lib/image';
import type { Media, Project, Source } from '$lib/types';
import { cached, warnOnce, wixConfigured, wixRequest } from './wix';

/** Wix Portfolio → the projects shown on Work and the project pages. */

type WixProject = {
	id?: string;
	title?: string;
	description?: string;
	slug?: string;
	hidden?: boolean;
	sortOrder?: number;
	coverImage?: unknown;
	details?: { label?: string; text?: string; link?: { text?: string; url?: string } }[];
};

type WixItem = {
	id?: string;
	type?: string;
	title?: string;
	sortOrder?: number;
	image?: unknown;
	video?: {
		videoInfo?: {
			id?: string;
			posters?: { id?: string; width?: number; height?: number }[];
		};
	};
};

/** A project video, described by its still frame plus the addresses of the film. */
function videoFromWix(item: WixItem, alt: string): Media | null {
	const info = item.video?.videoInfo;
	const poster = info?.posters?.[0];
	if (!info?.id || !poster?.id) return null;
	const base = `https://video.wixstatic.com/video/${info.id}`;
	return {
		id: poster.id,
		w: poster.width || 720,
		h: poster.height || 1280,
		alt: item.title && !/^[0-9a-f]{32}$/.test(item.title) ? item.title : alt,
		// Not every video has a 720p version; the browser moves on to the next address if one is missing.
		video: [`${base}/720p/mp4/file.mp4`, `${base}/480p/mp4/file.mp4`]
	};
}

/**
 * Presentation details that Wix Portfolio has no field for. Matched on the start of the
 * project's slug; anything a project sets in Wix (e.g. a "Year" detail) takes precedence.
 */
const enrich: Record<string, Partial<Pick<Project, 'year'>> & { details?: Project['details'] }> = {
	'na-moku-hoomau': {
		year: '2026',
		details: [
			{ label: 'Client', value: 'Outrigger Kauaʻi Beach Resort' },
			{ label: 'Where', value: 'Permanent installation, resort lobby' },
			{ label: 'Materials', value: 'Marine debris collected on Hawaiʻi’s shorelines' }
		]
	}
};

export function slugify(text: string): string {
	return text
		.normalize('NFD')
		.replace(/[̀-ͯ]/g, '')
		.replace(/[ʻ'’`]/g, '')
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-+|-+$/g, '');
}

/** "THREE PANEL GRADIENT WAVE" → "Three Panel Gradient Wave"; mixed-case titles are left alone. */
function displayTitle(title: string): string {
	if (title !== title.toUpperCase()) return title;
	return title
		.toLowerCase()
		.replace(/(^|[\s-])(\p{L})/gu, (_, sep, ch) => sep + ch.toUpperCase())
		.replace(/(?<=\s)(Of|The|A|An|And|In|On|To|For)(?=\s)/g, (word) => word.toLowerCase());
}

function normalise(p: WixProject, items: WixItem[]): Project {
	const raw = (p.title ?? '').trim();
	const [main, ...rest] = raw.split(/\s+[-–—]\s+/);
	const title = displayTitle(main).replace(/'/g, 'ʻ');
	const subtitle = rest.length ? displayTitle(rest.join(' — ')) : undefined;
	const slug = slugify(raw);

	const details: Project['details'] = [];
	let year: string | undefined;
	for (const d of p.details ?? []) {
		const value = (d.text ?? d.link?.text ?? '').trim();
		if (!value) continue;
		if (!year && (/year|date/i.test(d.label ?? '') || /^\d{4}$/.test(value))) year = value;
		else details.push({ label: (d.label ?? '').trim() || 'Detail', value });
	}

	const extra = Object.entries(enrich).find(([prefix]) => slug.startsWith(prefix))?.[1];
	const cover = mediaFromWix(p.coverImage, raw);
	const images = items
		.sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))
		.map((i) =>
			i.type === 'VIDEO'
				? videoFromWix(i, `${title} — video`)
				: mediaFromWix(i.image, `${title} — another view`)
		)
		.filter((i): i is Media => i !== null && i.id !== cover?.id);

	return {
		id: p.id ?? slug,
		slug,
		title,
		subtitle,
		year: year ?? extra?.year,
		paragraphs: (p.description ?? '')
			.split(/\n+/)
			.map((s) => s.replace(/​/g, '').trim())
			.filter(Boolean),
		details: [...(extra?.details ?? []), ...details],
		cover,
		images
	};
}

async function loadFromWix(): Promise<Project[]> {
	const { projects = [] } = await wixRequest<{ projects?: WixProject[] }>(
		'/portfolio/v1/projects?paging.limit=100'
	);
	const visible = projects
		.filter((p) => !p.hidden && p.title)
		.sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0));
	return Promise.all(
		visible.map(async (p) => {
			const { items = [] } = await wixRequest<{ items?: WixItem[] }>(
				`/portfolio/v1/projectItems/${p.id}/items?paging.limit=100`
			).catch(() => ({ items: [] as WixItem[] }));
			return normalise(p, items);
		})
	);
}

const load = cached(60_000, async (): Promise<{ projects: Project[]; source: Source }> => {
	if (wixConfigured()) {
		try {
			const projects = await loadFromWix();
			if (projects.length) return { projects, source: 'wix' };
			warnOnce('portfolio-empty', 'Wix Portfolio returned no projects; showing the saved snapshot.');
		} catch (e) {
			warnOnce('portfolio', `Portfolio unavailable (${(e as Error).message}); showing the saved snapshot.`);
		}
	}
	return { projects: projectSnapshot, source: 'snapshot' };
});

export const getProjects = load;

export async function getProject(slug: string) {
	const { projects } = await load();
	const index = projects.findIndex((p) => p.slug === slug);
	if (index === -1) return null;
	return { project: projects[index], next: projects[(index + 1) % projects.length] };
}
