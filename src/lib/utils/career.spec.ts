import { describe, expect, it } from 'vitest';
import type { CareerEntry } from '../types.js';
import { sortCareerEntries } from './career.js';

const entries: CareerEntry[] = [
	{ date: '2025', sortKey: '2025-01', kind: 'award', title: '古い出来事' },
	{ date: '現在', sortKey: '9999-12', kind: 'education', title: 'いま' },
	{ date: '2026.03', sortKey: '2026-03', kind: 'activity', title: '新しい出来事' }
];

describe('sortCareerEntries', () => {
	it('sortKey の降順で並べ、元配列は変更しない', () => {
		const sorted = sortCareerEntries(entries);

		expect(sorted.map((entry) => entry.title)).toEqual(['いま', '新しい出来事', '古い出来事']);
		expect(entries[0].title).toBe('古い出来事');
	});
});
