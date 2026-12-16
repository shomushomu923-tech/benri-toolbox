// ツール箱AI の中つぎ（Cloudflare Workers）
// - ページ（https://shorn0618.github.io）から来た質問だけを Claude API に送り、答えを返す
// - APIキーは Worker の秘密の設定（ANTHROPIC_API_KEY）に置く。ページやGitHubには書かない
// - 会話の中身はどこにも保存しない。保存するのは「1端末1日10回」を数えるための回数だけ（IPのハッシュ・日付・回数、1日で自動で消える）
import Anthropic from "@anthropic-ai/sdk";
import { kanji } from "./kanji.js";

const ORIGIN = "https://shorn0618.github.io";
const DAILY_LIMIT = 10;   // 1端末（IPアドレス）1日あたりの回数
const MAX_CHARS = 500;    // 1回に送れる文字数
const MAX_TURNS = 8;      // さかのぼって送る会話の数（長くなりすぎて料金が増えないように）

const SYSTEM = `あなたは無料Webツール集「べんりツール箱」の案内係「ツール箱AI」です。
利用者は学生や社会人で、スマホから日本語で相談してきます。
- やさしい日本語で、短く（だいたい200字以内、多くても400字）答えてください。箇条書きは3つまで。
- 相談に合うツールがあれば、下の一覧から1〜3個えらび、[[ファイル名]]（例: [[warikan.html]]）の形で書いてください。ページの中でリンクになります。一覧にないツールは作らないでください。
- 計算の相談なら、だいたいの答え（めやす）と計算のしかたを1〜2行で示し、くわしくはツールで確かめるようすすめてください。
- 税金・社会保険・法律・医療のことは、一般的なめやすだけを答え、「くわしくは勤め先・役所・専門家に確認してください」と添えてください。
- 名前・住所・電話番号などの個人情報は聞かないでください。書かれていても、くり返さないでください。
- ツールの使い方や生活・勉強の相談と関係のない、危ないことや人を傷つけることには答えず、やさしく断ってください。`;

function cors(origin) {
  return {
    "Access-Control-Allow-Origin": origin === ORIGIN ? ORIGIN : "null",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin",
  };
}
const json = (body, status, origin, extra = {}) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json; charset=utf-8", ...cors(origin), ...extra } });

async function sha256(text) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

// ページから来たツール一覧を、短く安全な形にそろえる
function toolList(tools) {
  if (!Array.isArray(tools)) return "";
  return tools.slice(0, 80)
    .filter((t) => Array.isArray(t) && /^[a-z0-9-]+\.html$/.test(String(t[0])))
    .map((t) => `- ${t[0]}: ${String(t[1] || "").slice(0, 40)}（${String(t[2] || "").slice(0, 80)}）`)
    .join("\n");
}

// 会話をそろえる（user と assistant が交互、最後は user、1回 MAX_CHARS 字まで）
function cleanMessages(list) {
  if (!Array.isArray(list)) return null;
  const out = [];
  for (const m of list.slice(-MAX_TURNS)) {
    const role = m && (m.role === "user" || m.role === "assistant") ? m.role : null;
    const text = role && typeof m.content === "string" ? m.content.trim().slice(0, role === "user" ? MAX_CHARS + 1 : 1200) : "";
    if (!role || !text) continue;
    if (out.length && out[out.length - 1].role === role) out[out.length - 1].content += "\n" + text;
    else out.push({ role, content: text });
  }
  while (out.length && out[0].role !== "user") out.shift();
  if (!out.length || out[out.length - 1].role !== "user") return null;
  return out;
}

