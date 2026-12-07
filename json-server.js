#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const { spawn } = require("child_process");

const ROOT = __dirname;
const RUNTIME = path.join(ROOT, "runtime", "extension");
const JSON_SERVER = path.join(RUNTIME, "jsonservice", "out", "server", "server.js");
const SCHEMA_DIR = path.join(RUNTIME, "jsonservice", "out", "schemas");
const TSCONFIG_SCHEMA = path.join(ROOT, "schemas", "tsconfig.schema.json");

if (!fs.existsSync(JSON_SERVER)) {
  process.stderr.write(
    `[uts-ls-json] DCloud JSON service not found at ${JSON_SERVER}\n` +
      `[uts-ls-json] the vendored HBuilderV runtime is required for JSON support\n`
  );
  process.exit(1);
}

function schema(name) {
  try {
    return require(path.join(SCHEMA_DIR, name));
  } catch {
    return {};
  }
}

// Mirrors hbuilderx-language-services/jsonservice/out/extension.js.
function buildSchemas() {
  const { HXProjectKind } = require(path.join(RUNTIME, "core"));
  const packageSchema = schema("packageSchema");
  const pagesSchema = schema("pagesSchema");
  const pagesSchemaUniAppx = schema("pagesSchemaUniAppx");
  const manifestApp = schema("manifestApp");
  const manifestUniApp = schema("manifestUniApp");
  const manifestUniAppx = schema("manifestUniAppx");
  const schemaSchema = schema("schemaSchema");

  const result = [
    { uri: "schemaservice://package-schema", fileMatch: ["package.json"], schema: packageSchema.PackageSchema },
    { uri: "schemaservice://pages-schema", fileMatch: ["pages.json"], schema: pagesSchema.PagesSchema, matchOptions: { isUniAppX: false } },
    { uri: "schemaservice://pages-schema-uniappx", fileMatch: ["pages.json"], schema: pagesSchemaUniAppx.getPagesSchemaUniAppx?.(), matchOptions: { isUniAppX: true } },
    { uri: "schemaservice://schema-schema", fileMatch: ["*.schema.json"], schema: schemaSchema.SchemaJsonSchema },
    { uri: "schemaservice://manifest-app", fileMatch: ["manifest.json"], schema: manifestApp.getManifestApp?.(), matchOptions: { projectType: HXProjectKind.App } },
    { uri: "schemaservice://manifest-uniapp", fileMatch: ["manifest.json"], schema: manifestUniApp.getManifestUniApp?.(), matchOptions: { projectType: HXProjectKind.UniApp, isUniAppX: false } },
    { uri: "schemaservice://manifest-uniappx", fileMatch: ["manifest.json"], schema: manifestUniAppx.getManifestUniAppx?.(), matchOptions: { projectType: HXProjectKind.UniApp, isUniAppX: true } },
  ];

  if (fs.existsSync(TSCONFIG_SCHEMA)) {
    result.push({
      uri: "uts-ls://tsconfig",
      fileMatch: ["tsconfig.json", "tsconfig.*.json", "tsconfig-*.json"],
      schema: require(TSCONFIG_SCHEMA),
    });
  }
  return result.filter((item) => item.schema);
}

const schemas = buildSchemas();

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

const child = spawn(process.execPath, [JSON_SERVER, "--stdio"], {
  cwd: ROOT,
  env: process.env,
  stdio: ["pipe", "pipe", "pipe"],
});

child.on("error", (error) => {
  process.stderr.write(`[uts-ls-json] failed to start JSON service: ${error.message}\n`);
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
      const options = params.initializationOptions || (params.initializationOptions = {});
      if (!Array.isArray(options.schemas)) options.schemas = schemas;
      if (options.disableFormatting === undefined) options.disableFormatting = true;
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
