# ダーク版（2026-12-17 までの旧デザイン）の戻し方

2026-12-17 に、サイト全体を「やさしい相談室」テーマ（ライトカラー・A案）に切り替えました。
切り替え前のダーク版は、ブランチ **`dark-v1`**（コミット `ec0a084`）にそのまま残しています。

> 戻すのは、オーナーが「戻して」と決めたときだけにしてください。

## いちばん簡単な戻し方（GitHub の画面だけ・1手）

1. GitHub の `catchait8/web` → **Settings** → **Pages** を開く
2. 「Build and deployment」の **Branch** を `main` から **`dark-v1`** に変えて **Save**

数分でダーク版が https://catchait8.github.io/web/ に出ます。
ライト版に戻すときは、同じ場所で `main` に戻すだけです。

※ この方法だと、`main` に後から入れた更新（お知らせ・受付状況の `assets/status.json` など）はダーク版側には出ません。

## main の中身ごと戻す場合（コマンド）

```sh
git checkout main
git checkout dark-v1 -- .
git commit -m "ダーク版に戻す"
git push origin main
```

`assets/theme-light.css` と このファイルは残りますが、ダーク版のページからは読み込まれないので表示には影響しません。
