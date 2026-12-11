# uts-ls

Neovim 可用的 uni-app x `.uts` / `.uvue` 语言服务器，并为
`manifest.json` / `pages.json` / `tsconfig.json` / `package.json`
提供补全、悬浮和诊断。基于 HBuilderV 内置的
`hbuilderx-language-services`，不修改原插件源码。

## 快速开始

```bash
cd uts-ls

bun install          # 或 npm install
```

`runtime/` 已随仓库提供，克隆后即可使用。当前 `runtime/extension` 取自
HBuilderV 5.39 内置的 `hbuilderx-language-services`，比 Open VSX 发布的
4.87.0 新。

如需从 Open VSX 更新 DCloud 语言服务：

```bash
scripts/extract.sh   # 下载并解包 Open VSX 版本，可能覆盖为较旧版本
```

在 Neovim 0.11+ 的 `init.lua` 中加入：

```lua
vim.filetype.add({ extension = { uts = "uts", uvue = "uvue" } })

vim.lsp.config("uts-ls", {
  cmd = { "/absolute/path/to/uts-ls/bin/uts-ls" },
  filetypes = { "uts", "uvue" },
  root_markers = { "manifest.json", "pages.json", "tsconfig.json" },
})

vim.lsp.config("uts-ls-json", {
  cmd = { "/absolute/path/to/uts-ls/bin/uts-ls-json" },
  filetypes = { "json", "jsonc" },
  root_markers = { "manifest.json", "pages.json", "tsconfig.json" },
  workspace_required = true,
})

vim.lsp.enable({ "uts-ls", "uts-ls-json" })
```

打开 `.uts` / `.uvue` 或工程内的 JSON 文件，执行 `:checkhealth lsp`，看到
`uts-ls`、`uts-ls-json` 即配置成功。

## 前置要求

- Node.js 或 Bun（启动器优先用 `bun`，找不到时回退到 `node`）。
- Neovim 0.11+（低于 0.11 见“旧版 Neovim”）。
- `uts-ls/node_modules`（通过 npm 或 bun 安装）。
- `runtime/` 已内置；更新时才需要 `unzip` 和 `curl`/`wget`。

## 安装

### 使用 npm

```bash
cd uts-ls
npm install
```

### 使用 bun

```bash
cd uts-ls
bun install
```

或显式安装依赖：

```bash
bun add typescript-language-server@6.1.0 typescript@5.2.2
```

`bun install` 会读取 `package.json` 并生成 `bun.lock`，不需要再执行 npm。

### 运行环境选择

`bin/uts-ls` 和 `bin/uts-ls-json` 是 Node 启动器：

- `PATH` 中有 `bun`：用 `bun` 启动 `server.js` / `json-server.js`
- 否则用当前 `node`

`server.js` 启动 `typescript-language-server` 时统一使用当前运行时和
`lib/cli.mjs`，不再依赖 `node_modules/.bin` 的 shell shim。

Windows 下 `bin/uts-ls` 没有扩展名，Neovim 配置应使用：

```lua
cmd = { "node", [[C:\path\to\uts-ls\bin\uts-ls]] }
```

`bin/uts-ls-json` 同理。`scripts/extract.sh` 是 bash 脚本，Windows 直接使用
仓库内置的 `runtime/` 即可。

## 配置

### Neovim 0.11+

```lua
vim.filetype.add({ extension = { uts = "uts", uvue = "uvue" } })

vim.lsp.config("uts-ls", {
  cmd = { "/absolute/path/to/uts-ls/bin/uts-ls" },
  filetypes = { "uts", "uvue" },
  root_markers = { "manifest.json", "pages.json", "tsconfig.json" },
})

vim.lsp.config("uts-ls-json", {
  cmd = { "/absolute/path/to/uts-ls/bin/uts-ls-json" },
  filetypes = { "json", "jsonc" },
  root_markers = { "manifest.json", "pages.json", "tsconfig.json" },
  workspace_required = true,
})

vim.lsp.enable({ "uts-ls", "uts-ls-json" })
```

说明：

