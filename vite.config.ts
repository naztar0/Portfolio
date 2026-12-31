import { defineConfig } from 'vite'
import solid from 'vite-plugin-solid'
import solidSvg from 'vite-plugin-solid-svg'
import { join } from 'node:path'

export default defineConfig({
  plugins: [solid(), solidSvg()],
  base: '/',
  resolve: {
    alias: {
      '@': join(import.meta.dirname, 'src'),
    }
  }
})
