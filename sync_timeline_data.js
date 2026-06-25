const fs = require("fs");
const path = require("path");

const root = __dirname;
const jsonPattern = /^timeline-daw-(\d{4}-\d{2}-\d{2})\.json$/;
const jsonFiles = fs.readdirSync(root)
  .filter((name) => jsonPattern.test(name))
  .sort((a, b) => b.localeCompare(a));

if (!jsonFiles.length) {
  throw new Error("Nie znaleziono plikow timeline-daw-RRRR-MM-DD.json");
}

const files = {};
for (const name of jsonFiles) {
  const data = JSON.parse(fs.readFileSync(path.join(root, name), "utf8"));
  data.sourceName = name;
  files[name] = data;
}

const defaultFile = jsonFiles[0];
const latestState = files[defaultFile];
const library = { defaultFile, files };
const librarySource = [
  "// Wygenerowano przez sync_timeline_data.js. Nie edytuj recznie.",
  `window.CYBERCITY_TIMELINE_LIBRARY = ${JSON.stringify(library, null, 2)};`,
  ""
].join("\n");
fs.writeFileSync(path.join(root, "timeline-data-library.js"), librarySource, "utf8");

const htmlPath = path.join(root, "timeline_daw_editor.html");
let html = fs.readFileSync(htmlPath, "utf8");
const embeddedJson = JSON.stringify(latestState, null, 2).replace(/<\/script/gi, "<\\/script");
const seedPattern = /(<script id="seed-state" type="application\/json">\s*)[\s\S]*?(\s*<\/script>)/;
if (!seedPattern.test(html)) {
  throw new Error("Nie znaleziono bloku seed-state w timeline_daw_editor.html");
}
html = html.replace(seedPattern, `$1${embeddedJson}$2`);
fs.writeFileSync(htmlPath, html, "utf8");

const dateToken = defaultFile.match(jsonPattern)[1];
const target = `timeline_daw_editor.html?v=${dateToken}-saved-json&data=${encodeURIComponent(defaultFile)}`;
const indexPath = path.join(root, "index.html");
let index = fs.readFileSync(indexPath, "utf8");
index = index.replace(/timeline_daw_editor\.html\?v=[^"'<>]+/g, target.replace(/&/g, "&amp;"));
fs.writeFileSync(indexPath, index, "utf8");

console.log(`Domyslny JSON: ${defaultFile}`);
console.log(`Dostepne JSON-y: ${jsonFiles.join(", ")}`);
