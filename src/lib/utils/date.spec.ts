import { describe, expect, it } from 'vitest';
import { formatDate, formatDateLong, toDateAttribute } from './date.js';

describe('formatDate', () => {
	it('日本時間の日付をゼロ埋めで返す', () => {
		expect(formatDate('2026-03-08T00:00:00.000Z')).toBe('2026.03.08');
	});

	it('UTC の夜は翌日の日本時間になる', () => {
		expect(formatDate('2026-03-08T20:00:00.000Z')).toBe('2026.03.09');
	});

	it('不正な日付は空文字', () => {
		expect(formatDate('invalid')).toBe('');
	});
});

describe('formatDateLong', () => {
	it('日本語の長い表記にする', () => {
		expect(formatDateLong('2026-03-08T00:00:00.000Z')).toBe('2026年3月8日');
	});
});

describe('toDateAttribute', () => {
	it('datetime 属性用の YYYY-MM-DD を返す', () => {
		expect(toDateAttribute('2026-03-08T20:00:00.000Z')).toBe('2026-03-09');
	});
});
