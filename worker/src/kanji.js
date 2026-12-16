// 幹事ツールの「出欠の共有URL」（Cloudflare Workers + KV）
// - 幹事リンク（id + 幹事のかぎ）と参加者リンク（id だけ）は、それぞれ別の128ビットの乱数
// - サーバーには幹事のかぎ・回答変更のかぎを「ハッシュ」でしか保存しない
// - 参加者リンクで返すのは、イベントの日程・場所・質問と、その人自身の回答だけ（ほかの人の名前や回答は返さない）
// - 予算・メモ・参加者名簿は幹事の端末の中だけ。ここには送られない
// - 保存は KV（binding: KANJI）。最後に書いてから180日で自動で消える
const DEF_ORIGIN = "https://shorn0618.github.io";
const TTL = 60 * 60 * 24 * 180;
const MAX_BODY = 20000;
const MAX_RESP = 200;      // 1イベントの回答の数
const MAX_Q = 10;          // 幹事が足せる質問の数
const MAX_OPT = 10;        // 選択肢の数
const CREATE_PER_DAY = 20; // 1端末（IP）1日に作れる共有URLの数
const TYPES = ["trip", "party", "camp", "bbq", "event", "farewell", "other"];
const STATUS = ["yes", "no", "maybe"];

const clip = (s, n) => String(s == null ? "" : s).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "").trim().slice(0, n);
const isDate = (s) => /^\d{4}-\d{2}-\d{2}$/.test(s || "");
const isId = (s) => /^[A-Za-z0-9_-]{22}$/.test(s || "");

