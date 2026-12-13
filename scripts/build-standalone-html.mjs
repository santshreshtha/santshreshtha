import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const root = process.cwd();
const htmlPath = path.join(root, "final-abhang.html");
let html = fs.readFileSync(htmlPath, "utf8");
const original = html;
let inlined = 0;
let refreshedInlineSources = 0;
const seen = new Set();

/* Refresh already-inlined archive scripts from their local asset files.
   data-inline-source marks the authoritative local asset for each embedded block. */
const bs = String.fromCharCode(92);
const inlineSourcePattern = new RegExp("<script" + bs + "b([^>]*" + bs + "bdata-inline-source" + bs + "s*=" + bs + "s*(['\"])([^'\"]+)" + bs + "2[^>]*)>[^]*?</script>", "gi");
html = html.replace(inlineSourcePattern, (tag, attrs, quote, src) => {
  const clean = src.split("?")[0].split("#")[0];
  if (/^(?:[a-z]+:)?\/\//i.test(clean) || clean.startsWith("/")) {
    throw new Error("External or root-relative inline source is not allowed: " + src);
  }
  const normalized = path.normalize(clean);
  if (normalized.startsWith("..") || !normalized.startsWith("assets" + path.sep)) {
    throw new Error("Unexpected inline source path: " + src);
  }
  const file = path.join(root, normalized);
  if (!fs.existsSync(file)) throw new Error("Missing local inline source asset: " + src);
  const source = fs.readFileSync(file, "utf8");
  new vm.Script(source, { filename: clean });
  refreshedInlineSources++;
  const safeSource = source.replace(new RegExp("</script", "gi"), "<" + bs + "/script");
  return "<script" + attrs + ">" + String.fromCharCode(10) + safeSource + String.fromCharCode(10) + "</script>";
});

html = html.replace(/<script\b([^>]*\bdata-inline-source\s*=\s*(["'])([^"']+)\2[^>]*)>[\s\S]*?<\/script>/gi, (tag, attrs, quote, src) => {
  const clean = src.split("?")[0].split("#")[0];
  if (/^(?:[a-z]+:)?\/\//i.test(clean) || clean.startsWith("/")) {
    throw new Error("External or root-relative inline source is not allowed: " + src);
  }
  const normalized = path.normalize(clean);
  if (normalized.startsWith("..") || !normalized.startsWith("assets" + path.sep)) {
    throw new Error("Unexpected inline source path: " + src);
  }
  const file = path.join(root, normalized);
  if (!fs.existsSync(file)) throw new Error("Missing local inline source asset: " + src);
  const source = fs.readFileSync(file, "utf8");
  new vm.Script(source, { filename: clean });
  refreshedInlineSources++;
  return "<script" + attrs + ">\n" + source.replace(/<\/script/gi, "<\\/script") + "\n</script>";
});

html = html.replace(/<script\\b([^>]*\\bdata-inline-source\\s*=\\s*(["'])([^"']+)\\2[^>]*)>[\\s\\S]*?<\\/script>/gi, (tag, attrs, quote, src) => {
  const clean = src.split("?")[0].split("#")[0];
  if (/^(?:[a-z]+:)?\\/\\//i.test(clean) || clean.startsWith("/")) {
    throw new Error("External or root-relative inline source is not allowed: " + src);
  }
  const normalized = path.normalize(clean);
  if (normalized.startsWith("..") || !normalized.startsWith("assets" + path.sep)) {
    throw new Error("Unexpected inline source path: " + src);
  }
  const file = path.join(root, normalized);
  if (!fs.existsSync(file)) throw new Error("Missing local inline source asset: " + src);
  const source = fs.readFileSync(file, "utf8");
  new vm.Script(source, { filename: clean });
  refreshedInlineSources++;
  return "<script" + attrs + ">\\n" + source.replace(/<\\/script/gi, "<\\\\/script") + "\\n</script>";
});

html = html.replace(/<script\b[^>]*\bsrc\s*=\s*(["'])([^"']+)\1[^>]*>\s*<\/script>/gi, (tag, quote, src) => {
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
  const opening = tag.slice(0, tag.indexOf(">"));
  const openingWithoutSrc = opening.replace(/\s+src\s*=\s*(["'])[^"']+\1/i, "");
  const marker = " data-inline-source=" + JSON.stringify(src);
  seen.add(clean);
  inlined++;
  return openingWithoutSrc + marker + ">\n" + source.replace(/<\/script/gi, "<\\/script") + "\n</script>";
});

const alreadyInlined = [...original.matchAll(/<script\b[^>]*\bdata-inline-source=/gi)].length;
if (inlined + alreadyInlined < 100) throw new Error("Expected at least 100 local archive scripts in total; found " + (inlined + alreadyInlined) + " (" + alreadyInlined + " already inline, " + inlined + " newly inlined).");
const markupWithoutInlineScriptBodies = html.replace(/<script\b(?![^>]*\bsrc\s*=)[^>]*>[\s\S]*?<\/script>/gi, "");
if (/<script\b[^>]*\bsrc\s*=/i.test(markupWithoutInlineScriptBodies)) throw new Error("Some script elements still reference external files.");
if (!html.includes("संदर्भ आणि पाठभेद")) throw new Error("Final reference / पाठभेद section marker missing.");
if (!html.includes("गाथा अभंग १") && !html.includes("अभंग क्रमांक १")) throw new Error("Early archive HTML marker missing.");

fs.writeFileSync(htmlPath, html, "utf8");
console.log(JSON.stringify({ refreshedInlineSources, inlinedScripts: inlined, uniqueLocalAssets: seen.size, beforeBytes: Buffer.byteLength(original), afterBytes: Buffer.byteLength(html) }));
