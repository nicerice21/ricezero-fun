import { describe, expect, it } from 'vitest';
import { blogSources } from '../data/profile.js';
import { parseFeed, stripHtml } from './blog.js';

const qiita = blogSources.find((source) => source.id === 'qiita')!;
const note = blogSources.find((source) => source.id === 'note')!;

const atom = `<?xml version="1.0" encoding="UTF-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
	<title>RiceZero</title>
	<entry>
		<id>tag:qiita.com,2005:PublicArticle/1</id>
		<published>2025-12-24T00:01:35+09:00</published>
		<link rel="alternate" type="text/html" href="https://qiita.com/RiceZero/items/abc"/>
		<title>NPU を使用率100％にしたい！</title>
		<content type="text">はじめに &lt;b&gt;太字&lt;/b&gt; の本文です。</content>
	</entry>
	<entry>
		<id>tag:qiita.com,2005:PublicArticle/2</id>
		<published>not-a-date</published>
		<link rel="alternate" href="https://qiita.com/RiceZero/items/invalid"/>
		<title>日付が壊れている記事</title>
	</entry>
</feed>`;

const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss xmlns:webfeeds="http://webfeeds.org/rss/1.0" version="2.0">
	<channel>
		<title>RiceZero</title>
		<item>
			<title>VPS に Open OnDemand を入れて遊ぶ</title>
			<description><![CDATA[<h2>はじめに</h2><p>Open OnDemand というものを知った。<br>HPC を GUI で操作する。</p>]]></description>
			<pubDate>Sat, 23 May 2026 01:55:26 +0900</pubDate>
			<link>https://note.com/ricezero21/n/n97fd0fab854b</link>
			<guid>https://note.com/ricezero21/n/n97fd0fab854b</guid>
		</item>
	</channel>
</rss>`;

describe('parseFeed', () => {
	it('Atom から必要な項目を正規化する', () => {
		const posts = parseFeed(atom, qiita);

		expect(posts).toHaveLength(1);
		expect(posts[0]).toMatchObject({
			title: 'NPU を使用率100％にしたい！',
			url: 'https://qiita.com/RiceZero/items/abc',
			source: 'qiita',
			publishedAt: '2025-12-23T15:01:35.000Z'
		});
		expect(posts[0].summary).toContain('はじめに');
	});

	it('RSS 2.0 の CDATA をプレーンテキストにする', () => {
		const posts = parseFeed(rss, note);

		expect(posts).toHaveLength(1);
		expect(posts[0].title).toBe('VPS に Open OnDemand を入れて遊ぶ');
		expect(posts[0].source).toBe('note');
		expect(posts[0].summary).not.toContain('<');
		expect(posts[0].summary).toContain('HPC を GUI で操作する。');
	});

	it('日付が不正な記事は落とす', () => {
		const posts = parseFeed(atom, qiita);
		expect(posts.some((post) => post.url.includes('invalid'))).toBe(false);
	});
});

describe('stripHtml', () => {
	it('タグ・実体参照・連続空白を整理する', () => {
		const text = stripHtml('<p>Hello&nbsp;<strong>world</strong></p>\n<p>&amp; more</p>');
		expect(text).toBe('Hello world & more');
	});

	it('長すぎる概要は切り詰める（parseFeed 経由）', () => {
		const long = `<rss><channel><item><title>t</title><link>https://example.com</link><pubDate>Sat, 23 May 2026 01:55:26 +0900</pubDate><description>${'あ'.repeat(300)}</description></item></channel></rss>`;
		const [post] = parseFeed(long, note);
		expect(post.summary.length).toBe(141);
		expect(post.summary.endsWith('…')).toBe(true);
	});
});