- `cmd` 必须是 `uts-ls/bin/uts-ls` 的绝对路径。
- `filetypes` 必须同时包含 `uts` 和 `uvue`，否则 `.uvue` 不会 attach。
- `root_markers` 用于识别 uni-app x 工程根目录；至少要包含 `manifest.json`。
- 不需要配置 `init_options`。`server.js` 会自动注入：
  - `tsserver.path`：`runtime-ts/lib/tsserver.js`
  - `plugins`：`dcloudio`，位置 `runtime/extension/jsservice/out/tsplugins/node_modules`
  - `hostInfo: "neovim"`
  - 启动独立的 `indexservice`，并注入 `pipeName` 和索引处理器。
- `uts-ls-json` 独立启动 `runtime/extension/jsonservice`，为
  `manifest.json`、`pages.json`、`tsconfig.json`、`package.json` 提供补全、
  悬浮和诊断；`tsconfig.json` 使用 `schemas/tsconfig.schema.json`。
  如果同时启用了 `jsonls`，建议只保留一个处理这些文件。

### 使用自带配置

仓库提供了 `nvim/uts-ls.lua`。将其复制到 `~/.config/nvim/lua/uts-ls.lua`，
再在 `init.lua` 中：

```lua
require("uts-ls")
```

并通过环境变量指定安装目录：

```bash
export UTS_LS_ROOT=/home/you/path/to/uts-ls
```

如果没有设置 `UTS_LS_ROOT`，默认使用 `~/uts-ls`。

### 旧版 Neovim（< 0.11）

```lua
vim.filetype.add({ extension = { uts = "uts", uvue = "uvue" } })

vim.api.nvim_create_autocmd("FileType", {
  pattern = { "uts", "uvue" },
  callback = function()
    vim.lsp.start({
      name = "uts-ls",
      cmd = { "/absolute/path/to/uts-ls/bin/uts-ls" },
      root_dir = vim.fn.getcwd(),
    })
  end,
})
```

## 运行与验证

`uts-ls/bin/uts-ls` 是一个通过 stdio 通信的 LSP 服务器，由 Neovim 自动启动，
不需要手动常驻。

打开一个 uni-app x 工程的 `.uts` 或 `.uvue` 文件后：

```vim
:checkhealth lsp
:lua =vim.lsp.get_clients()
```

应能看到 `uts-ls` 已 attach。

功能验证：

- 光标放在 `uni` 上执行 `K`，应显示 `const uni: Uni`；
- 输入 `uni.` 应出现 API 补全；
- 类型/语法错误会有诊断提示（例如 `2322`、`2304`）；
- `.uvue` 中模板、`<script>`、样式的诊断/跳转会映射回原文件位置；
- 多文件工程首次打开后会异步建立索引，跨文件能力随后可用。

## 故障排查

1. **没有 attach**
   - 确认 `cmd` 是绝对路径，且文件可执行：`ls -l uts-ls/bin/uts-ls`。
   - 确认依赖已安装：`ls uts-ls/node_modules/.bin/typescript-language-server`。
   - `.uvue` 需要 `filetype=uvue`，且 `filetypes` 中包含 `uvue`。
   - 查看 Neovim 日志：`:messages`、`:checkhealth lsp`。

2. **`runtime` 不存在**
   - 重新下载并解包：
     ```bash
     uts-ls/scripts/extract.sh
     ```
   - 离线时可传入本地 vsix 路径。

3. **bun 相关**
   - 查看当前会使用哪个运行时：`command -v bun`、`command -v node`。
   - 若 bun 版本与依赖不兼容，可临时把 `bun` 从 `PATH` 移除，启动器会回退到 node。

4. **语义诊断与预期不符**
   - 确认 `runtime-ts/lib/tsserver.js` 未被覆盖；语义诊断依赖其中的
     `setDocument`、索引参数与 `uniappx.validate.settings` 补丁。

5. **跨文件索引不工作**
   - `server.js` 会为每个 LSP 实例启动一个 `indexservice`，socket 位于
     `.data/index-<pid>.sock`；进程退出后自动清理。
   - 用 `UTS_LS_DEBUG=1` 启动可在 stderr 看到索引服务的初始化与查询日志。

## `.uvue` 支持方式

原始插件本身已经实现了 SFC 拆分，Neovim 侧不重复实现：

