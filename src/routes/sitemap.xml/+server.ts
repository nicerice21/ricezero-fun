import { site } from '#lib/data/profile.js';
import { getWorks } from '#lib/server/works.js';

function escapeXml(value: string): string {
	return value
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;')
		.replace(/'/g, '&apos;');
}

function url(path: string, options: { lastmod?: string; priority?: string } = {}): string {
	const parts = [`<loc>${escapeXml(new URL(path, site.url).href)}</loc>`];
	if (options.lastmod) parts.push(`<lastmod>${options.lastmod}</lastmod>`);
	if (options.priority) parts.push(`<priority>${options.priority}</priority>`);
	return `<url>${parts.join('')}</url>`;
}

export async function GET() {
	const { works } = await getWorks();

	const entries = [
		url('/', { priority: '1.0' }),
		url('/works', { priority: '0.9' }),
		url('/career', { priority: '0.8' }),
		url('/blog', { priority: '0.8' }),
		url('/contact', { priority: '0.6' }),
		url('/privacy', { priority: '0.2' }),
		...works.map((work) =>
			url(`/works/${work.slug}`, {
				lastmod: work.publishedAt?.slice(0, 10),
				priority: '0.7'
			})
		)
	];

	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.join('\n')}
</urlset>`;

	return new Response(xml, {
		headers: {
			'content-type': 'application/xml; charset=utf-8',
			'cache-control': 'public, max-age=0, s-maxage=3600'
		}
	});
}
