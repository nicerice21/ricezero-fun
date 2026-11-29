import { XMLParser } from 'fast-xml-parser';
import { blogSources } from '../data/profile.js';
import type { BlogFeedResult, BlogPost, BlogSource, BlogSourceId } from '../types.js';
import { cached } from './cache.js';

const CACHE_TTL_SECONDS = 60 * 60; // 1時間
const FEED_TIMEOUT_MS = 8_000;
const SUMMARY_LENGTH = 140;

const parser = new XMLParser({
	ignoreAttributes: false,
	attributeNamePrefix: '@_',
	textNodeName: '#text',
	cdataPropName: false,
	parseTagValue: false,
	trimValues: true,
	processEntities: true
});

type XmlValue = unknown;

function asText(value: XmlValue): string {
	if (typeof value === 'string') return value;
	if (typeof value === 'number' || typeof value === 'boolean') return String(value);
	if (Array.isArray(value)) return value.map(asText).join('');
	if (value && typeof value === 'object') {
		const record = value as Record<string, XmlValue>;
		return record['#text'] === undefined ? '' : asText(record['#text']);
	}
	return '';
}

function asArray(value: XmlValue): Record<string, XmlValue>[] {
	if (!value) return [];
	return (Array.isArray(value) ? value : [value]).filter(
		(item): item is Record<string, XmlValue> => typeof item === 'object' && item !== null
	);
}

function pickLink(value: XmlValue): string {
	const links = Array.isArray(value) ? value : value ? [value] : [];
	let fallback = '';

	for (const link of links) {
		if (typeof link === 'string') {
			if (!fallback) fallback = link;
			continue;
		}
		if (!link || typeof link !== 'object') continue;

		const record = link as Record<string, XmlValue>;
		const href = typeof record['@_href'] === 'string' ? record['@_href'] : '';
		const rel = typeof record['@_rel'] === 'string' ? record['@_rel'] : '';

		if (href && (rel === '' || rel === 'alternate')) return href;
		if (href && !fallback) fallback = href;
	}

	return fallback || asText(value);
}

const ENTITIES: Record<string, string> = {
	'&amp;': '&',
	'&lt;': '<',
	'&gt;': '>',
	'&quot;': '"',
	'&#39;': "'",
	'&apos;': "'",
	'&nbsp;': ' '
};

function isPrintableCodePoint(code: number): boolean {
	return Number.isFinite(code) && code > 0 && code <= 0x10ffff;
}

/** HTML タグと実体参照を落として、一覧用のプレーンテキストにする */
export function stripHtml(input: string): string {
	let text = input
		.replace(/<(script|style)[\s\S]*?<\/\1>/gi, ' ')
		.replace(/<\/(p|div|li|h[1-6]|blockquote|tr)>/gi, ' ')
		.replace(/<br\s*\/?>/gi, ' ')
		.replace(/<[^>]+>/g, '');

	text = text.replace(/&[a-zA-Z#0-9]+;/g, (entity) => {
		if (ENTITIES[entity]) return ENTITIES[entity];
		if (entity.startsWith('&#x') || entity.startsWith('&#X')) {
			const code = Number.parseInt(entity.slice(3, -1), 16);
			return isPrintableCodePoint(code) ? String.fromCodePoint(code) : ' ';
		}
		if (entity.startsWith('&#')) {
			const code = Number.parseInt(entity.slice(2, -1), 10);
			return isPrintableCodePoint(code) ? String.fromCodePoint(code) : ' ';
		}
		return ' ';
	});

	return text.replace(/\s+/g, ' ').trim();
}

function truncate(text: string, max: number): string {
	if (text.length <= max) return text;
	return `${text.slice(0, max).trimEnd()}…`;
}

function firstText(record: Record<string, XmlValue>, keys: string[]): string {
	for (const key of keys) {
		const text = asText(record[key]).trim();
		if (text) return text;
	}
	return '';
}

/** RSS 2.0 / Atom の両方を、必要な項目だけ取り出して正規化する */
export function parseFeed(xml: string, source: BlogSource): BlogPost[] {
	const doc = parser.parse(xml) as Record<string, XmlValue>;
	const rss = doc.rss as Record<string, XmlValue> | undefined;
	const channel = rss?.channel as Record<string, XmlValue> | undefined;

	const items = channel
		? asArray(channel.item)
		: asArray((doc.feed as Record<string, XmlValue>)?.entry);

	const posts: BlogPost[] = [];

	for (const item of items) {
		const title = asText(item.title).trim();
		const url = pickLink(item.link) || asText(item.url).trim();
		const dateText = firstText(item, ['pubDate', 'published', 'updated', 'dc:date', 'date']);
		const rawSummary = firstText(item, ['summary', 'description', 'content:encoded', 'content']);

		if (!title || !url) continue;

		const date = new Date(dateText);
		if (Number.isNaN(date.getTime())) continue;

		posts.push({
			id: `${source.id}:${url}`,
			title,
			url,
			publishedAt: date.toISOString(),
			summary: truncate(stripHtml(rawSummary), SUMMARY_LENGTH),
			source: source.id
		});
	}

	return posts;
}

async function fetchSource(source: BlogSource): Promise<BlogPost[]> {
	const response = await fetch(source.feedUrl, {
		headers: {
			accept: 'application/atom+xml, application/rss+xml, application/xml;q=0.9, */*;q=0.8',
			'user-agent': 'ricezero-fun/0.1 (+https://ricezero.fun)'
		},
		signal: AbortSignal.timeout(FEED_TIMEOUT_MS)
	});

	if (!response.ok) {
		throw new Error(`フィード取得に失敗 (${source.id}): HTTP ${response.status}`);
	}

	return parseFeed(await response.text(), source);
}

/**
 * Qiita / Note / はてなブログのフィードを並列取得して新着順に統合する。
 * 1つ失敗しても残りで一覧を作る（FR-17）。
 */
export async function getBlogFeed(): Promise<BlogFeedResult> {
	return cached('blog:feed:v1', CACHE_TTL_SECONDS, async () => {
		const results = await Promise.allSettled(blogSources.map((source) => fetchSource(source)));

		const posts: BlogPost[] = [];
		const failedSources: BlogSourceId[] = [];

		results.forEach((result, index) => {
			const source = blogSources[index];
			if (result.status === 'fulfilled') {
				posts.push(...result.value);
			} else {
				failedSources.push(source.id);
				console.error(`[blog] ${source.id} の取得に失敗しました`, result.reason);
			}
		});

		const seen = new Set<string>();
		const unique = posts.filter((post) => {
			if (seen.has(post.url)) return false;
			seen.add(post.url);
			return true;
		});

		unique.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

		return {
			posts: unique,
			fetchedAt: new Date().toISOString(),
			failedSources
		};
	});
}
