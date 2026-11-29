import { defineConfig } from 'vite-plus'

export default defineConfig({
  staged: {
    '*.{ts,vue}': 'eslint --fix',
    '*.{ts,vue,md,json}': 'oxfmt --write',
  },
})
