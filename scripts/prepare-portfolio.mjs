// Usage: node scripts/prepare-portfolio.mjs chuco [more keys from lib/work.ts]
// Offline only. FFmpeg never runs on the web server or on the visitor's device.
import { execFileSync } from "node:child_process";
import { copyFileSync, mkdtempSync, rmSync, rmdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { sample, work } from "../lib/work.ts";

const keys = process.argv.slice(2);
if (!keys.length || keys.some((key) => !Object.hasOwn(work, key))) {
  throw new Error(
    "Specify one or more portfolio keys: " + Object.keys(work).join(", "),
  );
}

const local = (url) =>
  fileURLToPath(new URL("../public" + url.split("?")[0], import.meta.url));
const scale = "scale=480:854:flags=lanczos,setsar=1";
function convert(input, options, output) {
  execFileSync(
    "ffmpeg",
    [
      "-nostdin",
      "-v",
      "error",
      "-xerror",
      "-n",
      "-i",
      input,
      "-vf",
      scale,
      ...options.split(" "),
      "-map_metadata",
      "-1",
      output,
    ],
    { stdio: "inherit", windowsHide: true },
  );
}

for (const key of keys) {
  const film = sample(key, "pt");
  const source = local(film.src);
  const dir = mkdtempSync(join(tmpdir(), "baxhen-"));
  const cover = join(dir, "poster.webp");
  const video = join(dir, "mobile.mp4");
  try {
    convert(
      source.replace(/\.mp4$/, ".jpg"),
      "-c:v libwebp -quality 78 -compression_level 6 -frames:v 1",
      cover,
    );
    convert(
      source,
      "-map 0:v:0 -map 0:a:0 -c:v libx264 -preset fast -crf 22 -maxrate 620k -bufsize 510k -g 60 -pix_fmt yuv420p -threads 5 -c:a aac -b:a 80k -ar 44100 -movflags +faststart",
      video,
    );
    copyFileSync(cover, local(film.poster));
    copyFileSync(video, local(film.mobileSrc));
    console.log("Prepared", film.name);
  } finally {
    rmSync(cover, { force: true });
    rmSync(video, { force: true });
    rmdirSync(dir);
  }
}
