// Refreshes the site's copy of the app's content before `dev` and `build`:
//   - the 50 motion widgets (widgets.json + each widget's markup.html and style.css)
//     from ../design/motion-widgets → data/motion-widgets
//   - the wallpaper thumbnails (540×1200 `wpt_*.webp`) from ../app/src/main/res/drawable-nodpi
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
    if (!m) continue;
    total++;
    copied += copyIfNewer(path.join(wpSrc, file), path.join(wpOut, `${m[1]}.webp`));
  }
  console.log(`sync: ${total} wallpaper thumbnails from the app (${copied} updated)`);
} else {
  console.log("sync: app wallpapers not found next to the site; using public/wallpapers as committed");
}
