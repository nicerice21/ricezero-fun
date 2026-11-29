import type { BlogSource, CareerKind, WorkCategory } from '../types.js';

export const site = {
	url: 'https://ricezero.fun',
	name: 'RiceZero',
	title: 'RiceZero – Portfolio',
	description:
		'Python が好きな学生エンジニア RiceZero のポートフォリオ。「オモシロイを形に」をモットーに、AI・自然言語処理・Web・電子工作の制作物を公開しています。',
	locale: 'ja_JP',
	/** OGP 画像（public/ 配下） */
	ogImage: '/og-default.png'
} as const;

export const profile = {
	name: 'RiceZero',
	kana: 'ライスゼロ',
	role: '学生エンジニア',
	tagline: 'オモシロイを形に',
	lead: 'Python が好きな学生エンジニア。',
	description:
		'AI・自然言語処理・電子工作で、ガラクタをつくっています。研究で扱うデータも、Web の画面も、ハンダごての先も、ぜんぶ同じ「つくる」の続きです。',
	email: 'hello@ricezero.fun',
	githubUsername: 'nicerice21',
	location: 'Japan',
	/** プロフィール写真。public/ に差し替える */
	avatar: '/avatar.svg',
	affiliations: ['情報科学の達人 7th 採択']
} as const;

export const snsLinks = [
	{ id: 'github', label: 'GitHub', handle: '@nicerice21', url: 'https://github.com/nicerice21' },
	{ id: 'x', label: 'X', handle: '@ricezero21', url: 'https://x.com/ricezero21' },
	{ id: 'qiita', label: 'Qiita', handle: '@RiceZero', url: 'https://qiita.com/RiceZero' },
	{ id: 'note', label: 'Note', handle: '@ricezero21', url: 'https://note.com/ricezero21' },
	{
		id: 'hatena',
		label: 'はてなブログ',
		handle: 'NiceNaライス',
		url: 'https://nicerice21.hatenablog.com'
	}
] as const;

/** 「つくる」の3本柱 */
export const axes = [
	{
		id: 'data',
		index: '01',
		label: 'DATA / AI',
		title: 'データと AI',
		color: 'var(--color-accent-blue)',
		description: '自然言語処理や画像処理を中心に、データを読み解いてモデルに落とし込む研究と実装。'
	},
	{
		id: 'web',
		index: '02',
		label: 'WEB',
		title: 'Web 開発',
		color: 'var(--color-accent)',
		description:
			'触って気持ちいい UI と、軽く動く仕組み。フロントから API まで、ひと続きで組み立てます。'
	},
	{
		id: 'hardware',
		index: '03',
		label: 'HARDWARE',
		title: '電子工作',
		color: 'var(--color-accent-green)',
		description:
			'ハンダごてとマイコンで、画面の外側に出力する。センサーと基板から生まれるガラクタも作品です。'
	}
] as const;

export const skillGroups = [
	{ label: 'Language', items: ['Python', 'TypeScript', 'Node.js'] },
	{ label: 'Framework', items: ['FastAPI', 'SvelteKit', 'Astro', 'PyTorch', 'Bottle.py'] },
	{ label: 'Tools', items: ['Git & GitHub', 'Docker', 'KiCad'] },
	{ label: 'Others', items: ['AI との協働開発', '電子工作', 'UI/UX デザイン'] }
] as const;

export const workCategories: Record<WorkCategory, { label: string; short: string; color: string }> =
	{
		research: { label: '研究・AI', short: 'AI', color: 'var(--color-accent-blue)' },
		web: { label: 'Web 開発', short: 'Web', color: 'var(--color-accent)' },
		hardware: { label: '電子工作', short: 'HW', color: 'var(--color-accent-green)' }
	};

export const careerKinds: Record<CareerKind, { label: string; color: string }> = {
	education: { label: '学び', color: 'var(--color-accent-blue)' },
	award: { label: '受賞・採択', color: 'var(--color-accent)' },
	activity: { label: '活動', color: 'var(--color-accent-green)' }
};

export const blogSources: BlogSource[] = [
	{
		id: 'qiita',
		name: 'Qiita',
		url: 'https://qiita.com/RiceZero',
		feedUrl: 'https://qiita.com/RiceZero/feed'
	},
	{
		id: 'note',
		name: 'Note',
		url: 'https://note.com/ricezero21',
		feedUrl: 'https://note.com/ricezero21/rss'
	},
	{
		id: 'hatena',
		name: 'はてなブログ',
		url: 'https://nicerice21.hatenablog.com',
		feedUrl: 'https://nicerice21.hatenablog.com/feed'
	}
];

type NavHref = '/' | '/works' | '/career' | '/blog' | '/contact';

export const navItems: { href: NavHref; label: string; en: string }[] = [
	{ href: '/', label: 'ホーム', en: 'Home' },
	{ href: '/works', label: '作品', en: 'Works' },
	{ href: '/career', label: '経歴', en: 'Career' },
	{ href: '/blog', label: 'ブログ', en: 'Blog' },
	{ href: '/contact', label: 'コンタクト', en: 'Contact' }
];
