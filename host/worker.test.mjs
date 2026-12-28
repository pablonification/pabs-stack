// Run: node --test host/worker.test.mjs
// Makes its own signing key, so nothing here talks to Cloudflare.
import test from 'node:test';
import assert from 'node:assert/strict';
import worker from './worker.js';

const TEAM = 'https://team.example';
const AUD = 'aud-of-this-host';
const b64 = (buf) => Buffer.from(buf).toString('base64url');

const pair = await crypto.subtle.generateKey(
  { name: 'RSASSA-PKCS1-v1_5', modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: 'SHA-256' },
  true,
  ['sign', 'verify']
);
const other = await crypto.subtle.generateKey(
  { name: 'RSASSA-PKCS1-v1_5', modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: 'SHA-256' },
  true,
  ['sign', 'verify']
);
const jwk = { ...(await crypto.subtle.exportKey('jwk', pair.publicKey)), kid: 'k1' };

// The only outside call the worker makes: Access's public keys.
globalThis.fetch = async (url) => {
  assert.equal(String(url), `${TEAM}/cdn-cgi/access/certs`);
  return Response.json({ keys: [jwk] });
};

async function token(claims = {}, { key = pair.privateKey, alg = 'RS256' } = {}) {
  const now = Math.floor(Date.now() / 1000);
  const head = b64(JSON.stringify({ alg, kid: 'k1' }));
  const body = b64(JSON.stringify({ iss: TEAM, aud: [AUD], exp: now + 600, nbf: now - 5, ...claims }));
  const sig = await crypto.subtle.sign('RSASSA-PKCS1-v1_5', key, new TextEncoder().encode(`${head}.${body}`));
  return `${head}.${body}.${b64(sig)}`;
}

function store(initial = {}) {
  const map = new Map(Object.entries(initial));
  return {
    map,
    get: async (k) => (map.has(k) ? map.get(k) : null),
    put: async (k, v) => void map.set(k, v),
    list: async ({ prefix }) => ({
      keys: [...map.keys()].filter((k) => k.startsWith(prefix)).map((name) => ({ name })),
      list_complete: true,
    }),
  };
}
const env = (pages = store({ 'page:trackr': '<h1>course</h1>' })) => ({ TEAM_DOMAIN: TEAM, POLICY_AUD: AUD, PAGES: pages });

async function call(path, { jwt, method = 'GET', body, headers = {}, e = env() } = {}) {
  const h = new Headers(headers);
  if (jwt) h.set('Cf-Access-Jwt-Assertion', jwt);
  return worker.fetch(new Request(`https://host.example${path}`, { method, body, headers: h, redirect: 'manual' }), e);
}

test('serves nothing without a sign-in', async () => {
  for (const path of ['/', '/trackr/', '/trackr/state']) {
    const res = await call(path);
    assert.equal(res.status, 403);
    assert.ok(!(await res.text()).includes('course'));
  }
});

test('serves nothing when it is not set up', async () => {
  const res = await call('/trackr/', { jwt: await token(), e: { PAGES: store() } });
  assert.equal(res.status, 503);
});

test('refuses a token that is wrong in any one way', async () => {
  const past = Math.floor(Date.now() / 1000) - 10;
  const good = await token();
  const cases = {
    'another host': await token({ aud: ['someone-else'] }),
    'another team': await token({ iss: 'https://evil.example' }),
    'run out': await token({ exp: past }),
    'no end time': await token({ exp: undefined }),
    'signed by someone else': await token({}, { key: other.privateKey }),
    'unsigned': await token({}, { alg: 'none' }),
    'changed after signing': good.split('.')[0] + '.' + b64(JSON.stringify({ iss: TEAM, aud: [AUD], exp: past + 99999 })) + '.' + good.split('.')[2],
    'not a token': 'hello',
  };
  for (const [why, jwt] of Object.entries(cases)) {
    assert.equal((await call('/trackr/', { jwt })).status, 403, why);
  }
});

test('serves the page to a signed-in person, and keeps it out of caches', async () => {
  const res = await call('/trackr/', { jwt: await token() });
  assert.equal(res.status, 200);
  assert.equal(await res.text(), '<h1>course</h1>');
  assert.match(res.headers.get('Cache-Control'), /no-store/);
  assert.match(res.headers.get('X-Robots-Tag'), /noindex/);
});

test('takes the token from the cookie too', async () => {
  const res = await call('/trackr/', { headers: { Cookie: `a=1; CF_Authorization=${await token()}` } });
  assert.equal(res.status, 200);
});

test('adds the slash, lists pages, and says not found', async () => {
  const jwt = await token();
  const moved = await call('/trackr', { jwt });
  assert.equal(moved.status, 302);
  assert.equal(moved.headers.get('Location'), 'https://host.example/trackr/');
  assert.match(await (await call('/', { jwt })).text(), /href="\/trackr\/"/);
  assert.equal((await call('/nope/', { jwt })).status, 404);
  assert.equal((await call('/nope/state', { jwt })).status, 404);
  assert.equal((await call('/Bad_Name/', { jwt })).status, 404);
  assert.equal((await call('/trackr/other', { jwt })).status, 404);
  assert.equal((await call('/trackr/', { jwt, method: 'PUT', body: 'x' })).status, 405);
});

