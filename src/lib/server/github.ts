import { profile } from '../data/profile.js';
import type { ContributionCalendar, ContributionDay, ContributionLevel } from '../types.js';
import { cached } from './cache.js';

const CACHE_TTL_SECONDS = 6 * 60 * 60; // 6時間
const REQUEST_TIMEOUT_MS = 8_000;
const API_BASE = 'https://github-contributions-api.jogruber.de/v4';

interface RawContribution {
	date?: unknown;
	count?: unknown;
	level?: unknown;
}

interface RawResponse {
	total?: Record<string, unknown>;
	contributions?: unknown;
}

function toLevel(value: unknown): ContributionLevel {
	const level = typeof value === 'number' ? value : Number(value);
	if (level <= 0) return 0;
	if (level === 1) return 1;
	if (level === 2) return 2;
	if (level === 3) return 3;
	return 4;
}

/** API レスポンスを検証しつつ、描画に必要な形へ変換する */
export function toCalendar(raw: unknown): ContributionCalendar | null {
	if (!raw || typeof raw !== 'object') return null;
	const response = raw as RawResponse;
	if (!Array.isArray(response.contributions)) return null;

	const days: ContributionDay[] = [];

	for (const item of response.contributions as RawContribution[]) {
		if (!item || typeof item !== 'object') continue;
		if (typeof item.date !== 'string') continue;

		const count = typeof item.count === 'number' ? item.count : Number(item.count);
		if (!Number.isFinite(count)) continue;

		days.push({ date: item.date, count, level: toLevel(item.level) });
	}

	if (days.length === 0) return null;
	days.sort((a, b) => a.date.localeCompare(b.date));

	const rawTotal = response.total?.lastYear;
	const parsedTotal = typeof rawTotal === 'number' ? rawTotal : Number(rawTotal);
	const total = Number.isFinite(parsedTotal)
		? parsedTotal
		: days.reduce((sum, day) => sum + day.count, 0);

	return { total, days };
}

/** 直近1年のコントリビューション。取得できなければ null（UI 側でフォールバック） */
export async function getContributions(): Promise<ContributionCalendar | null> {
	try {
		return await cached('github:contributions:v1', CACHE_TTL_SECONDS, async () => {
			const url = new URL(`${API_BASE}/${profile.githubUsername}`);
			url.searchParams.set('y', 'last');

			const response = await fetch(url, {
				headers: { accept: 'application/json' },
				signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS)
			});

			if (!response.ok) {
				throw new Error(`GitHub コントリビューション取得失敗: HTTP ${response.status}`);
			}

			const calendar = toCalendar(await response.json());
			if (!calendar) throw new Error('GitHub コントリビューションの形式が不正です');
			return calendar;
		});
	} catch (error) {
		console.error('[github] コントリビューションを取得できませんでした', error);
		return null;
	}
}
