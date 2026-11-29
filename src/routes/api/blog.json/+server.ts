import { getBlogFeed } from '#lib/server/blog.js';

/**
 * 統合ブログフィード（FR-15 / FR-17）
 * edge でフィードを取得・キャッシュし、クライアントからは同一オリジンで読めるようにする。
 */
export async function GET() {
	const feed = await getBlogFeed();

	return Response.json(feed, {
		headers: {
			'cache-control': 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400'
		}
	});
}
