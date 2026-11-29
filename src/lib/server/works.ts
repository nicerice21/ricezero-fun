import { MICROCMS_API_KEY, MICROCMS_SERVICE_DOMAIN } from '$app/env/private';
import fallback from '../data/works.fallback.json';
import type { Work } from '../types.js';
import { cached } from './cache.js';
import {
	sortWorks,
	toWork,
	type MicrocmsWorkRecord,
	type WorkListResponse
} from './works.parse.js';

const CACHE_TTL_SECONDS = 10 * 60; // 10分
const REQUEST_TIMEOUT_MS = 8_000;
const LOCAL_WORKS = sortWorks(fallback.works as Work[]);

interface MicrocmsListResponse {
	contents?: MicrocmsWorkRecord[];
	totalCount?: number;
}

/**
 * 作品一覧を取得する。
 *
 * - `MICROCMS_SERVICE_DOMAIN` / `MICROCMS_API_KEY` があれば MicroCMS から（10分キャッシュ）
 * - 未設定または取得失敗時は、旧サイトから移行したローカルデータを使う
 *
 * MicroCMS の `works` エンドポイントに必要なフィールドは docs/content.md を参照。
 */
export async function getWorks(): Promise<WorkListResponse> {
	const domain = MICROCMS_SERVICE_DOMAIN?.replace(/^https?:\/\//, '').replace(/\/+$/, '');
	const apiKey = MICROCMS_API_KEY?.trim();

	if (!domain || !apiKey) {
		return { works: LOCAL_WORKS, source: 'local' };
	}

	try {
		const works = await cached<Work[]>('works:list:v1', CACHE_TTL_SECONDS, async () => {
			const url = new URL(`https://${domain}.microcms.io/api/v1/works`);
			url.searchParams.set('limit', '100');
			url.searchParams.set('orders', '-publishedAt');

			const response = await fetch(url, {
				headers: { 'X-MICROCMS-API-KEY': apiKey },
				signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS)
			});

			if (!response.ok) {
				throw new Error(`MicroCMS 取得失敗: HTTP ${response.status}`);
			}

			const json = (await response.json()) as MicrocmsListResponse;
			return sortWorks(
				(json.contents ?? []).flatMap((record) => {
					const work = toWork(record);
					return work ? [work] : [];
				})
			);
		});

		return { works, source: 'microcms' };
	} catch (error) {
		console.error('[works] MicroCMS からの取得に失敗したためローカルデータを使用します', error);
		return { works: LOCAL_WORKS, source: 'local' };
	}
}

export async function getWork(slug: string): Promise<Work | null> {
	const { works } = await getWorks();
	return works.find((work) => work.slug === slug) ?? null;
}
