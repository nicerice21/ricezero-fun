import { filterWorks } from '#lib/server/works.parse.js';
import { getWorks } from '#lib/server/works.js';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ url }) => {
	const { works, source } = await getWorks();
	const category = url.searchParams.get('category');

	const counts = {
		all: works.length,
		research: works.filter((work) => work.category === 'research').length,
		web: works.filter((work) => work.category === 'web').length,
		hardware: works.filter((work) => work.category === 'hardware').length
	};

	return {
		works: filterWorks(works, category),
		category,
		counts,
		source
	};
};
