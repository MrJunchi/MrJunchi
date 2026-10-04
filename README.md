# モデルカタログ(社内配布用)

Box上の3Dモデルを社内向けに一覧・検索できる、ECサイト風のカタログページです。
現時点では **サンプル(ダミー)データ** で構成された骨組みです。

## 構成

```
index.html        カタログページ本体
css/style.css      デザイン(レスポンシブ対応、ダークモード対応)
js/app.js          検索・カテゴリ絞り込み・並び替え・詳細モーダルのロジック
data/models.js      モデル一覧データ(現在はサンプル)
```

サーバー不要の静的サイトです。ビルド工程なしで `index.html` を開くだけで動作します
(データを `data/models.js` に `<script>` タグで読み込む構成のため、`file://` で直接開いても動きます)。

## サンプルデータを実データに差し替える

`data/models.js` の `MODELS` 配列を編集してください。1件あたりのフォーマットは以下の通りです。

```js
{
  id: "一意なID",
  name: "モデル名",
  category: "character" | "costume" | "accessory" | "world" | "system",
  tags: ["タグ1", "タグ2"],
  format: "VRM" など,
  fileSizeMB: 128,
  author: "担当者名",
  updatedAt: "YYYY-MM-DD",
  description: "説明文",
  thumbnail: "grad-1" 〜 "grad-9"(仮のグラデーション。実画像に差し替え可能),
  boxUrl: "https://app.box.com/...(そのモデルのBoxリンク)",
  featured: true | false
}
```

カテゴリを追加・変更する場合は `js/app.js` 冒頭の `CATEGORIES` 配列も合わせて編集してください。

### サムネイルを実画像にする場合

`thumbnail` に画像パスを指定する運用に変えたい場合は、`js/app.js` の `card-thumb` /
`modal-thumb` の背景設定(`style.background = ...`)を `<img>` 生成に置き換えてください。
`assets/` フォルダを画像置き場として用意しています。

## Boxリンクについて

このセッションからは Box.com へ直接アクセスできないため、実際のモデル一覧・ダウンロードURLは
Box側からエクスポートした情報(CSV/JSONなど)や、手動でのコピペで用意していただく想定です。
各モデルの `boxUrl` に、そのモデル(またはモデルが入ったサブフォルダ)への共有リンクを設定してください。

## 公開方法(GitHub Pages)

1. GitHubリポジトリの Settings → Pages を開く
2. Source を「Deploy from a branch」にし、公開したいブランチ(例: `main`)とルート(`/`)を選択
3. 数分で `https://mrjunchi.github.io/MrJunchi/` のようなURLで公開されます

社内限定にしたい場合は、リポジトリを Private のままにして GitHub Pages を使わず、
社内ネットワークの静的ファイルサーバーに `index.html` 一式を配置する運用でも問題ありません。

## 今後の拡張案

- カテゴリ・タグのマスタ管理を別ファイル化
- サムネイル画像の実装(Box上の画像をエクスポートして `assets/` に配置)
- 検索対象の拡充(説明文・担当者名など)
- 将来的にBox APIと連携した自動同期(要: Box側でのアプリ登録・トークン発行)

## Gemini 画像連携（資料作成）

Claude Code から Gemini で画像を生成し、pptx / Word / HTML に埋め込むための仕組み。

1. [Google AI Studio](https://aistudio.google.com/) → 「Get API key」でキーを発行（画像生成は有料枠が必要な場合あり）
2. `.env.example` を `.env` にコピーして `GEMINI_API_KEY` を設定（`.env` は git 管理外）
3. 動作確認: `python tools/gen_image.py "青い背景のシンプルな山のイラスト、文字なし" out/test.png`
4. VSCode の Claude Code で「Geminiで図を作って資料にして」と依頼すると、`.claude/skills/gemini-image-docs` の手順で動く

Python 3.9 以上が必要（追加ライブラリ不要）。pptx / Word を作る場合は `pip install python-pptx python-docx`。
