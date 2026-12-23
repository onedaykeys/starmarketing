import type { IncomingMessage, ServerResponse } from 'node:http'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv, type Plugin } from 'vite'
import { handleFlowposRequest } from './server/flowpos.mjs'

function flowposApi(env: Record<string, string>): Plugin {
  const attach = (server: {
    middlewares: {
      use: (
        fn: (req: IncomingMessage, res: ServerResponse, next: () => void) => void,
      ) => void
    }
  }) => {
    server.middlewares.use((req, res, next) => {
      void handleFlowposRequest(req, res, { ...process.env, ...env }).then((handled) => {
        if (!handled) next()
      })
    })
  }

  return {
    name: 'flowpos-api',
    configureServer: attach,
    configurePreviewServer: attach,
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    plugins: [react(), flowposApi(env)],
  }
})
