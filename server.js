#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const { spawn } = require("child_process");
const { pathToFileURL } = require("url");

const ROOT = __dirname;
const RUNTIME = path.join(ROOT, "runtime", "extension");
const TSSERVER = path.join(ROOT, "runtime-ts", "lib", "tsserver.js");
const TLS = path.join(ROOT, "node_modules", ".bin", "typescript-language-server");
const TLS_SCRIPT = path.join(ROOT, "node_modules", "typescript-language-server", "lib", "cli.mjs");
const PLUGIN_DIR = path.join(RUNTIME, "jsservice", "out", "tsplugins", "node_modules");
const INDEX_SERVER = path.join(RUNTIME, "indexservice", "out", "server", "server.js");

if (!fs.existsSync(PLUGIN_DIR)) {
  process.stderr.write(
    `[uts-ls] DCloud language services not found at ${RUNTIME}\n` +
      `[uts-ls] run ${path.join(ROOT, "scripts", "extract.sh")} to download and extract them\n`
  );
  process.exit(1);
}

// Per-server pipe keeps multiple Neovim instances from sharing one index socket.
const APPDATA_DIR = path.join(ROOT, ".data", "hx");
const INDEX_PIPE = path.join(ROOT, ".data", `index-${process.pid}.sock`);

fs.mkdirSync(path.join(APPDATA_DIR, "HBuilder X", "newIndexDb"), { recursive: true });
fs.mkdirSync(path.join(APPDATA_DIR, "HBuilder X", "indexdb"), { recursive: true });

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

// The index service is a separate LSP endpoint. Its processors are declared by
// each language service package, mirroring the upstream VS Code extension.
function collectIndexProcessors() {
  const result = [];
  const services = [
    "jsservice",
    "styleservice",
    "htmlservice",
    "vueservice",
    "stylusservice",
    "independentIndexer",
  ];
  for (const service of services) {
    const packagePath = path.join(RUNTIME, service, "package.json");
    let packageJson;
    try {
      packageJson = JSON.parse(fs.readFileSync(packagePath, "utf8"));
    } catch {
      continue;
    }
    const processors = packageJson?.contributes?.indexProcessors;
    if (!Array.isArray(processors)) continue;
    for (const processor of processors) {
      if (!processor?.url) continue;
      const url = path.resolve(path.dirname(packagePath), processor.url);
      try {
        if (!fs.statSync(url).isFile()) continue;
      } catch {
        continue;
      }
      result.push({ language: processor.language, url });
    }
  }
  return result;
}

const INDEX_LANGUAGE_IDS = new Set([
  "javascript",
  "javascriptreact",
  "typescript",
  "typescriptreact",
  "uts",
  "uvue",
  "vue",
  "nvue",
  "css",
  "less",
  "scss",
  "sass",
  "stylus",
  "html",
  "htm",
  "json",
]);

const INDEX_EXTENSIONS = new Set([
  ".js",
  ".jsx",
  ".ts",
  ".tsx",
  ".uts",
  ".uvue",
  ".vue",
  ".nvue",
  ".css",
  ".less",
  ".scss",
  ".sass",
  ".styl",
  ".stylus",
  ".html",
  ".htm",
  ".json",
]);

function isIndexableDocument(textDocument) {
  if (!textDocument) return false;
  if (INDEX_LANGUAGE_IDS.has(textDocument.languageId)) return true;
  try {
    return INDEX_EXTENSIONS.has(path.extname(new URL(textDocument.uri).pathname).toLowerCase());
  } catch {
    return false;
  }
}

function normalizeLanguageId(textDocument) {
  if (!textDocument || textDocument.languageId === "uvue") return false;
  try {
    if (!new URL(textDocument.uri).pathname.toLowerCase().endsWith(".uvue")) return false;
  } catch {
    return false;
  }
  // tsserver only generates the Vue virtual files when TLS opens the document
  // through the plugin's uvue mode. Accept vue/uts/typescript clients too.
  textDocument.languageId = "uvue";
  return true;
}

