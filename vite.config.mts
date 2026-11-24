import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import RubyPlugin from 'vite-plugin-ruby'

export default defineConfig({
  plugins: [
    RubyPlugin(),
    react(),
  ],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: new URL('./setUpTests.js', import.meta.url).pathname,
    css: false,
  },
})
