# ツール箱AI の中つぎ（Cloudflare Workers）

`tools/ai.html` のチャットから来た質問を Claude API に送り、答えを返すプログラムです。
APIキーはここ（GitHub）にもページにも書かず、Cloudflare の「秘密の設定」に入れます。

## しくみ
- 受けつけるのは `https://shorn0618.github.io` のページからだけ
- 1回500字まで、1端末（IPアドレス）1日10回まで、短い答え
- 会話の中身は保存しない（保存するのは回数だけ。IPはハッシュにして、1日で自動で消える）
- モデルは `wrangler.toml` の `MODEL`（はじめは `claude-opus-5-5`）

## オーナーがやること（1回だけ）
1. **Claude API の準備**: https://console.anthropic.com で支払い方法を登録し、
   「Limits」で月の使用上限（例: 1000円ぶん）を決め、APIキーを作ってメモする。
2. **パソコンで公開**（Node.js が必要）: このフォルダで
   ```
   npm install
   npx wrangler login                       # Cloudflare にログイン（ブラウザが開く）
   npx wrangler kv namespace create LIMITS  # 回数を数える場所。出てきた id を wrangler.toml に書き、# を外す
   npx wrangler secret put ANTHROPIC_API_KEY   # 1でメモしたAPIキーを貼りつける
   npx wrangler deploy
   ```
3. 最後に出てくる `https://benri-toolbox-ai.〇〇.workers.dev` のURLを、
   `common.js` の `AI_ENDPOINT` に入れる（Claude に「このURLを入れて」と伝えればOK）。
   入れるまでは、ページは「準備中」と表示して何も送りません。

## 投票（「AI機能、ほしい？」）だけ先に始める（0円）
APIキーがなくても、投票の集計だけなら先に動かせます。上の手順2から `secret put` を飛ばして
`npm install` → `npx wrangler login` → `npx wrangler kv namespace create LIMITS`（id を wrangler.toml に書き、# を外す）→ `npx wrangler deploy`。
出てきたURLのうしろに `/vote` を付けたもの（例: `https://benri-toolbox-ai.〇〇.workers.dev/vote`）を
`common.js` の `VOTE_ENDPOINT` に入れる（Claude に伝えればOK）。AIは `AI_ENDPOINT` が空なので準備中のまま。
集計は、そのURLをブラウザで開くと `{"want":12,"ok":3}` の形で見られます（want=ほしい、ok=今のままでいい）。

## 幹事ツールの出欠URL（0円・APIキー不要）
幹事ツール（`tools/kanji.html`）の「出欠を集めるURL」と、参加者が答えるページ（`tools/answer.html`）の保存先です。
- 幹事リンクと参加者リンクは別々の128ビットの乱数。参加者リンクで見られるのは、日程・場所・質問と「自分の回答」だけ
- 送られるのは、イベント名・種類・日にち・場所・締め切り・参加者へのひとこと・質問と、参加者が入れた名前・出欠・答えだけ（予算・メモ・名簿は送らない）
- 回答は200人まで、名前30字・答え200字まで。最後に書いてから180日で自動で消える

公開のしかた（AIの手順2が済んでいれば、KVを1つ足すだけ）:
```
npx wrangler kv namespace create KANJI   # 出てきた id を wrangler.toml の KANJI のところに書き、# を外す
npx wrangler deploy
```
出てきたURL（例: `https://benri-toolbox-ai.〇〇.workers.dev`）を `common.js` の `KANJI_ENDPOINT` に入れる（Claude に伝えればOK）。
入れるまでは、幹事ツールと回答ページは「準備中」と表示して何も送りません。

## 料金のめやす
Cloudflare Workers・KV は無料プランで足ります（1日10万回まで）。
Claude API は使った分だけかかります。1回の相談はおおよそ数円以下です（質問と答えの長さで変わる）。
使いすぎを防ぐため、1 の月の使用上限は必ず設定してください。
