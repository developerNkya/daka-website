import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), tailwindcss()],
  publicDir: "resources/static",
  ssr: { noExternal: true },
  build: isSsrBuild
    ? { copyPublicDir: false, outDir: 'server-dist' }
    : { target: 'es2022' },
}))
