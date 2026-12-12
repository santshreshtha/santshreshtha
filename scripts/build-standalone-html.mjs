import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const root = process.cwd();
const htmlPath = path.join(root, "final-abhang.html");
let html = fs.readFileSync(htmlPath, "utf8");
const original = html;
let inlined = 0;
const seen = new Set();

html = html.replace(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi, (tag, attributes) => {
  const srcMatch = attributes.match(/(?:^|\s)src\s*=\s*(?:"([^"]+)"|'([^']+)'|([^\s>]+))/i);
  if (!srcMatch) return tag;

  const src = srcMatch[1] || srcMatch[2] || srcMatch[3];
  const clean = src.split("?")[0].split("#")[0];
  if (/^(?:[a-z]+:)?\/\//i.test(clean) || clean.startsWith("/")) {
    throw new Error("External or root-relative script is not allowed: " + src);
  }

  const normalized = path.normalize(clean);
  if (normalized.startsWith("..") || !normalized.startsWith("assets" + path.sep)) {
    throw new Error("Unexpected script path: " + src);
  }

  const file = path.join(root, normalized);
  if (!fs.existsSync(file)) throw new Error("Missing local script asset: " + src);

  const source = fs.readFileSync(file, "utf8");
  new vm.Script(source, { filename: clean });

  const attributesWithoutSrc = attributes.replace(/\s+src\s*=\s*(?:"[^"]+"|'[^']+'|[^\s>]+)/i, "");
  const marker = " data-inline-source=" + JSON.stringify(src);
  seen.add(clean);
  inlined++;
  return "<script" + attributesWithoutSrc + marker + ">\n" +
    source.replace(/<\/script/gi, "<\\/script") + "\n</script>";
});

if (inlined < 100) throw new Error("Expected at least 100 local archive scripts; found " + inlined);
if (/<script\b[^>]*\ssrc\s*=/i.test(html)) throw new Error("Script src references remain after inlining.");
if (!html.includes("संदर्भ आणि पाठभेद")) throw new Error("Final reference / पाठभेद section marker missing.");
if (!html.includes("गाथा अभंग १") && !html.includes("अभंग क्रमांक १")) throw new Error("Early archive HTML marker missing.");

fs.writeFileSync(htmlPath, html, "utf8");
console.log(JSON.stringify({
  inlinedScripts: inlined,
  uniqueLocalAssets: seen.size,
  beforeBytes: Buffer.byteLength(original),
  afterBytes: Buffer.byteLength(html)
}));
