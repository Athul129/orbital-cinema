/* Orbital Cinema: keep the build surface small so the WebGL experience starts quickly and deploys predictably. */
import { defineConfig } from 'vite'

export default defineConfig({
  server: { host: true },
  preview: { host: true },
})
