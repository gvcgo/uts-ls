-- Neovim 0.11+ configuration for uts-ls.
-- Adjust UTS_LS_ROOT to the absolute path of the uts-ls directory.

local UTS_LS_ROOT = vim.env.UTS_LS_ROOT or vim.fn.expand("~/uts-ls")

vim.filetype.add({
  extension = {
    uts = "uts",
    uvue = "uvue",
  },
})

local function launcher(name)
  local script = UTS_LS_ROOT .. "/bin/" .. name
  if vim.fn.has("win32") == 1 then
    return { "node", script }
  end
  return { script }
end

vim.lsp.config("uts-ls", {
  cmd = launcher("uts-ls"),
  filetypes = { "uts", "uvue" },
  root_markers = { "manifest.json", "pages.json", "tsconfig.json" },
})

vim.lsp.config("uts-ls-json", {
  cmd = launcher("uts-ls-json"),
  filetypes = { "json", "jsonc" },
  root_markers = { "manifest.json", "pages.json", "tsconfig.json" },
  workspace_required = true,
})

vim.lsp.enable({ "uts-ls", "uts-ls-json" })
