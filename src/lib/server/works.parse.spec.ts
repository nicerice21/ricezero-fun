import { describe, expect, it } from 'vitest';
import type { Work } from '../types.js';
import { filterWorks, sortWorks, toWork } from './works.parse.js';

const base = {
	id: 'sample',
	title: 'サンプル作品',
	summary: '概要',
	category: 'web',
	tags: 'タグ1, タグ2',
	tech: 'Svelte, TypeScript',
	thumbnail: { url: 'https://example.com/a.png', width: 1200, height: 675 },
	body: '<p>本文</p>',
	publishedAt: '2026-03-01T00:00:00.000Z'
};

describe('toWork', () => {
	it('MicroCMS レコードを Work に変換する', () => {
		const work = toWork(base);

		expect(work).not.toBeNull();
		expect(work).toMatchObject({
			slug: 'sample',
			title: 'サンプル作品',
			category: 'web',
			tags: ['タグ1', 'タグ2'],
			tech: ['Svelte', 'TypeScript']
		});
		expect(work?.links).toEqual([]);
	});

	it('リンクを重複なく組み立てる', () => {
		const work = toWork({
			...base,
			links: [{ label: 'デモ', url: 'https://example.com/demo' }],
			demoUrl: 'https://example.com/demo',
			repoUrl: 'https://github.com/example/repo'
		});

		expect(work?.links).toEqual([
			{ label: 'デモ', url: 'https://example.com/demo' },
			{ label: 'GitHub リポジトリ', url: 'https://github.com/example/repo' }
		]);
	});

	it('タイトルが空なら null', () => {
		expect(toWork({ ...base, title: '   ' })).toBeNull();
	});

	it('未知のカテゴリは web にフォールバックする', () => {
		expect(toWork({ ...base, category: 'unknown' })?.category).toBe('web');
	});
});

describe('filterWorks', () => {
	const works = [
		{ ...toWork(base)!, slug: 'a', category: 'web' },
		{ ...toWork(base)!, slug: 'b', category: 'research' },
		{ ...toWork(base)!, slug: 'c', category: 'hardware' }
	] as Work[];

	it('カテゴリで絞り込む', () => {
		expect(filterWorks(works, 'research').map((work) => work.slug)).toEqual(['b']);
	});

	it('不正なカテゴリは全件返す', () => {
		expect(filterWorks(works, 'nope')).toHaveLength(3);
		expect(filterWorks(works, null)).toHaveLength(3);
	});
});

describe('sortWorks', () => {
	it('公開日の新しい順に並べる', () => {
		const works = [
			{ ...toWork(base)!, slug: 'old', publishedAt: '2025-01-01T00:00:00.000Z' },
			{ ...toWork(base)!, slug: 'new', publishedAt: '2026-05-01T00:00:00.000Z' },
			{ ...toWork(base)!, slug: 'none', publishedAt: null }
		] as Work[];

		expect(sortWorks(works).map((work) => work.slug)).toEqual(['new', 'old', 'none']);
	});
});
