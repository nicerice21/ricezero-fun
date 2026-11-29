import type { Work, WorkCategory, WorkImage, WorkLink } from '../types.js';

/** MicroCMS の `works` エンドポイントから返るレコード（利用するフィールドのみ） */
export interface MicrocmsWorkRecord {
	id: string;
	title?: string;
	summary?: string;
	category?: string | string[];
	tags?: string | string[];
	tech?: string | string[];
	thumbnail?: { url?: string; width?: number; height?: number } | null;
	body?: string;
	links?: { label?: string; url?: string }[] | null;
	repoUrl?: string;
	demoUrl?: string;
	articleUrl?: string;
	publishedAt?: string;
	createdAt?: string;
}

export interface WorkListResponse {
	works: Work[];
	/** どこから取得したか（ローカル開発時のフォールバックをUI・ログで区別する） */
	source: 'microcms' | 'local';
}

const CATEGORIES: WorkCategory[] = ['research', 'web', 'hardware'];

function splitList(value: string | string[] | undefined): string[] {
	if (!value) return [];
	const list = Array.isArray(value) ? value : value.split(',');
	return list.map((item) => item.trim()).filter(Boolean);
}

function toCategory(value: string | string[] | undefined): WorkCategory {
	const raw = Array.isArray(value) ? value[0] : value;
	return CATEGORIES.includes(raw as WorkCategory) ? (raw as WorkCategory) : 'web';
}

function toImage(value: MicrocmsWorkRecord['thumbnail']): WorkImage | null {
	if (!value?.url) return null;
	return { url: value.url, width: value.width, height: value.height };
}

function toLinks(record: MicrocmsWorkRecord): WorkLink[] {
	const links: WorkLink[] = [];

	if (Array.isArray(record.links)) {
		for (const link of record.links) {
			if (link?.url) links.push({ label: link.label?.trim() || 'リンク', url: link.url });
		}
	}

	if (record.repoUrl) links.push({ label: 'GitHub リポジトリ', url: record.repoUrl });
	if (record.demoUrl) links.push({ label: 'サイトを見る', url: record.demoUrl });
	if (record.articleUrl) links.push({ label: '記事を読む', url: record.articleUrl });

	const seen = new Set<string>();
	return links.filter((link) => {
		if (seen.has(link.url)) return false;
		seen.add(link.url);
		return true;
	});
}

/**
 * MicroCMS のレコードをサイトの `Work` に正規化する。
 * タイトルが空のレコードは表示しない（null）。
 */
export function toWork(record: MicrocmsWorkRecord): Work | null {
	const title = record.title?.trim();
	if (!title) return null;

	return {
		slug: record.id,
		title,
		summary: record.summary?.trim() ?? '',
		category: toCategory(record.category),
		tags: splitList(record.tags),
		tech: splitList(record.tech),
		thumbnail: toImage(record.thumbnail),
		body: record.body ?? '',
		links: toLinks(record),
		publishedAt: record.publishedAt ?? record.createdAt ?? null
	};
}

export function sortWorks(works: Work[]): Work[] {
	return [...works].sort((a, b) => {
		const aTime = a.publishedAt ? Date.parse(a.publishedAt) : 0;
		const bTime = b.publishedAt ? Date.parse(b.publishedAt) : 0;
		return bTime - aTime;
	});
}

/** カテゴリで絞り込む（不正な値は「すべて」扱い） */
export function filterWorks(works: Work[], category: string | null): Work[] {
	if (!CATEGORIES.includes(category as WorkCategory)) return works;
	return works.filter((work) => work.category === category);
}
