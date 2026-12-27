import { fetchUnifiedLivePayload } from '../_lib/engine.js';

export async function onRequestPost({ request, env, waitUntil }) {
  try {
    const payload = await fetchUnifiedLivePayload(env);
    const res = new Response(JSON.stringify(payload), {
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'public, max-age=55',
      },
    });
    const cacheKey = new Request(new URL('/api/__unified_live_v3', request.url).toString());
    waitUntil(caches.default.put(cacheKey, res.clone()));
    return res;
  } catch (err) {
    return new Response(JSON.stringify({ error: err?.message || 'Sunucu hatası' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
    });
  }
}
