/**
 * サンプル/ダミーのモデルカタログデータ。
 * 実データに差し替える際は、この配列の各オブジェクトを
 * Boxフォルダの実際のモデル情報で置き換えてください。
 *
 * フィールド:
 *  id          : 一意なID(文字列)
 *  name        : モデル名
 *  category    : カテゴリ("character" | "costume" | "accessory" | "world" | "system")
 *  tags        : タグの配列
 *  format      : ファイル形式(例: "VRM", "FBX", "UnityPackage")
 *  fileSizeMB  : ファイルサイズ(MB)
 *  author      : 制作者/担当者名
 *  updatedAt   : 更新日("YYYY-MM-DD")
 *  description : 説明文
 *  thumbnail   : サムネイル用の色(グラデーション未指定時はカテゴリの既定色を使用)
 *  boxUrl      : Box上のダウンロード/フォルダへのリンク(実URLに差し替え)
 *  featured    : 注目モデルとして扱うか(true/false)
 */
const MODELS = [
  {
    id: "sample-001",
    name: "サンプルキャラクターA",
    category: "character",
    tags: ["女性", "オリジナル", "汎用"],
    format: "VRM",
    fileSizeMB: 128,
    author: "山田",
    updatedAt: "2026-09-01",
    description:
      "サンプルデータです。実際のモデル情報が用意でき次第、この内容を差し替えてください。汎用的に使えるベースキャラクターモデルという想定です。",
    thumbnail: "grad-1",
    boxUrl: "https://app.box.com/folder/332739246900",
    featured: true
  },
  {
    id: "sample-002",
    name: "サンプルキャラクターB",
    category: "character",
    tags: ["男性", "オリジナル"],
    format: "FBX",
    fileSizeMB: 96,
    author: "佐藤",
    updatedAt: "2026-08-20",
    description: "サンプルデータです。ダミーの説明文が入っています。",
    thumbnail: "grad-2",
    boxUrl: "https://app.box.com/folder/332739246900",
    featured: false
  },
  {
    id: "sample-003",
    name: "サンプル衣装セット(制服)",
    category: "costume",
    tags: ["衣装", "制服", "季節: 通年"],
    format: "UnityPackage",
    fileSizeMB: 42,
    author: "鈴木",
    updatedAt: "2026-08-15",
    description: "キャラクター用の衣装サンプルです。複数カラーバリエーションを想定。",
    thumbnail: "grad-3",
    boxUrl: "https://app.box.com/folder/332739246900",
    featured: false
  },
  {
    id: "sample-004",
    name: "サンプル衣装セット(私服)",
    category: "costume",
    tags: ["衣装", "カジュアル"],
    format: "FBX",
    fileSizeMB: 35,
    author: "田中",
    updatedAt: "2026-07-30",
    description: "サンプルデータです。カジュアル系の衣装という想定です。",
    thumbnail: "grad-4",
    boxUrl: "https://app.box.com/folder/332739246900",
    featured: false
  },
  {
    id: "sample-005",
    name: "サンプル小物(アクセサリー)",
    category: "accessory",
    tags: ["小物", "装飾"],
    format: "FBX",
    fileSizeMB: 8,
    author: "山田",
    updatedAt: "2026-07-10",
    description: "サンプルの装飾アイテムです。キャラクターへの追加装着を想定。",
    thumbnail: "grad-5",
    boxUrl: "https://app.box.com/folder/332739246900",
    featured: false
  },
  {
    id: "sample-006",
    name: "サンプルワールド(教室)",
    category: "world",
    tags: ["背景", "屋内"],
    format: "UnityPackage",
    fileSizeMB: 512,
    author: "伊藤",
    updatedAt: "2026-06-25",
    description: "サンプルの背景/ワールドデータです。屋内シーンという想定です。",
    thumbnail: "grad-6",
    boxUrl: "https://app.box.com/folder/332739246900",
    featured: true
  },
  {
    id: "sample-007",
    name: "サンプルワールド(屋外広場)",
    category: "world",
    tags: ["背景", "屋外"],
    format: "UnityPackage",
    fileSizeMB: 780,
    author: "伊藤",
    updatedAt: "2026-06-01",
    description: "サンプルデータです。屋外の広場をイメージした背景という想定。",
    thumbnail: "grad-7",
    boxUrl: "https://app.box.com/folder/332739246900",
    featured: false
  },
  {
    id: "sample-008",
    name: "サンプルギミック(表情制御)",
    category: "system",
    tags: ["ギミック", "アニメーション"],
    format: "UnityPackage",
    fileSizeMB: 12,
    author: "渡辺",
    updatedAt: "2026-05-18",
    description: "サンプルの機能拡張データです。表情制御用のシステムという想定です。",
    thumbnail: "grad-8",
    boxUrl: "https://app.box.com/folder/332739246900",
    featured: false
  },
  {
    id: "sample-009",
    name: "サンプル小物(装備品)",
    category: "accessory",
    tags: ["小物", "装備"],
    format: "FBX",
    fileSizeMB: 15,
    author: "中村",
    updatedAt: "2026-05-02",
    description: "サンプルデータです。武器や装備品などを想定したダミー項目。",
    thumbnail: "grad-9",
    boxUrl: "https://app.box.com/folder/332739246900",
    featured: false
  }
];
