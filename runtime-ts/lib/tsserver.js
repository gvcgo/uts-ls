#!/usr/bin/env node
"use strict";

const path = require("path");

const ROOT = path.resolve(__dirname, "..", "..");
const RUNTIME = path.join(ROOT, "runtime", "extension");
const REAL_TSSERVER = path.join(RUNTIME, "node_modules", "typescript", "lib", "tsserver.js");

// The DCloud plugin registers builtin .d.ts files with lower-cased paths in some
// places. On case-sensitive filesystems tsserver has no ScriptInfo for those
// paths; its assert in setDocument() aborts program construction, which makes
// getSemanticDiagnostics() return an empty array. Skipping the cache write is
// safe: it only costs reparsing those declarations.
const ts = require(path.join(RUNTIME, "node_modules", "typescript", "lib", "tsserverlibrary.js"));
const projectService = ts.server.ProjectService.prototype;
const originalSetDocument = projectService.setDocument;
projectService.setDocument = function (key, filePath, sourceFile) {
  if (!this.getScriptInfoForPath(filePath)) return;
  return originalSetDocument.call(this, key, filePath, sourceFile);
};

// HBuilderX enables UTS_SEMANTIC for APP-ANDROID by default; the library defaults
// do not. Without the preference the dcloudio plugin short-circuits semantic
// diagnostics to an empty array. These are the HBuilderX client defaults.
const TYPE_CHECK_KEY = "@workspace/uniappx.validate.settings";
const TYPE_CHECK_DEFAULTS = {
  "APP-ANDROID": 63,
  "APP-IOS": 61,
  "APP-HARMONY": 29,
  WEB: 29,
  "MP-WEIXIN": 29,
};
const originalGetHostPreferences = projectService.getHostPreferences;
projectService.getHostPreferences = function () {
  const preferences = originalGetHostPreferences.call(this) || {};
  if (!preferences[TYPE_CHECK_KEY]) preferences[TYPE_CHECK_KEY] = TYPE_CHECK_DEFAULTS;
  return preferences;
};

process.argv.push(
  "--indexServerPipeName", process.env.UTS_LS_INDEX_PIPE || path.join(ROOT, ".data", "index.sock"),
  "--indexServerType", "main",
  "--vscodeEnvAppData", process.env.UTS_LS_APPDATA || path.join(ROOT, ".data", "hx"),
  "--appVersion", "4.87.0",
  "--clientProcessId", String(process.ppid)
);

require(REAL_TSSERVER);
