// OGP 画像（1200x630）を Chrome のヘッドレスモードで撮影して src/assets/og/ に書き出す．
// 使い方: npm run og  （環境変数 CHROME でブラウザのパスを上書きできる）
// scripts/og/<言語コード>.html が src/assets/og/<言語コード>.png になる．
import { execFileSync } from "node:child_process";
import { readdirSync, mkdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = resolve(here, "../../src/assets/og");
const chrome = process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

mkdirSync(outDir, { recursive: true });
for (const file of readdirSync(here).filter((f) => f.endsWith(".html"))) {
  const out = join(outDir, file.replace(/\.html$/, ".png"));
  execFileSync(chrome, [
    "--headless", "--disable-gpu", "--hide-scrollbars", "--force-device-scale-factor=1",
    "--window-size=1200,630", `--screenshot=${out}`, pathToFileURL(join(here, file)).href,
  ], { stdio: "ignore" });
  console.log(`wrote ${out}`);
}
