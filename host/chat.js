// The chat desk. It passes questions from a page to a helper program on
// the user's own computer, and passes the answers back.
//
// Nothing here can reach into that computer. The helper calls out to this
// desk and waits for questions. When no helper is connected, a question
// waits in the list until one is.
//
// One desk serves the whole host: this is a one-person tool. It is a
// Cloudflare Durable Object, a tiny server with its own small database.

const GONE_MS = 100 * 1000; // The helper says "ping" every 30 seconds.
const TRIES = 3;
const MAX = { question: 4000, quote: 3000, context: 17000, answer: 40000 };

const cut = (v, n) => (typeof v === 'string' ? v.slice(0, n) : '');
const isId = (v) => typeof v === 'string' && /^[a-z0-9]{8,40}$/.test(v);

export class ChatDesk {
  constructor(ctx) {
    this.ctx = ctx;
    this.sql = ctx.storage.sql;
    this.sql.exec(`CREATE TABLE IF NOT EXISTS turns (
      id TEXT PRIMARY KEY, course TEXT, page TEXT, title TEXT, quote TEXT, question TEXT,
      context TEXT, answer TEXT DEFAULT '', state TEXT, tries INTEGER DEFAULT 0, at INTEGER)`);
    // Answered here without waking the desk up.
    ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair('ping', 'pong'));
  }

  // The Worker has checked who is calling before this runs.
  async fetch(request) {
    const url = new URL(request.url);
    const role = url.searchParams.get('role');
    const name = url.searchParams.get('name') || '';
    const { 0: theirs, 1: ours } = new WebSocketPair();
    this.ctx.acceptWebSocket(ours, [role]);
    ours.serializeAttachment({ role, name, course: role === 'page' ? name : '', since: Date.now(), busy: null });
    this.sweep();
    if (role === 'helper') {
      // Started twice on one computer: the new one takes over.
      for (const h of this.helpers()) {
        if (h === ours || h.deserializeAttachment().name !== name) continue;
        this.left(h);
        this.send(h, { t: 'replaced' });
        h.close(4000, 'replaced');
      }
      this.tellHelperState();
      this.next();
    } else {
      this.send(ours, { t: 'all', helper: this.helpers().length > 0, turns: this.list(name) });
    }
    await this.watch();
    return new Response(null, { status: 101, webSocket: theirs });
  }

  async webSocketMessage(ws, raw) {
    const me = ws.deserializeAttachment();
    let m;
    try {
      m = JSON.parse(raw);
    } catch (e) {
      return;
    }
    if (!m || typeof m !== 'object') return;
    if (me.role === 'helper') this.fromHelper(ws, me, m);
    else this.fromPage(me, m);
    await this.watch();
  }

  webSocketClose(ws) {
    this.left(ws);
  }

  webSocketError(ws) {
    this.left(ws);
  }

  fromPage(me, m) {
    if (m.t === 'ask') {
      const question = cut(m.question, MAX.question).trim();
      if (!isId(m.id) || !question || this.turn(m.id)) return;
      this.sql.exec(
        "INSERT INTO turns (id, course, page, title, quote, question, context, state, at) VALUES (?,?,?,?,?,?,?,'waiting',?)",
        m.id, me.course, cut(m.page, 80), cut(m.title, 200), cut(m.quote, MAX.quote), question, cut(m.context, MAX.context), Date.now()
      );
      this.show(m.id);
      this.sweep();
      this.next();
    } else if (m.t === 'stop') {
      const t = this.turn(m.id);
      if (!t || t.course !== me.course || (t.state !== 'waiting' && t.state !== 'working')) return;
      this.set(t.id, 'stopped');
      for (const h of this.helpers()) {
        const it = h.deserializeAttachment();
        if (it.busy !== t.id) continue;
        this.send(h, { t: 'stop', id: t.id });
        h.serializeAttachment({ ...it, busy: null });
      }
      this.next();
    } else if (m.t === 'again') {
      const t = this.turn(m.id);
      if (!t || t.course !== me.course || (t.state !== 'failed' && t.state !== 'stopped')) return;
      this.sql.exec("UPDATE turns SET tries = 0, answer = '' WHERE id = ?", t.id);
      this.set(t.id, 'waiting');
      this.next();
    } else if (m.t === 'clear') {
      const page = cut(m.page, 80);
      this.sql.exec("DELETE FROM turns WHERE course = ? AND page = ? AND state <> 'working'", me.course, page);
      this.tellPages(me.course, { t: 'cleared', page });
      for (const t of this.list(me.course)) if (t.page === page) this.show(t.id);
    }
  }

  fromHelper(ws, me, m) {
    // Only the question this helper holds now. A late answer to a stopped
    // question is dropped.
    if (!isId(m.id) || me.busy !== m.id) return;
    const t = this.turn(m.id);
    if (m.t === 'partial') {
      if (t) this.tellPages(t.course, { t: 'partial', id: m.id, text: cut(m.text, MAX.answer), look: !!m.look });
    } else if (m.t === 'done' || m.t === 'fail') {
      ws.serializeAttachment({ ...me, busy: null });
      if (t) {
        this.sql.exec('UPDATE turns SET answer = ? WHERE id = ?', cut(m.text, MAX.answer), m.id);
        this.set(m.id, m.t === 'done' ? 'done' : 'failed');
      }
      this.next();
    }
  }

  // Hand the oldest waiting question to a free helper.
  next() {
    for (const h of this.helpers()) {
      const it = h.deserializeAttachment();
      if (it.busy) continue;
      const t = this.sql.exec("SELECT * FROM turns WHERE state = 'waiting' ORDER BY at LIMIT 1").toArray()[0];
      if (!t) return;
      const before = this.sql
        .exec("SELECT quote, question, answer FROM turns WHERE course = ? AND page = ? AND state = 'done' AND at < ? ORDER BY at DESC LIMIT 6", t.course, t.page, t.at)
        .toArray()
        .reverse();
      h.serializeAttachment({ ...it, busy: t.id });
      this.sql.exec('UPDATE turns SET tries = tries + 1 WHERE id = ?', t.id);
      this.set(t.id, 'working');
      this.send(h, {
        t: 'job', id: t.id, course: t.course, title: t.title, quote: t.quote, question: t.question, context: t.context, before,
      });
    }
  }

  // A helper went away. Its question goes back in line, a few times.
  left(ws) {
    const me = ws.deserializeAttachment();
    if (!me || me.gone) return;
    ws.serializeAttachment({ ...me, gone: true, busy: null });
    if (me.role !== 'helper') return;
    const t = me.busy && this.turn(me.busy);
    if (t && t.state === 'working') {
      if (t.tries >= TRIES) {
        this.sql.exec('UPDATE turns SET answer = ? WHERE id = ?', 'Your computer lost its connection each time. Try again.', t.id);
        this.set(t.id, 'failed');
      } else this.set(t.id, 'waiting');
    }
    this.tellHelperState();
    this.next();
  }

  // A computer that falls asleep does not say goodbye. Find those.
  sweep() {
    for (const h of this.helpers()) {
      const seen = this.ctx.getWebSocketAutoResponseTimestamp(h);
      const last = Math.max(h.deserializeAttachment().since, seen ? seen.getTime() : 0);
      if (Date.now() - last < GONE_MS) continue;
      this.left(h);
      try {
        h.close(1000, 'no answer');
      } catch (e) {}
    }
    // A question marked "working" that no helper holds: back in line.
    const held = new Set(this.helpers().map((h) => h.deserializeAttachment().busy));
    for (const t of this.sql.exec("SELECT id FROM turns WHERE state = 'working'").toArray()) {
      if (!held.has(t.id)) this.set(t.id, 'waiting');
    }
  }

  // Check again in a minute, but only while somebody is looking.
  async watch() {
    if (this.pages().length && (await this.ctx.storage.getAlarm()) === null) {
      await this.ctx.storage.setAlarm(Date.now() + 60 * 1000);
    }
  }

  async alarm() {
    this.sweep();
    this.next();
    await this.watch();
  }

  sockets(role) {
    return this.ctx.getWebSockets(role).filter((s) => !(s.deserializeAttachment() || {}).gone);
  }

  helpers() {
    return this.sockets('helper');
  }

  pages(course) {
    return this.sockets('page').filter((s) => course === undefined || s.deserializeAttachment().course === course);
  }

  turn(id) {
    return isId(id) ? this.sql.exec('SELECT * FROM turns WHERE id = ?', id).toArray()[0] : undefined;
  }

  list(course) {
    return this.sql.exec('SELECT id, page, quote, question, answer, state, at FROM turns WHERE course = ? ORDER BY at DESC LIMIT 400', course).toArray().reverse();
  }

  // The page text is only needed until the question is answered.
  set(id, state) {
    this.sql.exec('UPDATE turns SET state = ? WHERE id = ?', state, id);
    if (state === 'done') this.sql.exec("UPDATE turns SET context = '' WHERE id = ?", id);
    this.show(id);
  }

  show(id) {
    const t = this.turn(id);
    if (!t) return;
    const { page, quote, question, answer, state, at } = t;
    this.tellPages(t.course, { t: 'turn', turn: { id, page, quote, question, answer, state, at } });
  }

  tellHelperState() {
    this.tellPages(undefined, { t: 'helper', on: this.helpers().length > 0 });
  }

  tellPages(course, what) {
    for (const p of this.pages(course)) this.send(p, what);
  }

  send(ws, what) {
    try {
      ws.send(JSON.stringify(what));
    } catch (e) {}
  }
}
