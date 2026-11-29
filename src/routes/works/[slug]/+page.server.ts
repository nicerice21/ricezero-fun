import { error } from '@sveltejs/kit';
import { getWork } from '#lib/server/works.js';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
	const work = await getWork(params.slug);
	if (!work) {
		error(404, '作品が見つかりませんでした');
	}

	return { work };
};
