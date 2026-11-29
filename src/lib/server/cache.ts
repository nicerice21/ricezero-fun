/**
 * 外部データ取得用のキャッシュ。
 *
 * 1. アイソレート内のメモリキャッシュ（同一リクエスト〜短時間の重複を防ぐ）
 * 2. Cloudflare の Cache API（データセンターをまたいだ共有キャッシュ）
 *
 * Node（テスト・ビルド）では Cache API が無いため、メモリキャッシュのみで動く。
 */

interface MemoryEntry {
	expiresAt: number;
	value: unknown;
}

const memory = new Map<string, MemoryEntry>();
const inFlight = new Map<string, Promise<unknown>>();

const CACHE_ORIGIN = 'https://ricezero.fun';

function readMemory<T>(key: string, now: number): T | undefined {
	const entry = memory.get(key);
	if (!entry) return undefined;
	if (entry.expiresAt <= now) {
		memory.delete(key);
		return undefined;
	}
	return entry.value as T;
}

function writeMemory(key: string, value: unknown, ttlSeconds: number, now: number): void {
	memory.set(key, { value, expiresAt: now + ttlSeconds * 1000 });
}

async function openCache(): Promise<Cache | null> {
	if (typeof caches === 'undefined') return null;
	try {
		return await caches.open('ricezero-external');
	} catch {
		return null;
	}
}

/**
 * `load` の結果を TTL 付きでキャッシュする。
 * `load` が失敗した場合はキャッシュせず、そのまま例外を投げる（呼び出し側でフォールバック）。
 */
export async function cached<T>(
	key: string,
	ttlSeconds: number,
	load: () => Promise<T>
): Promise<T> {
	const now = Date.now();

	const memoryHit = readMemory<T>(key, now);
	if (memoryHit !== undefined) return memoryHit;

	const pending = inFlight.get(key);
	if (pending) return pending as Promise<T>;

	const promise = (async () => {
		const cache = await openCache();
		const cacheKey = new Request(`${CACHE_ORIGIN}/__cache/${key}`);

		if (cache) {
			try {
				const hit = await cache.match(cacheKey);
				if (hit) {
					const value = (await hit.json()) as T;
					writeMemory(key, value, ttlSeconds, Date.now());
					return value;
				}
			} catch {
				// 壊れたキャッシュは無視して再取得する
			}
		}

		const value = await load();
		writeMemory(key, value, ttlSeconds, Date.now());

		if (cache) {
			try {
				await cache.put(
					cacheKey,
					new Response(JSON.stringify(value), {
						headers: {
							'content-type': 'application/json; charset=utf-8',
							'cache-control': `public, max-age=${ttlSeconds}`
						}
					})
				);
			} catch {
				// Cache API に保存できなくてもメモリキャッシュで動作を継続する
			}
		}

		return value;
	})();

	inFlight.set(key, promise);

	try {
		return await promise;
	} finally {
		inFlight.delete(key);
	}
}

/** テスト用にキャッシュを空にする */
export function clearCache(): void {
	memory.clear();
	inFlight.clear();
}
