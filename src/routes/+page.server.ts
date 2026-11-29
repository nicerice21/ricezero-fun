import { getBlogFeed } from '#lib/server/blog.js';
import { getContributions } from '#lib/server/github.js';
import { getWorks } from '#lib/server/works.js';

export async function load() {
	const [works, blog, contributions] = await Promise.all([
		getWorks(),
		getBlogFeed(),
		getContributions()
	]);

	return {
		works: works.works.slice(0, 3),
		worksSource: works.source,
		posts: blog.posts.slice(0, 4),
		failedSources: blog.failedSources,
		contributions
	};
}
