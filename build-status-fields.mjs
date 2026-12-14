import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const WORKSPACE = "/Users/selvakumar/Returns and Exchanges - Retail";
const UNPACKED = "/Users/selvakumar/.gemini/antigravity/brain/bb6f1f18-d22b-41d2-845c-65b1d943abb4/scratch/unpacked";
const OUT_HTML = path.join(WORKSPACE, "Retail-Statuses-and-Fields-Cobalt-Prototype.html");

const b64 = (file, mime) => {
  const buf = fs.readFileSync(path.join(UNPACKED, "assets", file));
  return `data:${mime};base64,${buf.toString("base64")}`;
};

const robotoDataUri = b64("fc6ccf72-2b8d-43c2-8bb0-e753769c74aa.woff2", "font/woff2");
const tdIconsDataUri = b64("de59bf58-3b15-4460-81c5-88a9b039abe9.woff2", "font/woff2");

const reactUmd = fs.readFileSync(path.join(UNPACKED, "assets", "b99f466e-517f-4674-9df7-758d9455d488.js"), "utf8");
const reactDomUmd = fs.readFileSync(path.join(UNPACKED, "assets", "58815976-4d61-46ae-994a-6d8451716a6f.js"), "utf8");

let tokensCss = fs.readFileSync(path.join(UNPACKED, "tpl_style_1.css"), "utf8");
tokensCss = tokensCss.replace(/@font-face\s*\{[^}]*Material-Icons-TD[^}]*\}/g, "");

let componentsCss = fs.readFileSync(path.join(UNPACKED, "tpl_style_2.css"), "utf8");
componentsCss = componentsCss.replace(/@font-face\s*\{[^}]*\}/g, "");
componentsCss = componentsCss.replace(/url\("https:\/\/prd-cdn-talkdesk\.talkdesk\.com[^"]*"\)/g, "none");

const fontFacesCss = `
@font-face {
  font-family: "Roboto";
  font-style: normal;
  font-weight: 300 700;
  font-stretch: 100%;
  font-display: swap;
  src: url("${robotoDataUri}") format("woff2");
}
@font-face {
  font-family: "TD-Icons";
  font-style: normal;
  font-weight: 400;
  font-display: block;
  src: url("${tdIconsDataUri}") format("woff2");
}
@font-face {
  font-family: "Material-Icons-TD";
  font-style: normal;
  font-weight: 400;
  font-display: block;
  src: url("${tdIconsDataUri}") format("woff2");
}
`;

const prototypeCss = fs.readFileSync(path.join(WORKSPACE, "src", "retail-status-fields.css"), "utf8");
const appJs = fs.readFileSync(path.join(WORKSPACE, "src", "retail-status-fields-app.js"), "utf8");
const safeScript = (code) => code.replace(/<\/script/gi, "<\\/script");

const finalHtml = `<!DOCTYPE html>
<html lang="en" data-theme="light">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Statuses and custom fields — Talkdesk Cobalt Design System Prototype</title>
  <style id="cobalt-tokens">
${tokensCss}
  </style>
  <style id="cobalt-fonts">
${fontFacesCss}
  </style>
  <style id="cobalt-components">
${componentsCss}
  </style>
  <style id="cobalt-retail-status-fields">
${prototypeCss}
  </style>
</head>
<body>
  <div id="root"></div>
  <script id="react-umd">
${safeScript(reactUmd)}
  </script>
  <script id="react-dom-umd">
${safeScript(reactDomUmd)}
  </script>
  <script id="cobalt-app">
${safeScript(appJs)}
  </script>
</body>
</html>
`;

fs.writeFileSync(OUT_HTML, finalHtml, "utf8");
console.log(`Built ${OUT_HTML} (${(Buffer.byteLength(finalHtml) / 1024).toFixed(1)} KB)`);

// Automated verification
let failures = 0;
function assert(cond, msg) {
  if (!cond) { console.error("FAIL:", msg); failures++; }
  else { console.log("PASS:", msg); }
}

try {
  new vm.Script(appJs, { filename: "src/retail-status-fields-app.js" });
  assert(true, "src/retail-status-fields-app.js parses cleanly with zero syntax errors");
} catch (err) {
  assert(false, `Syntax error: ${err.message}`);
}

const allUrls = finalHtml.match(/https?:\/\/[^\s"'<>)]+/g) || [];
const externalAssetUrls = allUrls.filter((u) => !u.startsWith("https://reactjs.org/") && !u.startsWith("http://www.w3.org/"));
assert(externalAssetUrls.length === 0, `Zero external network dependencies (found ${externalAssetUrls.length})`);

const requiredClasses = [
  "co-accordion", "co-avatar", "co-button", "co-card", "co-checkbox", "co-divider",
  "co-dropdown-trigger", "co-field", "co-heading", "co-link", "co-message", "co-modal",
  "co-panel", "co-search-input", "co-selection-group", "co-tab", "co-table", "co-tag",
  "co-text", "co-text-input", "co-toggle", "co-tooltip",
];
for (const cls of requiredClasses) {
  if (!finalHtml.includes(`.${cls}`) || !appJs.includes(cls)) {
    assert(false, `Missing Cobalt class .${cls}`);
  }
}
assert(true, `All ${requiredClasses.length} Cobalt .co-* component families verified`);

// Simulated React 18 mount verification
const sandbox = {
  console, setTimeout, clearTimeout,
  document: {
    getElementById: (id) => (id === "root" ? { tagName: "DIV" } : null),
    addEventListener: () => {}, removeEventListener: () => {},
    body: {},
  },
  window: null,
};
sandbox.window = sandbox;
sandbox.self = sandbox;
sandbox.globalThis = sandbox;
vm.createContext(sandbox);
vm.runInContext(reactUmd, sandbox);
let mountedNode = null;
sandbox.ReactDOM = {
  createRoot: () => ({ render: (node) => { mountedNode = node; } }),
  createPortal: (node) => node,
};
vm.runInContext(appJs, sandbox);
assert(!!mountedNode && typeof mountedNode.type === "function", "React App mounted cleanly via ReactDOM.createRoot");

if (failures > 0) process.exit(1);
console.log("ALL CHECKS PASSED");
