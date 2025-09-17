import path from "node:path";
import fs from "node:fs";

clearDist();

function clearDist() {
  const distDir = path.resolve("dist");
  if (fs.existsSync(distDir)) {
    fs.rmSync(distDir, { recursive: true, force: true });
  }
}
