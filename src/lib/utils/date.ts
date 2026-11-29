const partsFormatter = new Intl.DateTimeFormat('ja-JP', {
	year: 'numeric',
	month: '2-digit',
	day: '2-digit',
	timeZone: 'Asia/Tokyo'
});

function parts(iso: string): { year: string; month: string; day: string } | null {
	const date = new Date(iso);
	if (Number.isNaN(date.getTime())) return null;

	const result: Record<string, string> = {};
	for (const part of partsFormatter.formatToParts(date)) {
		if (part.type !== 'literal') result[part.type] = part.value;
	}

	return { year: result.year, month: result.month, day: result.day };
}

/** 2026.03.08 形式（一覧・メタ情報向け） */
export function formatDate(iso: string): string {
	const p = parts(iso);
	return p ? `${p.year}.${p.month}.${p.day}` : '';
}

/** 2026年3月8日 形式（本文向け） */
export function formatDateLong(iso: string): string {
	const date = new Date(iso);
	if (Number.isNaN(date.getTime())) return '';

	return new Intl.DateTimeFormat('ja-JP', {
		year: 'numeric',
		month: 'long',
		day: 'numeric',
		timeZone: 'Asia/Tokyo'
	}).format(date);
}

/** datetime 属性用（YYYY-MM-DD） */
export function toDateAttribute(iso: string): string {
	const p = parts(iso);
	return p ? `${p.year}-${p.month}-${p.day}` : '';
}