function token() {
  const a = new Uint8Array(16); // 128ビット
  crypto.getRandomValues(a);
  return btoa(String.fromCharCode(...a)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
async function sha256(text) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
// 同じ長さの文字列を、かかる時間が変わらないように比べる
function same(a, b) {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}

// 幹事が送ってきたイベント情報を、決まった形・長さにそろえる
function cleanEvent(ev) {
  ev = ev && typeof ev === "object" ? ev : {};
  const out = {
    title: clip(ev.title, 40),
    type: TYPES.includes(ev.type) ? ev.type : "other",
    start: isDate(ev.start) ? ev.start : "",
    end: isDate(ev.end) ? ev.end : "",
    place: clip(ev.place, 60),
    deadline: isDate(ev.deadline) ? ev.deadline : "",
    msg: clip(ev.msg, 300),
    questions: [],
  };
  const seen = new Set();
  for (const q of Array.isArray(ev.questions) ? ev.questions.slice(0, MAX_Q) : []) {
    if (!q || typeof q !== "object") continue;
    const id = /^[a-z0-9]{1,16}$/.test(q.id || "") ? q.id : "";
    const label = clip(q.label, 60);
    if (!id || !label || seen.has(id)) continue;
    seen.add(id);
    const type = q.type === "choice" ? "choice" : "text";
    const opts = type === "choice"
      ? [...new Set((Array.isArray(q.options) ? q.options : []).map((o) => clip(o, 30)).filter(Boolean))].slice(0, MAX_OPT)
      : [];
    if (type === "choice" && opts.length < 2) continue;
    out.questions.push({ id, label, type, options: opts, required: !!q.required });
  }
  if (!out.title) return null;
  return out;
}

// 締め切り（日本時間でその日の終わりまで）を過ぎたか
function pastDeadline(d) {
  if (!d) return false;
  const now = new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10);
  return now > d;
}

async function listResponses(kv, id) {
  const out = [];
  let cursor;
  do {
    const r = await kv.list({ prefix: `r:${id}:`, cursor });
    for (const k of r.keys) out.push(k.name);
    cursor = r.list_complete ? null : r.cursor;
  } while (cursor && out.length < MAX_RESP + 50);
  return out;
}

export async function kanji(request, env, path) {
  const allow = env.ORIGIN || DEF_ORIGIN;
  const origin = request.headers.get("Origin") || "";
  const headers = {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": origin === allow ? allow : "null",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    "Cache-Control": "no-store",
    "Vary": "Origin",
  };
  const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers });
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers });
  if (origin !== allow) return json({ error: "このページからは使えません。" }, 403);
  if (request.method !== "POST") return json({ error: "POSTで送ってください。" }, 405);
  const kv = env.KANJI;
  if (!kv) return json({ error: "準備中です。" }, 503);

  let body;
  try {
    const text = await request.text();
    if (text.length > MAX_BODY) return json({ error: "送る内容が長すぎます。" }, 413);
    body = JSON.parse(text);
  } catch { return json({ error: "送られた内容が読めませんでした。" }, 400); }
  if (!body || typeof body !== "object") return json({ error: "送られた内容が読めませんでした。" }, 400);

  const op = path.slice("/kanji/".length);

  // --- 幹事: 共有URLを作る ---
  if (op === "create") {
    const ev = cleanEvent(body.ev);
    if (!ev) return json({ error: "イベントの名前がありません。" }, 400);
    const ip = request.headers.get("CF-Connecting-IP") || "unknown";
    const day = new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10);
    const ck = `c:${day}:${await sha256(ip + ":kanji:" + (env.SALT || "benri"))}`;
    const made = parseInt(await kv.get(ck)) || 0;
    if (made >= CREATE_PER_DAY) return json({ error: `共有URLは1日${CREATE_PER_DAY}個までです。明日また作れます。` }, 429);
    const id = token(), admin = token(), now = new Date().toISOString();
    await kv.put(`e:${id}`, JSON.stringify({ v: 1, ah: await sha256(admin), ev, closed: false, createdAt: now, updatedAt: now }), { expirationTtl: TTL });
    await kv.put(ck, String(made + 1), { expirationTtl: 60 * 60 * 26 });
    return json({ id, admin });
  }

  if (!isId(body.id)) return json({ error: "URLがまちがっているようです。" }, 400);
  const raw = await kv.get(`e:${body.id}`);
  if (!raw) return json({ error: "このURLのイベントは見つかりませんでした（幹事が共有をやめたか、期限が切れました）。" }, 404);
  const rec = JSON.parse(raw);

  // --- 参加者: イベントの情報と、自分の回答だけ ---
  if (op === "get" || op === "answer") {
    const pub = { ...rec.ev, closed: !!rec.closed, past: pastDeadline(rec.ev.deadline) };
    let mine = null, mineKey = "";
    if (isId(body.rid) && isId(body.tok)) {
      mineKey = `r:${body.id}:${body.rid}`;
      const r = await kv.get(mineKey);
      if (r) {
        const o = JSON.parse(r);
        if (same(o.th, await sha256(body.tok))) mine = o;
      }
    }
    const view = (o) => o && { name: o.name, status: o.status, answers: o.answers, updatedAt: o.updatedAt };
    if (op === "get") return json({ ev: pub, mine: view(mine) });

    if (rec.closed) return json({ error: "幹事が受けつけを終わりにしました。変更は幹事に直接伝えてください。" }, 409);
    if (pub.past) return json({ error: "回答の締め切りを過ぎました。変更は幹事に直接伝えてください。" }, 409);
    const name = clip(body.name, 30);
    if (!name) return json({ error: "名前を入れてください。" }, 400);
    if (!STATUS.includes(body.status)) return json({ error: "出欠を選んでください。" }, 400);
    const answers = {};
    const src = body.answers && typeof body.answers === "object" ? body.answers : {};
    for (const q of rec.ev.questions) {
      let v = clip(src[q.id], 200);
      if (q.type === "choice" && v && !q.options.includes(v)) v = "";
      if (!v && q.required && body.status !== "no") return json({ error: `「${q.label}」に答えてください。` }, 400);
      if (v) answers[q.id] = v;
    }
    const now = new Date().toISOString();
    if (mine) {
      // 回答の変更（かぎが合ったときだけ）
      Object.assign(mine, { name, status: body.status, answers, updatedAt: now });
      await kv.put(mineKey, JSON.stringify(mine), { expirationTtl: TTL });
      return json({ rid: body.rid, tok: body.tok, mine: view(mine) });
    }
    const keys = await listResponses(kv, body.id);
    if (keys.length >= MAX_RESP) return json({ error: `回答は${MAX_RESP}人までです。幹事に直接伝えてください。` }, 409);
    const rid = token(), tok = token();
    const o = { name, status: body.status, answers, th: await sha256(tok), createdAt: now, updatedAt: now };
    await kv.put(`r:${body.id}:${rid}`, JSON.stringify(o), { expirationTtl: TTL });
    return json({ rid, tok, mine: view(o) });
  }

  // --- ここから下は幹事のかぎが必要 ---
  if (!isId(body.admin) || !same(rec.ah, await sha256(body.admin))) return json({ error: "幹事用のURLではありません。" }, 403);

  if (op === "admin") {
    const keys = await listResponses(kv, body.id);
    const responses = [];
    for (const k of keys.slice(0, MAX_RESP)) {
      const r = await kv.get(k);
      if (!r) continue;
      const o = JSON.parse(r);
      responses.push({ rid: k.split(":")[2], name: o.name, status: o.status, answers: o.answers || {}, createdAt: o.createdAt, updatedAt: o.updatedAt });
    }
    responses.sort((a, b) => (a.createdAt || "").localeCompare(b.createdAt || ""));
    return json({ ev: rec.ev, closed: !!rec.closed, responses });
  }
  if (op === "save") {
    const ev = cleanEvent(body.ev);
    if (!ev) return json({ error: "イベントの名前がありません。" }, 400);
    rec.ev = ev;
    rec.closed = !!body.closed;
    rec.updatedAt = new Date().toISOString();
    await kv.put(`e:${body.id}`, JSON.stringify(rec), { expirationTtl: TTL });
    return json({ ok: true });
  }
  if (op === "delete") {
    for (const k of await listResponses(kv, body.id)) await kv.delete(k);
    await kv.delete(`e:${body.id}`);
    return json({ ok: true });
  }
  return json({ error: "そのような操作はありません。" }, 404);
}
