-- Neovim 0.11+ configuration for uts-ls.
-- Adjust UTS_LS_ROOT to the absolute path of the uts-ls directory.

local UTS_LS_ROOT = vim.env.UTS_LS_ROOT or vim.fn.expand("~/uts-ls")

vim.filetype.add({
  extension = {
    uts = "uts",
    uvue = "uvue",
  },
})

vim.lsp.config("uts-ls", {
  cmd = { UTS_LS_ROOT .. "/bin/uts-ls" },
  filetypes = { "uts", "uvue" },
  root_markers = { "manifest.json", "pages.json", "tsconfig.json" },
})

vim.lsp.enable("uts-ls")
