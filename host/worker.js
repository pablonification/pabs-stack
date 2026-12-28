// The page host. One Cloudflare Worker that serves the HTML pages the
// skills build (a course from own-this, for example), and keeps the
// answers typed into them, so every device shows the same ones.
//
//   GET  /                the list of pages
//   GET  /<name>/         the page
//   GET  /<name>/state    the saved answers, as JSON
//   PUT  /<name>/state    join new answers into the saved ones
//   WS   /<name>/chat     the page's line to the chat desk (see chat.js)
//   WS   /-/helper        the chat helper's line, from the user's computer
//
// Pages are private. Cloudflare Access sits in front and asks for a
// sign-in. This Worker does not trust that alone: it checks the signed
// token Access adds to every request, and serves nothing without a valid
// one. So a preview address, or Access switched off by mistake, shows
// "Sign-in needed" and not a page.
//
// Pages are put into storage from the user's machine (see
// skills/own-this/scripts/pages).
// There is no upload address here, so nothing on the internet can write
// a page.
//
// The chat helper signs in with its own key, an Access "service token".
// That key opens the helper's line and nothing else.

export { ChatDesk } from './chat.js';

const NAME = /^[a-z0-9][a-z0-9-]{0,62}$/;
const MAX_STATE = 1024 * 1024;
const HOUR = 60 * 60 * 1000;

let keys = null;
let keysAt = 0;

export default {
  async fetch(request, env) {
    try {
      return await handle(request, env);
    } catch (e) {
      return plain('Something went wrong.', 500);
    }
  },
};

async function handle(request, env) {
  // Not set up: say so, and show nothing.
  if (!env.TEAM_DOMAIN || !env.POLICY_AUD || !env.PAGES) {
    return plain('This host is not set up yet.', 503);
  }
  const who = await signedIn(request, env);
  if (!who) return plain('Sign-in needed.', 403);

  const url = new URL(request.url);
  const parts = url.pathname.split('/').filter(Boolean);
  const method = request.method;

  // A key, not a person. It may only open the helper's line.
  if (who.common_name) {
    const helper = env.CHAT && env.HELPER_ID && who.common_name === env.HELPER_ID && url.pathname === '/-/helper';
    return helper ? line(request, env, 'helper', url.searchParams.get('name') || '') : plain('Not allowed.', 403);
  }

  if (parts.length === 0) {
    return method === 'GET' ? index(env) : plain('Not allowed.', 405);
  }
  const name = parts[0];
  if (!NAME.test(name)) return plain('Not found.', 404);

  if (parts.length === 1) {
    if (method !== 'GET') return plain('Not allowed.', 405);
    // The page asks for "state" next to itself, so its address must end
    // with a slash.
    if (!url.pathname.endsWith('/')) return Response.redirect(`${url.origin}/${name}/`, 302);
    const page = await env.PAGES.get(`page:${name}`);
    if (page === null) return plain('Not found.', 404);
    return new Response(page, { headers: { ...PRIVATE, 'Content-Type': 'text/html; charset=utf-8' } });
  }

  if (parts.length === 2 && parts[1] === 'state') {
    if ((await env.PAGES.get(`page:${name}`)) === null) return plain('Not found.', 404);
    const saved = clean(JSON.parse((await env.PAGES.get(`state:${name}`)) || '{}'));
    if (method === 'GET') return json(saved, env.CHAT && env.HELPER_ID ? { 'X-Chat': 'yes' } : {});
    if (method !== 'PUT') return plain('Not allowed.', 405);
    // Only the page itself may save. Another site cannot make the
    // browser write answers here.
    const origin = request.headers.get('Origin');
    if (origin && origin !== url.origin) return plain('Not allowed.', 403);
    const body = await request.text();
    if (body.length > MAX_STATE) return plain('Too big.', 413);
    let sent;
    try {
      sent = clean(JSON.parse(body));
    } catch (e) {
      return plain('Not JSON.', 400);
    }
    const joined = merge(sent, saved);
    await env.PAGES.put(`state:${name}`, JSON.stringify(joined));
    return json(joined);
  }

  if (parts.length === 2 && parts[1] === 'chat' && env.CHAT && env.HELPER_ID) {
    if ((await env.PAGES.get(`page:${name}`)) === null) return plain('Not found.', 404);
    // A browser always says which site opens the line. Only ours may.
    if (request.headers.get('Origin') !== url.origin) return plain('Not allowed.', 403);
    return line(request, env, 'page', name);
  }

  return plain('Not found.', 404);
}

