"use strict";

const fs = require("fs");
const path = require("path");
const { spawn } = require("child_process");

const ROOT = path.resolve(__dirname, "..");

function findBun() {
  const exts = process.platform === "win32" ? [".exe", ".cmd", ".bat", ""] : [""];
  for (const dir of (process.env.PATH || "").split(path.delimiter)) {
    if (!dir) continue;
    for (const ext of exts) {
      const candidate = path.join(dir, `bun${ext}`);
      if (fs.existsSync(candidate)) return candidate;
    }
  }
  return null;
}

module.exports = function launch(script) {
  const target = path.join(ROOT, script);
  if (!process.versions.bun) {
    const bun = findBun();
    if (bun) {
      const child = spawn(bun, [target, ...process.argv.slice(2)], { stdio: "inherit" });
      for (const signal of ["SIGINT", "SIGTERM", "SIGHUP"]) {
        process.on(signal, () => child.kill(signal));
      }
      child.on("exit", (code, signal) => {
        process.exit(code === null ? (signal ? 1 : 0) : code);
      });
      return;
    }
  }
  require(target);
};