- `vueservice/out/TsServerVuePlugin.js` 根据 `.uvue` 生成虚拟文件：
  `App.uvue.ts`、`App.uvue.__VLS_template.tsx`、`App.uvue.html`、
  `App.uvue.0.css`、`__VLS_types.ts` 等。
- 通过覆写 `languageServiceHost` 的 `getScriptFileNames`、`getScriptSnapshot`、
  `getScriptVersion`、`getScriptKind`、`fileExists` 把这些虚拟文件接入 tsserver。
- 每个虚拟文件都有 source map，结果通过 `sourceMap.getSourceRange()` 映射回 `.uvue`。
- 模板由 `htmlservice` 处理，样式由 `styleservice` 处理，脚本由 DCloud 定制 TypeScript
  处理；没有独立的 Vue/HTML/CSS server 进程，全部在同一个 tsserver 进程内。

客户端把 `.uvue` 以 `languageId=uvue` 打开后，TLS 会把这些虚拟文件纳入 tsserver
的 project，`geterr`、`quickinfo`、`definition` 等请求命中嵌入文件，结果再映射回
源文件。因此 `.uvue` 的诊断、悬浮、跳转和补全与 `.uts` 一样可用。客户端需要把
`.uvue` 纳入 LSP 的 `filetypes`（示例配置已包含）；即使客户端发送的 languageId 是
`uts`、`vue` 或 `typescript`，`server.js` 也会归一化为 `uvue`。

## 索引服务

`server.js` 会为每个 LSP 实例启动一个 `indexservice`：

- 每个实例使用独立的 `.data/index-<pid>.sock`，避免多个 Neovim 窗口互相抢占。
- `runtime-ts/lib/tsserver.js` 通过 `--indexServerPipeName` 注入同一路径；
  syntax server 标记为 `syntax`（走磁盘回退），semantic server 标记为 `main`
  并连接索引服务。
- 工程根目录来自 `initialize` 的 `workspaceFolders` / `rootUri`；启动后扫描工程，
  并同步 `didOpen`、`didChange`、`didClose` 和工作区变更。
- 索引数据先保存在内存，按上游逻辑定期落盘到
  `.data/hx/HBuilder X/newIndexDb`。

## 已知限制

1. **需要 Node 或 Bun 运行时**。
2. **首次索引是异步的**。大型工程刚打开时，跨文件能力可能短暂缺失，索引完成后恢复。
3. **索引进程随 LSP 实例生命周期结束**。下次启动会重新扫描；已落盘的数据会被复用。

## 目录结构

```
uts-ls/
├── bin/uts-ls              # UTS/UVUE 启动脚本（Neovim 指向它）
├── bin/uts-ls-json         # JSON 启动脚本
├── server.js               # UTS/UVUE LSP 代理：注入参数、启动 indexservice
├── json-server.js          # JSON LSP 代理：注入 manifest/pages/tsconfig/package schema
├── schemas/
│   └── tsconfig.schema.json
├── runtime-ts/
│   ├── package.json        # 让 typescript-language-server 接受 tsserver.path
│   └── lib/tsserver.js     # 包装 tsserver：补索引参数、修复语义诊断
├── runtime/extension/      # HBuilderV 内置的 DCloud 语言服务（含 jsonservice）
├── nvim/uts-ls.lua         # Neovim 0.11+ 配置示例
├── scripts/extract.sh      # 重新解包 vsix
└── README.md
```

调用链：

```text
Neovim -> uts-ls/server.js -> typescript-language-server -> tsserver
                                                        -> dcloudio 插件
                                                        -> builtin-dts
                     \-> indexservice <--- unix socket --- tsserver

Neovim -> uts-ls/json-server.js -> runtime/extension/jsonservice
```

## 重新解包

```bash
uts-ls/scripts/extract.sh                  # 自动下载最新版
uts-ls/scripts/extract.sh /path/to.vsix    # 或使用本地 vsix
uts-ls/scripts/extract.sh https://...vsix  # 或指定下载 URL
```

不传参数时优先使用仓库同级的 `dcloud-ide.hbuilderx-language-services-latest.vsix`，
不存在则从 Open VSX 下载。脚本会解出 `runtime/extension`，并修复 Linux 下
`HTMLIndexProcessor.js` 的大小写问题。
