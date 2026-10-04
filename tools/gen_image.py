#!/usr/bin/env python3
"""Gemini API で画像を1枚生成して保存する（標準ライブラリのみ）。

使い方:
  python tools/gen_image.py "プロンプト" out/figure1.png
  python tools/gen_image.py -f prompt.txt out/figure1.png

APIキーは環境変数 GEMINI_API_KEY、またはプロジェクト直下の .env から読み込む。
モデルは GEMINI_IMAGE_MODEL で変更可能（既定: gemini-2.5-flash-image）。
"""
import argparse
import base64
import json
import mimetypes
import os
import sys
import urllib.error
import urllib.request
from pathlib import Path

DEFAULT_MODEL = "gemini-2.5-flash-image"
ENDPOINT = "https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent"


def load_dotenv(path: Path) -> None:
    if not path.is_file():
        return
    for line in path.read_text(encoding="utf-8").splitlines():
        line = line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        key, _, value = line.partition("=")
        os.environ.setdefault(key.strip(), value.strip().strip("\"'"))


def generate(prompt: str, api_key: str, model: str) -> tuple[bytes, str]:
    body = json.dumps({
        "contents": [{"parts": [{"text": prompt}]}],
        "generationConfig": {"responseModalities": ["TEXT", "IMAGE"]},
    }).encode("utf-8")
    req = urllib.request.Request(
        ENDPOINT.format(model=model),
        data=body,
        headers={"Content-Type": "application/json", "x-goog-api-key": api_key},
    )
    try:
        with urllib.request.urlopen(req, timeout=120) as res:
            data = json.load(res)
    except urllib.error.HTTPError as e:
        sys.exit(f"Gemini API エラー {e.code}: {e.read().decode('utf-8', 'replace')[:500]}")
    except urllib.error.URLError as e:
        sys.exit(f"通信エラー: {e.reason}")

    for cand in data.get("candidates", []):
        for part in cand.get("content", {}).get("parts", []):
            inline = part.get("inlineData") or part.get("inline_data")
            if inline:
                mime = inline.get("mimeType") or inline.get("mime_type") or "image/png"
                return base64.b64decode(inline["data"]), mime
    sys.exit("画像が返りませんでした。応答: " + json.dumps(data, ensure_ascii=False)[:500])


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("prompt", nargs="?", help="画像生成プロンプト")
    ap.add_argument("output", help="保存先パス（例: out/figure1.png）")
    ap.add_argument("-f", "--prompt-file", help="プロンプトをファイルから読む")
    ap.add_argument("--model", default=None)
    args = ap.parse_args()

    # `-f` 使用時は位置引数が1つになるため、promptをoutputとして扱う
    if args.prompt_file:
        if args.prompt is not None:
            args.output = args.prompt
        prompt = Path(args.prompt_file).read_text(encoding="utf-8")
    else:
        if args.prompt is None:
            ap.error("prompt か -f を指定してください")
        prompt = args.prompt

    load_dotenv(Path(__file__).resolve().parent.parent / ".env")
    api_key = os.environ.get("GEMINI_API_KEY")
    if not api_key:
        sys.exit("GEMINI_API_KEY が未設定です。.env に GEMINI_API_KEY=... を書くか環境変数で設定してください。")
    model = args.model or os.environ.get("GEMINI_IMAGE_MODEL", DEFAULT_MODEL)

    image, mime = generate(prompt, api_key, model)
    out = Path(args.output)
    if not out.suffix:
        out = out.with_suffix(mimetypes.guess_extension(mime) or ".png")
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_bytes(image)
    print(f"保存しました: {out} ({mime}, {len(image):,} bytes, model={model})")


if __name__ == "__main__":
    main()
