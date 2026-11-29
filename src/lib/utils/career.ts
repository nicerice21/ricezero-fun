import type { CareerEntry } from '../types.js';

/** 新しい順（sortKey は比較可能な文字列であること） */
export function sortCareerEntries(entries: CareerEntry[]): CareerEntry[] {
	return [...entries].sort((a, b) => b.sortKey.localeCompare(a.sortKey));
}