// "name" is the course for a page, and the computer for a helper.
function line(request, env, role, name) {
  if (request.headers.get('Upgrade') !== 'websocket') return plain('Not allowed.', 426);
  const to = new URL('https://desk/');
  to.searchParams.set('role', role);
  to.searchParams.set('name', name.slice(0, 80));
  return env.CHAT.get(env.CHAT.idFromName('desk')).fetch(new Request(to, { headers: { Upgrade: 'websocket' } }));
}

// ── Sign-in ──────────────────────────────────────────────────────────────

// What the token says about the caller, when Cloudflare Access signed it
// for this host and it has not run out. Otherwise false.
async function signedIn(request, env) {
  const token =
    request.headers.get('Cf-Access-Jwt-Assertion') || cookie(request.headers.get('Cookie'), 'CF_Authorization');
  if (!token) return false;
  const parts = token.split('.');
  if (parts.length !== 3) return false;
  let head, claims;
  try {
    head = JSON.parse(text(parts[0]));
    claims = JSON.parse(text(parts[1]));
  } catch (e) {
    return false;
  }
  if (head.alg !== 'RS256' || !head.kid) return false;

  const now = Date.now() / 1000;
  const aud = Array.isArray(claims.aud) ? claims.aud : [claims.aud];
  if (claims.iss !== env.TEAM_DOMAIN) return false;
  if (!aud.includes(env.POLICY_AUD)) return false;
  if (typeof claims.exp !== 'number' || claims.exp <= now) return false;
  if (typeof claims.nbf === 'number' && claims.nbf > now + 60) return false;

  const key = await signingKey(env, head.kid);
  if (!key) return false;
  const real = await crypto.subtle.verify(
    'RSASSA-PKCS1-v1_5',
    key,
    bytes(parts[2]),
    new TextEncoder().encode(`${parts[0]}.${parts[1]}`)
  );
  return real && claims;
}

