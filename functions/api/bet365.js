import { fetchBet365Batch } from '../_lib/engine.js';

export async function onRequestGet({ request, env, waitUntil }) {
  try {
    const url = new URL(request.url);
    const q = url.searchParams.get('q') || '';
    if (!q) {
      return new Response(JSON.stringify({}), {
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
      });
    }

    const cache = caches.default;
    const cacheKey = new Request(url.toString());
    const cached = await cache.match(cacheKey);
    if (cached) return cached;

    const items = q
      .split(',')
      .slice(0, 3)
      .map((seg) => {
        const [fs_id, home_pid, away_pid, code] = seg.split(':');
        return { fs_id, home_pid: home_pid || null, away_pid: away_pid || null, code: code || fs_id };
      })
      .filter((x) => x.fs_id);

    const results = await fetchBet365Batch(items, env);
    const res = new Response(JSON.stringify(results), {
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'public, max-age=120',
      },
    });
    waitUntil(cache.put(cacheKey, res.clone()));
    return res;
  } catch (err) {
    return new Response(JSON.stringify({ error: err?.message || 'Bet365 hatası' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
    });
  }
}
