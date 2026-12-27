// Refreshes the site's copy of the app's content before `dev` and `build`:
//   - the list of what the V2 app really ships (../app-v2's MotionDesigns.kt and Wallpapers.kt)
//     → data/app.json. The site shows and counts only these.
//   - the 50 motion widgets (widgets.json + each widget's markup.html and style.css)
//     from ../design/motion-widgets → data/motion-widgets
//   - those wallpapers' thumbnails (540×1200 `wpt_*.webp`) from ../app/src/main/res/drawable-nodpi
//     → public/wallpapers
// The copies are committed, so the site also builds on its own (its own repo, Cloudflare Pages).
// When the Android repo isn't next to it, this keeps the committed copies and says so.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const site = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const repo = path.resolve(site, "..");

function copyIfNewer(from, to) {
  if (fs.existsSync(to) && fs.statSync(to).mtimeMs >= fs.statSync(from).mtimeMs) return 0;
  fs.mkdirSync(path.dirname(to), { recursive: true });
  fs.copyFileSync(from, to);
  return 1;
}

// What the app ships: widget numbers and wallpaper ids → data/app.json
const appOut = path.join(site, "data", "app.json");
const kotlin = path.join(repo, "app-v2", "src", "main", "kotlin", "com", "hundredwidgets", "v2");
const designs = path.join(kotlin, "widget", "MotionDesigns.kt");
const walls = path.join(kotlin, "data", "Wallpapers.kt");
if (fs.existsSync(designs) && fs.existsSync(walls)) {
  const all = (file, re) => [...new Set([...fs.readFileSync(file, "utf8").matchAll(re)].map((m) => m[1]))].sort();
  const app = {
    widgets: all(designs, /MotionDesign\("motion\.\w+", "(\d+)"/g),
    wallpapers: all(walls, /R\.drawable\.wpt_(\w+)/g),
  };
  if (!app.widgets.length || !app.wallpapers.length) throw new Error("sync: found no widgets or wallpapers in app-v2; has its code moved?");
  const json = JSON.stringify(app, null, 2) + "\n";
  if (!fs.existsSync(appOut) || fs.readFileSync(appOut, "utf8").replace(/\r\n/g, "\n") !== json) fs.writeFileSync(appOut, json);
} else {
  console.log("sync: app-v2 not found next to the site; using data/app.json as committed");
}
const app = JSON.parse(fs.readFileSync(appOut, "utf8"));
console.log(`sync: the app ships ${app.widgets.length} widgets and ${app.wallpapers.length} wallpapers`);

// Motion widgets
const motionSrc = path.join(repo, "design", "motion-widgets");
const motionOut = path.join(site, "data", "motion-widgets");
if (fs.existsSync(path.join(motionSrc, "widgets.json"))) {
  let copied = copyIfNewer(path.join(motionSrc, "widgets.json"), path.join(motionOut, "widgets.json"));
  const ids = fs.readdirSync(path.join(motionSrc, "widgets"));
  for (const id of ids) {
    for (const f of ["markup.html", "style.css"]) {
      copied += copyIfNewer(path.join(motionSrc, "widgets", id, f), path.join(motionOut, "widgets", id, f));
    }
  }
  console.log(`sync: ${ids.length} motion widgets from design/motion-widgets (${copied} files updated)`);
} else {
  console.log("sync: design/motion-widgets not found next to the site; using data/motion-widgets as committed");
}

// Wallpaper thumbnails
const wpSrc = path.join(repo, "app", "src", "main", "res", "drawable-nodpi");
const wpOut = path.join(site, "public", "wallpapers");
if (fs.existsSync(wpSrc)) {
  let total = 0;
  let copied = 0;
  for (const file of fs.readdirSync(wpSrc)) {
    const m = /^wpt_(.+)\.webp$/.exec(file);
    if (!m || !app.wallpapers.includes(m[1])) continue;
    total++;
    copied += copyIfNewer(path.join(wpSrc, file), path.join(wpOut, `${m[1]}.webp`));
  }
  console.log(`sync: ${total} wallpaper thumbnails from the app (${copied} updated)`);
} else {
  console.log("sync: app wallpapers not found next to the site; using public/wallpapers as committed");
}
