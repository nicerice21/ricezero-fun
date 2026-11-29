import type { Handle } from '@sveltejs/kit/hooks';

/**
 * 全レスポンスに最低限のセキュリティヘッダーを付与する。
 * CSP は SvelteKit のインラインスクリプト・Google Fonts・MicroCMS 画像を考慮して
 * 別途設計する（docs/implementation.md の TODO 参照）。
 */
export const handle: Handle = async ({ event, resolve }) => {
	const response = await resolve(event);

	response.headers.set('x-content-type-options', 'nosniff');
	response.headers.set('x-frame-options', 'DENY');
	response.headers.set('referrer-policy', 'strict-origin-when-cross-origin');
	response.headers.set(
		'permissions-policy',
		'camera=(), geolocation=(), microphone=(), payment=(), usb=()'
	);

	return response;
};
