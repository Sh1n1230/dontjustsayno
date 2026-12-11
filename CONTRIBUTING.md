# 貢献の手引き

Issue・PR を歓迎します．小さな言い回しの修正でも構いません．

## Issue

- **不具合**（表示崩れ，リンク切れ，読み上げの問題）と **提案**（言い回し，会話例，翻訳，機能）のテンプレートがあります．
- このサイトの趣旨どおり，「ここが良くない」だけでなく **代わりの案もひとつ** 添えてもらえると助かります．
- セキュリティ上の問題は公開 Issue にせず，[SECURITY.md](SECURITY.md) の手順で報告してください．

## 開発環境

Node.js は `.nvmrc` のバージョンを使います（CI と同じ）．

```sh
nvm use        # または .nvmrc と同じメジャーの Node を用意する
npm ci
npm run serve  # http://localhost:8080/dontjustsayno/ja/
```

構成とデータ形式は [README.md](README.md) を参照してください．翻訳の追加手順も README にあります．

## PR

1. `main` から作業ブランチを切ります（例: `fix/link-anchor`，`content/work-scene`）．
2. 1 つの PR では 1 つの目的だけを扱ってください．
3. PR テンプレートのチェック項目を確認してください．CI で `npm run build` が走ります．
4. 表記は README の「表記」に従います（本文は「，」「．」，会話は「、」「。」）．

`main` へのマージ後，GitHub Actions が GitHub Pages に公開します．