function rootsFromInitialize(params) {
  const roots = [];
  if (Array.isArray(params.workspaceFolders)) {
    for (const folder of params.workspaceFolders) {
      if (folder?.uri) roots.push({ uri: folder.uri, name: folder.name || "" });
    }
  }
  let rootUri = params.rootUri;
  if (!rootUri && params.rootPath) rootUri = pathToFileURL(params.rootPath).href;
  if (rootUri && !roots.some((root) => root.uri === rootUri)) {
    roots.push({ uri: rootUri, name: "" });
  }
  return roots;
}

const index = {
  child: null,
  ready: false,
  initId: 1,
  queue: [],
  roots: new Map(),
};

function indexSend(message) {
  if (!index.child || !index.child.stdin || index.child.stdin.destroyed) return;
  try {
    writeMessage(index.child.stdin, message);
  } catch {
    // The index service is optional; tsserver falls back to disk queries.
  }
}

function indexQueue(message) {
  if (index.ready) {
    indexSend(message);
    return;
  }
  // Keep onboarding documents in order until the index server is initialized.
  if (index.queue.length < 1000) index.queue.push(message);
}

function sendIndexRoots() {
  if (!index.ready || index.roots.size === 0) return;
  if (process.env.UTS_LS_DEBUG) {
    process.stderr.write(`[uts-ls] index roots: ${JSON.stringify(Array.from(index.roots.values()))}\n`);
  }
  indexSend({
    jsonrpc: "2.0",
    method: "workspace/didChangeWorkspaceFolders",
    params: {
      event: {
        added: Array.from(index.roots.values()),
        removed: [],
      },
    },
  });
}

function startIndexService() {
  if (index.child || !fs.existsSync(INDEX_SERVER)) return;
  try {
    fs.rmSync(INDEX_PIPE, { force: true });
  } catch {
    // Stale socket from a previous run.
  }

  let child;
  try {
    child = spawn(process.execPath, [INDEX_SERVER, "--stdio"], {
      cwd: ROOT,
      env: {
        ...process.env,
        APPDATA: APPDATA_DIR,
        UTS_LS_APPDATA: APPDATA_DIR,
        UTS_LS_INDEX_PIPE: INDEX_PIPE,
      },
      stdio: ["pipe", "pipe", "pipe"],
    });
  } catch (error) {
    process.stderr.write(`[uts-ls] failed to start index service: ${error.message}\n`);
    return;
  }

  index.child = child;
  index.ready = false;

  child.on("error", (error) => {
    index.child = null;
    process.stderr.write(`[uts-ls] index service error: ${error.message}\n`);
  });

  child.on("exit", (code) => {
    index.child = null;
    index.ready = false;
    index.queue.length = 0;
    if (code) process.stderr.write(`[uts-ls] index service exited with code ${code}\n`);
  });

  child.stderr.on("data", (chunk) => {
    if (process.env.UTS_LS_DEBUG) process.stderr.write(chunk);
  });
  child.stdin.on("error", () => {});

  child.stdout.on(
    "data",
    createParser((body) => {
      let message;
      try {
        message = JSON.parse(body.toString("utf8"));
      } catch {
        return;
      }
      if (process.env.UTS_LS_DEBUG && message.method && message.id === undefined) {
        process.stderr.write(`[uts-ls] index: ${JSON.stringify(message).slice(0, 300)}\n`);
      }
      if (message.method && message.id !== undefined) {
        // Server-to-client LSP requests: acknowledge without client features.
        let result = null;
        if (message.method === "workspace/configuration") {
          const items = message.params?.items || [{}];
          result = items.map(() => ({}));
        }
        indexSend({ jsonrpc: "2.0", id: message.id, result });
        return;
      }
      if (message.id === index.initId && !message.method) {
        if (message.error) {
          process.stderr.write(`[uts-ls] index service failed to initialize\n`);
          return;
        }
        index.ready = true;
        indexSend({ jsonrpc: "2.0", method: "initialized", params: {} });
        sendIndexRoots();
        for (const queued of index.queue) indexSend(queued);
        index.queue.length = 0;
      }
    })
  );

  indexSend({
    jsonrpc: "2.0",
    id: index.initId,
    method: "initialize",
    params: {
      processId: process.pid,
      rootUri: null,
      capabilities: {
        workspace: { workspaceFolders: true },
      },
      workspaceFolders: [],
      initializationOptions: {
        pipeName: INDEX_PIPE,
        indexProcessors: collectIndexProcessors(),
        configList: {
          "logger.logLevel": "normal",
          "logger.logType": process.env.UTS_LS_DEBUG
            ? ["error", "warn", "info", "log"]
            : ["error"],
        },
        processId: process.pid,
      },
    },
  });
}