test('joins answers from two devices: the newer one wins, each answer on its own', async () => {
  const jwt = await token();
  const e = env();
  const put = (body) => call('/trackr/state', { jwt, method: 'PUT', body: JSON.stringify(body), e });
  // The laptop answers two things.
  await put({ done: { map: 1 }, text: { 'map:guess': 'laptop' }, at: { 'd:map': 100, 't:map:guess': 100 } });
  // The phone, with an older copy of one answer and a newer other one.
  const res = await put({
    done: {},
    text: { 'map:guess': 'old phone text', 'move:guess': 'phone' },
    at: { 't:map:guess': 50, 't:move:guess': 200, 'd:map': 300 },
  });
  const joined = await res.json();
  assert.equal(joined.text['map:guess'], 'laptop');
  assert.equal(joined.text['move:guess'], 'phone');
  // "Not done" at time 300 beats "done" at time 100, and stays so.
  assert.equal(joined.done.map, undefined);
  assert.equal(joined.at['d:map'], 300);
  assert.deepEqual(await (await call('/trackr/state', { jwt, e })).json(), joined);
});

test('refuses a save from another site, a huge one, and one that is not JSON', async () => {
  const jwt = await token();
  const body = JSON.stringify({ done: {}, text: {}, at: {} });
  assert.equal((await call('/trackr/state', { jwt, method: 'PUT', body, headers: { Origin: 'https://evil.example' } })).status, 403);
  assert.equal((await call('/trackr/state', { jwt, method: 'PUT', body, headers: { Origin: 'https://host.example' } })).status, 200);
  assert.equal((await call('/trackr/state', { jwt, method: 'PUT', body: 'x'.repeat(1100 * 1024) })).status, 413);
  assert.equal((await call('/trackr/state', { jwt, method: 'PUT', body: '{nope' })).status, 400);
});

test('keeps only the shape a page saves', async () => {
  const jwt = await token();
  const res = await call('/trackr/state', {
    jwt,
    method: 'PUT',
    body: JSON.stringify({ done: { a: 'yes' }, text: { b: 5, c: 'ok' }, at: { 'd:a': 'soon', 't:c': 9 }, extra: { x: 1 } }),
  });
  assert.deepEqual(await res.json(), { done: { a: 1 }, text: { c: 'ok' }, marks: {}, at: { 't:c': 9 } });
});

test('keeps highlights and notes, and a removed one stays removed', async () => {
  const jwt = await token();
  const e = env();
  const put = async (body) => (await call('/trackr/state', { jwt, method: 'PUT', body: JSON.stringify(body), e })).json();
  await put({ marks: { a: { page: 'map', quote: 'the desk', note: 'old', made: 5, junk: 1 }, bad: 'x' }, at: { 'm:a': 100 } });
  const newer = await put({ marks: { a: { page: 'map', quote: 'the desk', note: 'new', made: 5 } }, at: { 'm:a': 200 } });
  assert.deepEqual(newer.marks, { a: { made: 5, page: 'map', quote: 'the desk', note: 'new' } });
  assert.deepEqual((await put({ marks: {}, at: { 'm:a': 300 } })).marks, {});
  // The other device still has it, from before. It stays gone.
  assert.deepEqual((await put({ marks: { a: { page: 'map', quote: 'the desk', note: 'new', made: 5 } }, at: { 'm:a': 200 } })).marks, {});
});

// A stand-in for the desk: says which line was opened.
const chatEnv = () => ({
  ...env(),
  HELPER_ID: 'helper-key',
  CHAT: { idFromName: (n) => n, get: () => ({ fetch: async (r) => new Response(new URL(r.url).search) }) },
});
const ws = { Upgrade: 'websocket' };

test('the helper key opens the helper line and nothing else', async () => {
  const e = chatEnv();
  const key = await token({ common_name: 'helper-key' });
  assert.equal(await (await call('/-/helper?name=desktop', { jwt: key, headers: ws, e })).text(), '?role=helper&name=desktop');
  for (const path of ['/', '/trackr/', '/trackr/state', '/trackr/chat']) {
    assert.equal((await call(path, { jwt: key, headers: ws, e })).status, 403, path);
  }
  const stranger = await token({ common_name: 'another-key' });
  assert.equal((await call('/-/helper', { jwt: stranger, headers: ws, e })).status, 403);
  // A person cannot pose as the helper, and nobody gets in signed out.
  assert.equal((await call('/-/helper', { jwt: await token(), headers: ws, e })).status, 404);
  assert.equal((await call('/-/helper', { headers: ws, e })).status, 403);
  // With no key set up, no key works.
  assert.equal((await call('/-/helper', { jwt: await token({ common_name: 'x' }), headers: ws })).status, 403);
});

test('the chat line opens only from our own page', async () => {
  const jwt = await token();
  const e = chatEnv();
  const from = (Origin) => call('/trackr/chat', { jwt, headers: { ...ws, ...(Origin ? { Origin } : {}) }, e });
  assert.equal(await (await from('https://host.example')).text(), '?role=page&name=trackr');
  assert.equal((await from('https://evil.example')).status, 403);
  assert.equal((await from()).status, 403);
  assert.equal((await call('/nope/chat', { jwt, headers: { ...ws, Origin: 'https://host.example' }, e })).status, 404);
  assert.equal((await call('/trackr/chat', { jwt, headers: { Origin: 'https://host.example' }, e })).status, 426);
  // The page only shows Chat when the host has it.
  assert.equal((await call('/trackr/state', { jwt, e })).headers.get('X-Chat'), 'yes');
  assert.equal((await call('/trackr/state', { jwt })).headers.get('X-Chat'), null);
});
