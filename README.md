# uts-ls

Neovim 可用的 uni-app x `.uts` 语言服务器。基于
`dcloud-ide.hbuilderx-language-services` vsix 中提取的 tsserver 插件，
不修改原插件源码。

## 快速开始

```bash
cd uts-ls

# 首次使用或 runtime/ 不存在时，先解包原始 vsix
scripts/extract.sh /path/to/dcloud-ide.hbuilderx-language-services-latest.vsix

bun install        # 或 npm install
```

在 Neovim 0.11+ 的 `init.lua` 中加入：

```lua
vim.filetype.add({ extension = { uts = "uts" } })

vim.lsp.config("uts-ls", {
  cmd = { "/absolute/path/to/uts-ls/bin/uts-ls" },
  filetypes = { "uts" },
  root_markers = { "manifest.json", "pages.json", "tsconfig.json" },
})
vim.lsp.enable("uts-ls")
```

打开 `.uts` 文件，执行 `:checkhealth lsp`，看到 `uts-ls` 即配置成功。

## 前置要求

- Node.js 或 Bun（启动器优先用 `bun`，找不到时回退到 `node`）。
- Neovim 0.11+（低于 0.11 见“旧版 Neovim”）。
- `uts-ls/node_modules`（通过 npm 或 bun 安装）。
- 如需重新解包：`unzip` 和原始 `.vsix`。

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

`bin/uts-ls` 会自动检测：

- 存在 `bun`：`bun server.js`
- 不存在 `bun`：`node server.js`

`server.js` 内部启动 `typescript-language-server` 时也会沿用当前运行时
（bun 下用 `bun cli.mjs`，node 下用 node），避免 shebang 又切回 node。

## 配置

### Neovim 0.11+

```lua
vim.filetype.add({ extension = { uts = "uts" } })

vim.lsp.config("uts-ls", {
  cmd = { "/absolute/path/to/uts-ls/bin/uts-ls" },
  filetypes = { "uts" },
  root_markers = { "manifest.json", "pages.json", "tsconfig.json" },
})
vim.lsp.enable("uts-ls")
```

说明：

- `cmd` 必须是 `uts-ls/bin/uts-ls` 的绝对路径。
- `root_markers` 用于识别 uni-app x 工程根目录；至少要包含 `manifest.json`。
- 不需要配置 `init_options`。`server.js` 会自动注入：
  - `tsserver.path`：`runtime-ts/lib/tsserver.js`
  - `plugins`：`dcloudio`，位置 `runtime/extension/jsservice/out/tsplugins/node_modules`
  - `hostInfo: "neovim"`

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
vim.filetype.add({ extension = { uts = "uts" } })

vim.api.nvim_create_autocmd("FileType", {
  pattern = "uts",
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

打开一个 uni-app x 工程的 `.uts` 文件后：

```vim
:checkhealth lsp
:lua =vim.lsp.get_clients()
```

应能看到 `uts-ls` 已 attach。

功能验证：

- 光标放在 `uni` 上执行 `K`，应显示 `const uni: Uni`；
- 输入 `uni.` 应出现 API 补全；
- 类型/语法错误会有诊断提示（例如 `2322`、`2304`）。

## 故障排查

1. **没有 attach**
   - 确认 `cmd` 是绝对路径，且文件可执行：`ls -l uts-ls/bin/uts-ls`。
   - 确认依赖已安装：`ls uts-ls/node_modules/.bin/typescript-language-server`。
   - 查看 Neovim 日志：`:messages`、`:checkhealth lsp`。

2. **`runtime` 不存在**
   - 重新解包：
     ```bash
     uts-ls/scripts/extract.sh /path/to/dcloud-ide.hbuilderx-language-services-latest.vsix
     ```

3. **bun 相关**
   - 查看当前会使用哪个运行时：`command -v bun`、`command -v node`。
   - 若 bun 版本与依赖不兼容，可临时把 `bun` 从 `PATH` 移除，启动器会回退到 node。

4. **语义诊断与预期不符**
   - 确认 `runtime-ts/lib/tsserver.js` 未被覆盖；语义诊断依赖其中的
     `setDocument` 与 `uniappx.validate.settings` 补丁。

## `.uvue` 现状（结论）

原始插件本身已经实现了 SFC 拆分，不在 Neovim 侧做：

- `vueservice/out/TsServerVuePlugin.js` 根据 `.uvue` 生成虚拟文件：
  `App.uvue.ts`、`App.uvue.__VLS_template.tsx`、`App.uvue.html`、
  `App.uvue.0.css`、`__VLS_types.ts` 等。
- 通过覆写 `languageServiceHost` 的 `getScriptFileNames`、`getScriptSnapshot`、
  `getScriptVersion`、`getScriptKind`、`fileExists` 把这些虚拟文件接入 tsserver。
- 每个虚拟文件都有 source map，结果通过 `sourceMap.getSourceRange()` 映射回 `.uvue`。
- 模板由 `htmlservice` 处理，样式由 `styleservice` 处理，脚本由 DCloud 定制 TypeScript
  处理；没有独立的 Vue/HTML/CSS server 进程，全部在同一个 tsserver 进程内。

当前 Neovim/TLS 路径能 attach `.uvue`，但诊断和部分位置映射不通。原因不是缺少 SFC 拆分，
而是 tsserver 集成层没有把虚拟文件完整注册成 `ScriptInfo`、纳入 project 生命周期，
导致 `geterr`、`quickinfo` 等请求命中不到嵌入文件。

后续两条路线：

1. **推荐**：复用插件现有拆分，只补 tsserver 侧虚拟文件集成
   （`ScriptInfo` 注册、内容/版本同步、`setDocument` 兼容、诊断触发）。工作量较小。
2. **不推荐**：在 Neovim 客户端自己拆分 SFC、生成虚拟 TS 并做全部位置映射。
   等于重写 `vueservice`，工作量大。

## 已知限制

1. **`.uvue` 诊断/位置映射未完成**。拆分已由插件完成，缺 tsserver 侧虚拟文件集成，
   见上节。
2. **indexservice 未启动**。跨文件索引相关能力可能退化；补全/悬浮不受影响。
3. **需要 Node 或 Bun 运行时**。

## 目录结构

```
uts-ls/
├── bin/uts-ls              # 启动脚本（Neovim 指向它）
├── server.js               # LSP 代理：注入初始化参数后转发给 typescript-language-server
├── runtime-ts/
│   ├── package.json        # 让 typescript-language-server 接受 tsserver.path
│   └── lib/tsserver.js     # 包装 tsserver：补启动参数、修复语义诊断
├── runtime/extension/      # 从 vsix 解出的 DCloud 语言服务（含 builtin-dts）
├── nvim/uts-ls.lua         # Neovim 0.11+ 配置示例
├── scripts/extract.sh      # 重新解包 vsix
└── README.md
```

调用链：

```text
Neovim -> uts-ls/server.js -> typescript-language-server -> tsserver
                                                        -> dcloudio 插件
                                                        -> builtin-dts
```

## 重新解包

```bash
uts-ls/scripts/extract.sh /path/to/dcloud-ide.hbuilderx-language-services-latest.vsix
```

脚本会解出 `runtime/extension`，并修复 Linux 下 `HTMLIndexProcessor.js` 的大小写问题。