function stopIndexService() {
  try {
    fs.rmSync(INDEX_PIPE, { force: true });
  } catch {
    // Already gone.
  }
  if (!index.child) return;
  const child = index.child;
  index.child = null;
  index.ready = false;
  index.queue.length = 0;
  try {
    child.stdin.end();
  } catch {
    // Ignore.
  }
  try {
    child.kill();
  } catch {
    // Ignore.
  }
}

// Start early so the index socket exists before tsserver asks for index data.
startIndexService();

const isBun = Boolean(process.versions.bun);
const childEnv = {
  ...process.env,
  UTS_LS_INDEX_PIPE: INDEX_PIPE,
  UTS_LS_APPDATA: APPDATA_DIR,
};
const child = spawn(
  isBun ? process.execPath : TLS,
  isBun ? [TLS_SCRIPT, "--stdio", "--log-level", "2"] : ["--stdio", "--log-level", "2"],
  {
    cwd: ROOT,
    env: childEnv,
    stdio: ["pipe", "pipe", "pipe"],
  }
);

child.on("error", (error) => {
  stopIndexService();
  process.stderr.write(`[uts-ls] failed to start typescript-language-server: ${error.message}\n`);
  process.exit(1);
});

child.on("exit", (code, signal) => {
  stopIndexService();
  process.exit(code === null ? (signal ? 1 : 0) : code);
});

child.stderr.on("data", (chunk) => process.stderr.write(chunk));
child.stdin.on("error", () => {});

function forwardToIndex(message) {
  const method = message.method;
  if (!method || message.id !== undefined) return;
  if (method === "textDocument/didOpen" || method === "textDocument/didChange" || method === "textDocument/didClose") {
    if (isIndexableDocument(message.params?.textDocument)) indexQueue(message);
    return;
  }
  if (method === "workspace/didChangeWorkspaceFolders") {
    const event = message.params?.event;
    if (!event) return;
    const added = [];
    for (const folder of event.added || []) {
      if (!folder?.uri || index.roots.has(folder.uri)) continue;
      index.roots.set(folder.uri, folder);
      added.push(folder);
    }
    const removed = [];
    for (const folder of event.removed || []) {
      if (!folder?.uri) continue;
      index.roots.delete(folder.uri);
      removed.push(folder);
    }
    if (index.ready && (added.length || removed.length)) {
      indexSend({
        jsonrpc: "2.0",
        method: "workspace/didChangeWorkspaceFolders",
        params: { event: { added, removed } },
      });
    }
    return;
  }
  if (method === "workspace/didChangeWatchedFiles") {
    indexQueue(message);
  }
}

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
      for (const root of rootsFromInitialize(params)) {
        if (!index.roots.has(root.uri)) index.roots.set(root.uri, root);
      }
      if (index.ready) sendIndexRoots();
      body = Buffer.from(JSON.stringify(message));
    } else {
      if (
        message.method === "textDocument/didOpen" &&
        normalizeLanguageId(message.params?.textDocument)
      ) {
        body = Buffer.from(JSON.stringify(message));
      }
      forwardToIndex(message);
    }
    writeMessage(child.stdin, body);
  })
);

process.stdin.on("end", () => child.stdin.end());
process.stdin.on("error", () => child.stdin.end());

child.stdout.on("data", createParser((body) => writeMessage(process.stdout, body)));

for (const signal of ["SIGINT", "SIGTERM", "SIGHUP"]) {
  process.on(signal, () => {
    stopIndexService();
    if (!child.killed) child.kill(signal);
  });
}

process.on("exit", stopIndexService);
