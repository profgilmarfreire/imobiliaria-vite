import { defineConfig } from 'vite'

export default defineConfig(({ command }) => {
  return {
    // Se for 'build', usa a base. Se for 'serve' (npm run dev), usa a raiz.
    base: command === 'build' ? '/imobiliaria-vite/' : '/',
  }
})