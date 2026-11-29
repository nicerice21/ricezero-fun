export type WorkCategory = 'research' | 'web' | 'hardware';

export interface WorkLink {
	label: string;
	url: string;
}

export interface WorkImage {
	url: string;
	width?: number;
	height?: number;
}

export interface Work {
	/** URL に使う識別子（MicroCMS のコンテンツID） */
	slug: string;
	title: string;
	summary: string;
	category: WorkCategory;
	tags: string[];
	tech: string[];
	thumbnail: WorkImage | null;
	/** MicroCMS のリッチテキスト（HTML） */
	body: string;
	links: WorkLink[];
	publishedAt: string | null;
}

export type BlogSourceId = 'qiita' | 'note' | 'hatena';

export interface BlogSource {
	id: BlogSourceId;
	name: string;
	url: string;
	feedUrl: string;
}

export interface BlogPost {
	id: string;
	title: string;
	url: string;
	publishedAt: string;
	/** 記事概要（HTML タグを除去したテキスト） */
	summary: string;
	source: BlogSourceId;
}

export interface BlogFeedResult {
	posts: BlogPost[];
	fetchedAt: string;
	/** 取得に失敗したフィード（部分失敗をUIで伝えるため） */
	failedSources: BlogSourceId[];
}

export type ContributionLevel = 0 | 1 | 2 | 3 | 4;

export interface ContributionDay {
	date: string;
	count: number;
	level: ContributionLevel;
}

export interface ContributionCalendar {
	total: number;
	days: ContributionDay[];
}

export type CareerKind = 'award' | 'education' | 'activity';

export interface CareerEntry {
	/** 表示用の年月表記（例: 2025.11） */
	date: string;
	/** 並び替え用の ISO 風文字列（例: 2025-11） */
	sortKey: string;
	kind: CareerKind;
	title: string;
	organization?: string;
	description?: string;
	link?: string;
}

export interface CareerData {
	entries: CareerEntry[];
}
