import { readFileSync, writeFileSync } from "fs";

const mode = process.argv[2];
const p = "src/layouts/BaseLayout.astro";
let c = readFileSync(p, "utf8");

const gtagIdle = `      window.addEventListener('load', function(){
        var kick = function(){ setTimeout(loadGtag, 0); };
        if ('requestIdleCallback' in window) {
          requestIdleCallback(kick, { timeout: 6000 });
        } else {
          setTimeout(kick, 5000);
        }
      });`;
const gtagLong = `      window.addEventListener('load', function(){ setTimeout(loadGtag, 8000); });`;

if (mode === "long" && c.includes(gtagIdle)) {
  c = c.replace(gtagIdle, gtagLong);
  writeFileSync(p, c);
  console.log("gtag -> 8s timeout");
} else if (mode === "restore" && c.includes(gtagLong)) {
  c = c.replace(gtagLong, gtagIdle);
  writeFileSync(p, c);
  console.log("gtag -> idle-gated (restored)");
} else {
  console.log("no change");
}
