import { createReadStream, existsSync, readFileSync, statSync } from 'node:fs'
import { createServer } from 'node:http'
import { extname, join, normalize } from 'node:path'
import { fileURLToPath } from 'node:url'
import { handleFlowposRequest } from './server/flowpos.mjs'

const root = fileURLToPath(new URL('.', import.meta.url))
const dist = join(root, 'dist')
const port = Number(process.env.PORT || 4173)

function loadEnvFile() {
  const envPath = join(root, '.env')
  if (!existsSync(envPath)) return
  for (const line of readFileSync(envPath, 'utf8').split('\n')) {
    const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/)
    if (!match || process.env[match[1]]) continue
    process.env[match[1]] = match[2].replace(/^['"]|['"]$/g, '')
  }
}

loadEnvFile()

const mime = {
  '.css': 'text/css',
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
}

function sendFile(res, filePath) {
  const type = mime[extname(filePath)] || 'application/octet-stream'
  res.statusCode = 200
  res.setHeader('Content-Type', type)
  createReadStream(filePath).pipe(res)
}

createServer(async (req, res) => {
  const handled = await handleFlowposRequest(req, res, process.env)
  if (handled) return

  const url = new URL(req.url ?? '/', 'http://localhost')
  const requested = normalize(join(dist, url.pathname === '/' ? 'index.html' : url.pathname))
  if (!requested.startsWith(dist)) {
    res.statusCode = 403
    res.end('Forbidden')
    return
  }

  if (existsSync(requested) && statSync(requested).isFile()) {
    sendFile(res, requested)
    return
  }

  sendFile(res, join(dist, 'index.html'))
}).listen(port, '127.0.0.1', () => {
  console.log(`Star Marketing running at http://127.0.0.1:${port}/`)
})
