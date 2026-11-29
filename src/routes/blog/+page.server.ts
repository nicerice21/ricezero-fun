import { blogSources } from '#lib/data/profile.js';
import { getBlogFeed } from '#lib/server/blog.js';

export async function load() {
	const feed = await getBlogFeed();
	return { ...feed, sources: blogSources };
}
