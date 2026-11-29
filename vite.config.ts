import { defineConfig } from 'vite-plus'

export default defineConfig({
  // run serially so oxfmt (the format:check source of truth) always writes last
  staged: {
    '*.{ts,vue}': ['eslint --fix', 'oxfmt --write'],
    '*.{md,json}': 'oxfmt --write',
  },
})
