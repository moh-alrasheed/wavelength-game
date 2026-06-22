// Build the byalah static bundle.
//
// Strategy: the original Odoo webapp concatenates shared components + each page
// into ONE shared scope (pages reference shared helpers by bare name). We mirror
// that exactly: concatenate 00_imports + data + runtime + shared + pages + app
// into a single module, apply a few asset-URL rewrites, then transpile JSX with
// esbuild (no bundling — library imports stay bare and resolve via the import map).
//
//   node build.mjs              # build dist/app.js
//
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.join(ROOT, "src");
const read = (p) => fs.readFileSync(p, "utf8");

function applyOnce(label, text, find, replace) {
  if (text.indexOf(find) === -1) throw new Error(`[build] anchor not found for "${label}": ${find.slice(0, 80)}`);
  return text.split(find).join(replace);
}

// ---- 1. CONTENT_EXT map from the actual template assets --------------------
const tplDir = path.join(ROOT, "assets", "tpl");
const contentExt = {};
for (const f of fs.readdirSync(tplDir)) {
  const m = f.match(/^(\d+)\.(\w+)$/);
  if (m) contentExt[m[1]] = m[2];
}

// ---- 2. Runtime (inject CONTENT_EXT) ---------------------------------------
let runtime = read(path.join(SRC, "02_runtime.jsx"));
runtime = applyOnce("CONTENT_EXT", runtime, "/*__CONTENT_EXT__*/ {}", JSON.stringify(contentExt));

// ---- 3. Shared components (rewrite Odoo asset URLs) ------------------------
let shared = read(path.join(SRC, "components", "shared.jsx"));
shared = applyOnce("BayalahLogo default", shared,
  "const src = url || '/web/content/192840';",
  "const src = url || (ASSET + 'logo.svg');");
shared = applyOnce("CoverImage src", shared,
  "const src = coverUrl || (eventId ? ('/web/image/x_byalah_event/' + eventId + '/x_cover_image') : null);",
  "const src = coverUrl || (eventId ? coverUrlFor(eventId) : null);");

// ---- 4. Pages (wrap each in an IIFE returning its Component) ----------------
const PAGE_ORDER = [
  "Splash", "SignUp", "ForgotPassword", "SignIn", "OtpVerify", "Messages",
  "Home", "EventDetail", "CreateEvent", "Profile", "Calendar", "Explore",
  "Settings", "EventSettings",
];
let pagesSection = "const PAGES = {};\n";
for (const name of PAGE_ORDER) {
  let code = read(path.join(SRC, "pages", name + ".jsx"));
  if (name === "CreateEvent") {
    // Template-cover gallery + Pintura sticker URLs -> local assets.
    code = applyOnce("CreateEvent u()", code,
      "const u = (id) => o + '/web/content/' + id;",
      "const u = (id) => B_content(id);");
    code = code.replace(/'\/web\/content\/(\d+)'/g, "B_content($1)");
  }
  pagesSection += `\nPAGES.${name} = (function () {\n${code}\nreturn Component;\n})();\n`;
}

// ---- 5. Concatenate in scope order -----------------------------------------
const parts = [
  read(path.join(SRC, "00_imports.js")),
  "\n// ---- embedded data snapshot ----\n",
  read(path.join(SRC, "01_data.js")),
  "\n// ---- runtime (mock backend) ----\n",
  runtime,
  "\n// ---- shared components ----\n",
  shared,
  "\n// ---- pages ----\n",
  pagesSection,
  "\n// ---- app shell ----\n",
  read(path.join(SRC, "90_app.jsx")),
];
const bundleSrc = parts.join("\n");

const buildDir = path.join(ROOT, "build");
fs.mkdirSync(buildDir, { recursive: true });
const entry = path.join(buildDir, "app.jsx");
fs.writeFileSync(entry, bundleSrc);

// ---- 6. Transpile with esbuild (transform only; keep imports external) -----
const out = path.join(ROOT, "dist", "app.js");
fs.mkdirSync(path.dirname(out), { recursive: true });
execFileSync("npx", ["--yes", "esbuild@0.24.0", entry,
  "--loader:.jsx=jsx", "--jsx=transform", "--format=esm", "--target=es2020",
  "--charset=utf8", "--outfile=" + out],
  { stdio: "inherit", cwd: ROOT });

// ---- 7. Stylesheet (rewrite Thmanyah woff2 URLs to local) ------------------
let css = read(path.join(SRC, "components", "shared.css"));
css = css.replace(/url\('\/web\/content\/(\d+)'\)/g, "url('assets/fonts/$1.woff2')");
fs.writeFileSync(path.join(ROOT, "styles.css"), css);

const kb = (fs.statSync(out).size / 1024).toFixed(1);
console.log(`[build] wrote dist/app.js (${kb} KB) + styles.css, CONTENT_EXT has ${Object.keys(contentExt).length} entries`);
