import { describe, expect, it } from 'vitest';
import { toCalendar } from './github.js';

describe('toCalendar', () => {
	it('日付順に並べ、合計を拾う', () => {
		const calendar = toCalendar({
			total: { lastYear: 12 },
			contributions: [
				{ date: '2026-01-02', count: 3, level: 2 },
				{ date: '2026-01-01', count: 9, level: 4 }
			]
		});

		expect(calendar).not.toBeNull();
		expect(calendar?.total).toBe(12);
		expect(calendar?.days.map((day) => day.date)).toEqual(['2026-01-01', '2026-01-02']);
	});

	it('level を 0〜4 に丸める', () => {
		const calendar = toCalendar({
			contributions: [
				{ date: '2026-01-01', count: 0, level: -1 },
				{ date: '2026-01-02', count: 1, level: 1 },
				{ date: '2026-01-03', count: 2, level: 9 }
			]
		});

		expect(calendar?.days.map((day) => day.level)).toEqual([0, 1, 4]);
	});

	it('不正なレスポンスは null', () => {
		expect(toCalendar(null)).toBeNull();
		expect(toCalendar({ contributions: 'nope' })).toBeNull();
		expect(toCalendar({ contributions: [] })).toBeNull();
	});
});
