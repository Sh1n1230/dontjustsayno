# 否定するなら，代替案もひとつ．

「否定するなら，代替案もひとつ」を伝える，URL を貼って使うためのサイトです．
nohello.net や dontasktoask.com と同じ系統です．

公開先：https://sh1n1230.github.io/dontjustsayno/

## 開発

```sh
npm install
npm run serve   # http://localhost:8080/dontjustsayno/ja/
npm run build   # _site/ に出力
```

main に push すると GitHub Actions がビルドし，GitHub Pages に公開します（Pages の Source は GitHub Actions）．

## 構成

| パス | 役割 |
| --- | --- |
| `eleventy.config.js` | Eleventy の設定．`pathPrefix` は `src/_data/site.js` から読む |
| `src/_data/site.js` | 言語に依存しない設定（公開 URL，言語一覧，同系統サイト） |
| `src/_data/i18n/<lang>.json` | UI 文言の辞書（Bad／Good ラベル，フッター，OGP など） |
| `src/_data/conversations/<lang>.json` | 会話例のデータ（場面・登場人物・発言・解説） |
| `src/<lang>/index.njk` | 各言語の本文 |
| `src/index.njk` | ルート．英語版ができるまでは既定言語へ誘導する |
| `src/_includes/macros/chat.njk` | 会話表示の共通マクロ |
| `scripts/og/` | OGP 画像の元 HTML．`npm run og` で `src/assets/og/<lang>.png` を生成（要 Chrome） |

リンクと静的ファイルはすべて `url` / `absoluteUrl` フィルタ経由で出力しています．
リポジトリ名や公開先を変えるときは `src/_data/site.js` の `origin` と `pathPrefix` だけを直してください．

### 会話データ

`timeline` の要素は次の3種類です．同じ発言者が続く発言は，連投としてまとめて表示されます．

```jsonc
{ "type": "date", "text": "1月14日（水）" }                       // 日付の区切り
{ "type": "message", "time": "21:32", "speaker": "A",
  "text": "…",                                                    // 本文（省略可）
  "attachment": { "title": "…", "description": "…" },             // 添付カード（省略可）
  "reactions": [{ "emoji": "🙌", "by": ["B", "C"] }] }             // リアクション（省略可）
{ "type": "direction", "text": "3日後，宿はまだ決まっていない" }    // ト書き
```

場面を増やすときは `scenes` に要素を足します．最初の場面のアンカーは `#bad` / `#good`，2つ目以降は `#<場面ID>-bad` になります．

## 翻訳を追加する

1言語につき，データファイルと辞書を1組追加します．英語（`en`）の例：

1. `src/_data/i18n/en.json` を作る（`ja.json` と同じキー）
2. `src/_data/conversations/en.json` を作る（`ja.json` と同じ構造．直訳せず，その言語のくだけたチャットの言い回しで書き直す）
3. 本文ページを作る．英語版はルート `/` に置くので，`src/index.njk` を `src/ja/index.njk` と同じ形の英語本文に置き換え，front matter を `lang: en` / `permalink: /` にする
4. `src/_data/site.js` で `en` を `available: true` にし，英語版をルートにするなら `defaultLanguage` を `"en"` にする
5. `scripts/og/en.html` を作り，`npm run og` で OGP 画像を生成する

言語切替リンクと hreflang は `site.js` の `languages` から自動で出力されます．

## 表記

本文の句読点は「，」「．」を使います．会話（チャットの発言や，発言としての例文）は「、」「。」のままにしています．

## ライセンス

[MIT License](LICENSE)．コードだけでなく，本文・会話例・画像も含みます．
