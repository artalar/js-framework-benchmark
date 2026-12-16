import { defineConfig } from 'vite'

export default defineConfig({
  base: '/frameworks/keyed/reatom-jsx-1001.3.0/dist/',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    target: 'esnext',
  },
  esbuild: {
    jsxFactory: 'h',
    jsxFragment: 'hf',
    jsxInject: 'import { h, hf } from "@reatom/jsx"',
  },
})