// Access changes its signing keys every few weeks, so they are fetched,
// kept for an hour, and fetched again when a token names a key not seen.
async function signingKey(env, kid) {
  for (const fresh of [false, true]) {
    if (fresh || !keys || Date.now() - keysAt > HOUR) {
      const res = await fetch(`${env.TEAM_DOMAIN}/cdn-cgi/access/certs`);
      if (!res.ok) return null;
      keys = (await res.json()).keys || [];
      keysAt = Date.now();
    }
    const jwk = keys.find((k) => k.kid === kid);
    if (jwk) {
      return crypto.subtle.importKey('jwk', jwk, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
    }
  }
  return null;
}

function cookie(header, name) {
  for (const part of (header || '').split(';')) {
    const [k, ...v] = part.trim().split('=');
    if (k === name) return v.join('=');
  }
  return null;
}

function bytes(b64url) {
  const b64 = b64url.replace(/-/g, '+').replace(/_/g, '/');
  const raw = atob(b64 + '='.repeat((4 - (b64.length % 4)) % 4));
  return Uint8Array.from(raw, (c) => c.charCodeAt(0));
}

function text(b64url) {
  return new TextDecoder().decode(bytes(b64url));
}

// ── Answers ──────────────────────────────────────────────────────────────

// Keep only the shape a page saves: what is done, what was typed, what
// was highlighted, and when each one last changed.
function clean(raw) {
  const out = { done: {}, text: {}, marks: {}, at: {} };
  if (!raw || typeof raw !== 'object') return out;
  for (const [k, v] of Object.entries(raw.done || {})) if (v) out.done[k] = 1;
  for (const [k, v] of Object.entries(raw.text || {})) {
    if (typeof v === 'string' && v !== '') out.text[k] = v;
  }
  for (const [k, v] of Object.entries(raw.marks || {})) {
    if (!v || typeof v !== 'object' || typeof v.page !== 'string') continue;
    const m = { made: Number(v.made) || 0 };
    for (const f of ['page', 'quote', 'before', 'after', 'note', 'asked', 'from']) {
      if (typeof v[f] === 'string') m[f] = v[f];
    }
    out.marks[k] = m;
  }
  for (const [k, v] of Object.entries(raw.at || {})) {
    if (typeof v === 'number' && Number.isFinite(v) && v > 0) out.at[k] = v;
  }
  return out;
}

// Join two copies: for every answer, the one changed last wins. A removed
// answer keeps its time, so it stays removed. The page has the same
// function. Change both together.
function merge(a, b) {
  const out = { done: {}, text: {}, marks: {}, at: {} };
  for (const [prefix, field] of [['d:', 'done'], ['t:', 'text'], ['m:', 'marks']]) {
    const names = new Set([...Object.keys(a[field]), ...Object.keys(b[field])]);
    for (const k of [...Object.keys(a.at), ...Object.keys(b.at)]) {
      if (k.startsWith(prefix)) names.add(k.slice(2));
    }
    for (const k of names) {
      const ta = a.at[prefix + k] || 0;
      const tb = b.at[prefix + k] || 0;
      const va = a[field][k];
      const vb = b[field][k];
      const v = tb > ta || (tb === ta && va === undefined) ? vb : va;
      if (v !== undefined && v !== '') out[field][k] = v;
      if (ta || tb) out.at[prefix + k] = Math.max(ta, tb);
    }
  }
  return out;
}

// ── Answers to the browser ───────────────────────────────────────────────

// Private pages: no shared cache keeps them, no search engine lists them.
const PRIVATE = {
  'Cache-Control': 'private, no-store',
  'X-Robots-Tag': 'noindex, nofollow',
  'Referrer-Policy': 'no-referrer',
  'X-Content-Type-Options': 'nosniff',
};

function plain(message, status) {
  return new Response(message, { status, headers: { ...PRIVATE, 'Content-Type': 'text/plain; charset=utf-8' } });
}

function json(value, more = {}) {
  return new Response(JSON.stringify(value), { headers: { ...PRIVATE, ...more, 'Content-Type': 'application/json' } });
}

async function index(env) {
  const names = [];
  let cursor;
  do {
    const page = await env.PAGES.list({ prefix: 'page:', cursor });
    for (const k of page.keys) names.push(k.name.slice(5));
    cursor = page.list_complete ? undefined : page.cursor;
  } while (cursor);
  names.sort();
  // A name only holds a-z, 0-9 and "-", so it is safe to print as is.
  const rows = names.filter((n) => NAME.test(n)).map((n) => `<li><a href="/${n}/">${n}</a></li>`).join('');
  const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Your pages</title>
<style>
  body { margin: 0; padding: 56px 24px; background: #f4f2ee; color: #17150f; font: 19px/1.6 Figtree, system-ui, sans-serif; }
  main { max-width: 560px; margin: 0 auto; }
  h1 { font-size: 40px; line-height: 1.1; margin: 0 0 28px; }
  ul { list-style: none; margin: 0; padding: 0; }
  a { display: block; margin: 0 0 10px; padding: 16px 20px; background: #fff; border-radius: 16px; color: inherit; text-decoration: none; font-weight: 600; }
  a:hover, a:focus-visible { outline: 2px solid #17150f; }
  @media (prefers-color-scheme: dark) { body { background: #201f1c; color: #f3f0ea; } a { background: #2b2a26; } a:hover, a:focus-visible { outline-color: #f3f0ea; } }
</style></head>
<body><main><h1>Your pages</h1>${rows ? `<ul>${rows}</ul>` : '<p>Nothing here yet.</p>'}</main></body></html>`;
  return new Response(html, { headers: { ...PRIVATE, 'Content-Type': 'text/html; charset=utf-8' } });
}