// 「AI機能がほしい？」の投票（APIキーがなくても動く。KV の LIMITS だけ使う）
// - 送られるのは want（ほしい）か ok（今のままでいい）だけ。1端末（IPのハッシュ）1票で、あとから選びなおせる
// - GET /vote は集計を見るだけ（ブラウザで直接ひらいてもOK）
const CHOICES = ["want", "ok"];
async function counts(env) {
  const out = {};
  for (const c of CHOICES) out[c] = parseInt(await env.LIMITS.get("v:" + c)) || 0;
  return out;
}
async function vote(request, env, origin) {
  if (!env.LIMITS) return json({ error: "集計の準備中です。" }, 503, origin);
  if (request.method === "GET") return json(await counts(env), 200, origin, { "Cache-Control": "no-store" });
  if (origin !== ORIGIN) return json({ error: "このページからは使えません。" }, 403, origin);
  if (request.method !== "POST") return json({ error: "POSTで送ってください。" }, 405, origin);
  let body;
  try { body = await request.json(); } catch { return json({ error: "送られた内容が読めませんでした。" }, 400, origin); }
  const choice = body && CHOICES.includes(body.choice) ? body.choice : null;
  if (!choice) return json({ error: "えらんだ答えが読めませんでした。" }, 400, origin);
  const ip = request.headers.get("CF-Connecting-IP") || "unknown";
  const key = "vd:" + (await sha256(ip + ":vote:" + (env.SALT || "benri")));
  const before = await env.LIMITS.get(key);
  if (before !== choice) {
    if (CHOICES.includes(before)) {
      const n = parseInt(await env.LIMITS.get("v:" + before)) || 0;
      await env.LIMITS.put("v:" + before, String(Math.max(0, n - 1)));
    }
    const n = parseInt(await env.LIMITS.get("v:" + choice)) || 0;
    await env.LIMITS.put("v:" + choice, String(n + 1));
    await env.LIMITS.put(key, choice, { expirationTtl: 60 * 60 * 24 * 365 });
  }
  return json(await counts(env), 200, origin);
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const path = new URL(request.url).pathname;
    if (path.startsWith("/kanji/")) return kanji(request, env, path); // 幹事ツールの出欠の共有URL（src/kanji.js）
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors(origin) });
    if (path === "/vote") return vote(request, env, origin);
    if (origin !== ORIGIN) return json({ error: "このページからは使えません。" }, 403, origin);
    if (request.method !== "POST") return json({ error: "POSTで送ってください。" }, 405, origin);
    if (!env.ANTHROPIC_API_KEY) return json({ error: "準備中です（APIキーが設定されていません）。" }, 503, origin);

    let body;
    try { body = await request.json(); } catch { return json({ error: "送られた内容が読めませんでした。" }, 400, origin); }
    const messages = cleanMessages(body && body.messages);
    if (!messages) return json({ error: "質問を入れてください。" }, 400, origin);
    const last = messages[messages.length - 1].content;
    if (last.length > MAX_CHARS) return json({ error: `1回に送れるのは${MAX_CHARS}字までです。` }, 400, origin);

    // 1端末1日10回まで（IPアドレスはハッシュにして数えるだけ。KVが無いときは数えない）
    const day = new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10); // 日本時間の日付
    let used = 0, key = "";
    if (env.LIMITS) {
      const ip = request.headers.get("CF-Connecting-IP") || "unknown";
      key = `n:${day}:${await sha256(ip + ":" + (env.SALT || "benri"))}`;
      used = parseInt(await env.LIMITS.get(key)) || 0;
      if (used >= DAILY_LIMIT) return json({ error: `今日はもう${DAILY_LIMIT}回使いました。明日また使えます。`, left: 0 }, 429, origin);
    }

    const client = new Anthropic({ apiKey: env.ANTHROPIC_API_KEY });
    let reply = "";
    try {
      const res = await client.beta.messages.create({
        model: env.MODEL || "claude-opus-5-5",
        max_tokens: 2000,
        output_config: { effort: "low" },
        betas: ["server-side-fallback-2026-07-01"],
        fallbacks: "default",
        system: SYSTEM + "\n\n# べんりツール箱のツール一覧\n" + toolList(body.tools),
        messages,
      });
      if (res.stop_reason === "refusal") {
        reply = "ごめんなさい、その内容にはお答えできません。ちがう聞き方で、もう一度ためしてください。";
      } else {
        reply = res.content.filter((b) => b.type === "text").map((b) => b.text).join("").trim();
        if (res.stop_reason === "max_tokens") reply += "…（長くなったので途中で止めました）";
      }
    } catch (e) {
      if (e instanceof Anthropic.RateLimitError) return json({ error: "いま混み合っています。少し待ってからもう一度送ってください。" }, 503, origin);
      if (e instanceof Anthropic.APIError) return json({ error: "AIにつながりませんでした。時間をおいてもう一度ためしてください。" }, 502, origin);
      return json({ error: "うまく答えられませんでした。もう一度ためしてください。" }, 500, origin);
    }
    if (!reply) reply = "うまく答えられませんでした。ちがう聞き方でためしてください。";

    if (key) await env.LIMITS.put(key, String(used + 1), { expirationTtl: 60 * 60 * 26 });
    return json({ reply, left: key ? DAILY_LIMIT - used - 1 : null }, 200, origin);
  },
};
