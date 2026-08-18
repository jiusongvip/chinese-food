// 压缩 public/images 下的大图，优化 LCP 与加载性能
const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "public", "images");

// 目标配置：hero 1200px 宽，其他图 800px 宽
function configFor(rel) {
  if (rel === "hero.webp") return { width: 1200, quality: 75 };
  if (rel.startsWith("dishes" + path.sep)) return { width: 800, quality: 78 };
  if (rel.startsWith("cities" + path.sep)) return { width: 800, quality: 78 };
  return null;
}

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)],
  );
}

async function main() {
  const files = walk(ROOT)
    .filter((f) => f.endsWith(".webp"))
    .map((f) => ({ abs: f, rel: path.relative(ROOT, f) }));

  let totalBefore = 0;
  let totalAfter = 0;

  for (const { abs, rel } of files) {
    const cfg = configFor(rel);
    if (!cfg) continue;

    try {
      const before = fs.statSync(abs).size;
      if (before < 100 * 1024) {
        console.log(`skip (already small): ${rel} ${(before / 1024).toFixed(1)}KB`);
        continue;
      }

      const tmp = abs + ".tmp";
      await sharp(abs)
        .resize({ width: cfg.width, withoutEnlargement: true })
        .webp({ quality: cfg.quality })
        .toFile(tmp);

      const after = fs.statSync(tmp).size;
      if (after < before) {
        fs.copyFileSync(tmp, abs);
        fs.unlinkSync(tmp);
        totalBefore += before;
        totalAfter += after;
        console.log(`${rel}: ${(before / 1024).toFixed(1)}KB -> ${(after / 1024).toFixed(1)}KB (${Math.round((1 - after / before) * 100)}% saved)`);
      } else {
        fs.unlinkSync(tmp);
        console.log(`${rel}: keep original (no gain)`);
      }
    } catch (e) {
      console.log(`${rel}: SKIPPED (${e.code || e.message})`);
    }
  }

  console.log(`\nTotal: ${(totalBefore / 1024).toFixed(1)}KB -> ${(totalAfter / 1024).toFixed(1)}KB (saved ${((totalBefore - totalAfter) / 1024).toFixed(1)}KB)`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
