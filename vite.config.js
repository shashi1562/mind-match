import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// On GitHub Pages the app is served from /mind-match/, locally from /.
// PAGES_BASE overrides both, so a branch can publish into a subfolder.
const base = process.env.PAGES_BASE || (process.env.GITHUB_PAGES ? '/mind-match/' : '/')

export default defineConfig({
  base,
  plugins: [vue()],
})
