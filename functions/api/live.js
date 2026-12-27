import { fetchUnifiedLivePayload } from '../_lib/engine.js';

export async function onRequestGet({ request, env, waitUntil }) {
  try {
    const url = new URL(request.url);
    const force = url.searchParams.get('refresh') === '1';
    const cache = caches.default;
    const cacheKey = new Request(new URL('/api/__unified_live_v3', request.url).toString());

    if (!force) {
      const cached = await cache.match(cacheKey);
      if (cached) return cached;
    }

    const payload = await fetchUnifiedLivePayload(env);
    const res = new Response(JSON.stringify(payload), {
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'public, max-age=55',
      },
    });
    waitUntil(cache.put(cacheKey, res.clone()));
    return res;
  } catch (err) {
    return new Response(JSON.stringify({ error: err?.message || 'Sunucu hatası' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
    });
  }
}
