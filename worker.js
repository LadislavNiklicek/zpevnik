// Zpěvník – prostředník pro hledání písní (Cloudflare Worker)
// Stáhne stránku z povoleného webu s písněmi a předá ji aplikaci Zpěvník.
// Nic neukládá a jiné weby nepustí.
const ALLOW_HOST = /^(www\.)?(supermusic\.(cz|sk)|ultimate-guitar\.com|tabs\.ultimate-guitar\.com)$/;
const ALLOW_ORIGIN = /^(https:\/\/ladislavniklicek\.github\.io|http:\/\/(localhost|127\.0\.0\.1)(:\d+)?)$/;

export default {
  async fetch(req) {
    const origin = req.headers.get('Origin') || '';
    const cors = {
      'Access-Control-Allow-Origin': ALLOW_ORIGIN.test(origin) ? origin : 'https://ladislavniklicek.github.io',
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
      'Vary': 'Origin',
    };
    if (req.method === 'OPTIONS') return new Response(null, {headers: cors});
    if (req.method !== 'GET') return new Response('Jen GET', {status: 405, headers: cors});
    if (!ALLOW_ORIGIN.test(origin)) return new Response('Nepovolený původ', {status: 403, headers: cors});
    let u;
    try { u = new URL(new URL(req.url).searchParams.get('u') || ''); } catch (e) { return new Response('Chybí adresa', {status: 400, headers: cors}); }
    if (u.protocol !== 'https:' || !ALLOW_HOST.test(u.hostname)) return new Response('Nepovolený web', {status: 403, headers: cors});
    const r = await fetch(u.toString(), {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Safari/605.1.15',
        'Accept': 'text/html,application/xhtml+xml',
        'Accept-Language': 'cs,sk;q=0.9,en;q=0.8',
      },
      redirect: 'follow',
      cf: {cacheTtl: 3600, cacheEverything: true},
    });
    return new Response(r.body, {
      status: r.status,
      headers: {...cors, 'Content-Type': r.headers.get('Content-Type') || 'text/html; charset=utf-8', 'Cache-Control': 'max-age=600'},
    });
  },
};
