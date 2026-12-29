// Zpěvník – prostředník pro hledání písní (Cloudflare Worker)
// Stáhne veřejnou webovou stránku a předá ji aplikaci Zpěvník.
// Odpovídá jen aplikaci Zpěvník, pouští jen textové stránky do 4 MB.
const MAX = 4e6;
const badHost = h => !h.includes('.') || /^[\d.]+$/.test(h) || h.includes(':') || /\.(local|internal|localhost|lan|home|arpa)$/.test(h) || /\.workers\.dev$/.test(h);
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
    if (!/^https?:$/.test(u.protocol) || u.port || u.username || badHost(u.hostname)) return new Response('Nepovolený web', {status: 403, headers: cors});
    let r;
    try { r = await fetch(u.toString(), {
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; Zpevnik/1.0)',
        'Accept': 'text/html,application/xhtml+xml',
        'Accept-Language': 'cs,sk;q=0.9,en;q=0.8',
      },
      redirect: 'follow',
      cf: {cacheTtl: 3600, cacheEverything: true},
    }); } catch (e) { return new Response('Web neodpovídá', {status: 502, headers: cors}); }
    const type = r.headers.get('Content-Type') || 'text/html';
    if (!/^(text\/(html|plain)|application\/(xhtml|json))/i.test(type)) return new Response('Není to textová stránka', {status: 415, headers: cors});
    const body = await r.arrayBuffer();
    if (body.byteLength > MAX) return new Response('Stránka je moc velká', {status: 413, headers: cors});
    return new Response(body, {
      status: r.status,
      headers: {...cors, 'Content-Type': type, 'X-Content-Type-Options': 'nosniff', 'Cache-Control': 'max-age=600'},
    });
  },
};
