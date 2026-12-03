#!/usr/bin/env node
"use strict";

const path = require("path");

const ROOT = path.resolve(__dirname, "..", "..");
const RUNTIME = path.join(ROOT, "runtime", "extension");
const REAL_TSSERVER = path.join(RUNTIME, "node_modules", "typescript", "lib", "tsserver.js");

process.argv.push(
  "--indexServerPipeName", process.env.UTS_LS_INDEX_PIPE || path.join(ROOT, ".data", "index.sock"),
  "--indexServerType", "main",
  "--vscodeEnvAppData", process.env.UTS_LS_APPDATA || path.join(ROOT, ".data", "hx"),
  "--appVersion", "4.87.0",
  "--clientProcessId", String(process.ppid)
);

require(REAL_TSSERVER);
