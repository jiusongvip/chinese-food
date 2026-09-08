import { readFileSync, writeFileSync } from "fs";

const mode = process.argv[2];
const p = "src/styles/global.css";
let c = readFileSync(p, "utf8");

const cvBlock = `
/* Skip style/layout work for sections below the first paint window;
   browsers remember real height (auto) so anchors and scroll stay stable. */
main > section:not(:first-of-type) {
  content-visibility: auto;
  contain-intrinsic-size: auto 900px;
}`;

if (mode === "off" && c.includes(cvBlock)) {
  c = c.replace(cvBlock, "");
  writeFileSync(p, c);
  console.log("CV off");
} else if (mode === "on" && !c.includes("content-visibility: auto")) {
  c = c.replace("/* Skip style/layout", cvBlock + "\n\n/* Skip style/layout") // noop fallback
  console.log("unexpected state");
} else {
  console.log("no change");
}
