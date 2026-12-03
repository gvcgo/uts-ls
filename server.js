#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const { spawn } = require("child_process");

const ROOT = __dirname;
const RUNTIME = path.join(ROOT, "runtime", "extension");
const TSSERVER = path.join(ROOT, "runtime-ts", "lib", "tsserver.js");
const TLS = path.join(ROOT, "node_modules", ".bin", "typescript-language-server");
const TLS_SCRIPT = path.join(ROOT, "node_modules", "typescript-language-server", "lib", "cli.mjs");
const PLUGIN_DIR = path.join(RUNTIME, "jsservice", "out", "tsplugins", "node_modules");

fs.mkdirSync(path.join(ROOT, ".data", "hx", "HBuilder X", "newIndexDb"), { recursive: true });

const DEFAULT_INIT_OPTIONS = {
  hostInfo: "neovim",
  tsserver: { path: TSSERVER },
  plugins: [
    {
      name: "dcloudio",
      location: PLUGIN_DIR,
      languages: ["uts", "uvue"],
    },
  ],
  disableAutomaticTypingAcquisition: true,
};

function merge(base, override) {
  if (Array.isArray(base) || Array.isArray(override)) {
    return override === undefined ? base : override;
  }
  if (base && override && typeof base === "object" && typeof override === "object") {
    const result = { ...base };
    for (const key of Object.keys(override)) {
      result[key] = merge(base[key], override[key]);
    }
    return result;
  }
  return override === undefined ? base : override;
}

function createParser(onMessage) {
  let buffer = Buffer.alloc(0);
  return (chunk) => {
    buffer = Buffer.concat([buffer, chunk]);
    for (;;) {
      const headerEnd = buffer.indexOf("\r\n\r\n");
      if (headerEnd < 0) return;
      const header = buffer.subarray(0, headerEnd).toString("ascii");
      const match = /content-length:\s*(\d+)/i.exec(header);
      if (!match) {
        buffer = buffer.subarray(headerEnd + 4);
        continue;
      }
      const length = Number(match[1]);
      const bodyStart = headerEnd + 4;
      if (buffer.length < bodyStart + length) return;
      const body = buffer.subarray(bodyStart, bodyStart + length);
      buffer = buffer.subarray(bodyStart + length);
      onMessage(body);
    }
  };
}

function writeMessage(stream, body) {
  if (!Buffer.isBuffer(body)) body = Buffer.from(JSON.stringify(body));
  stream.write(`Content-Length: ${body.length}\r\n\r\n`);
  stream.write(body);
}

const isBun = Boolean(process.versions.bun);
const child = spawn(
  isBun ? process.execPath : TLS,
  isBun ? [TLS_SCRIPT, "--stdio", "--log-level", "2"] : ["--stdio", "--log-level", "2"],
  {
    cwd: ROOT,
    env: process.env,
    stdio: ["pipe", "pipe", "pipe"],
  }
);

child.on("error", (error) => {
  process.stderr.write(`[uts-ls] failed to start typescript-language-server: ${error.message}\n`);
  process.exit(1);
});

child.on("exit", (code, signal) => {
  process.exit(code === null ? (signal ? 1 : 0) : code);
});

child.stderr.on("data", (chunk) => process.stderr.write(chunk));
child.stdin.on("error", () => {});

process.stdin.on(
  "data",
  createParser((body) => {
    let message;
    try {
      message = JSON.parse(body.toString("utf8"));
    } catch {
      return;
    }
    if (message.method === "initialize" && message.id !== undefined) {
      const params = message.params || (message.params = {});
      params.initializationOptions = merge(DEFAULT_INIT_OPTIONS, params.initializationOptions);
      body = Buffer.from(JSON.stringify(message));
    }
    writeMessage(child.stdin, body);
  })
);

process.stdin.on("end", () => child.stdin.end());
process.stdin.on("error", () => child.stdin.end());

child.stdout.on("data", createParser((body) => writeMessage(process.stdout, body)));

for (const signal of ["SIGINT", "SIGTERM", "SIGHUP"]) {
  process.on(signal, () => {
    if (!child.killed) child.kill(signal);
  });
}
