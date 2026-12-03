/* Orbital Cinema: a tiny static server keeps the experience deployable without a runtime dependency chain. */
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { extname, join, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(fileURLToPath(new URL('.', import.meta.url)), 'client')
const port = Number(process.env.PORT || 3000)
const mime = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
}

const server = createServer(async (request, response) => {
  try {
    const requested = decodeURIComponent(request.url?.split('?')[0] || '/')
    const filePath = resolve(root, requested === '/' ? 'index.html' : '.' + requested)
    if (!filePath.startsWith(root + sep)) {
      response.writeHead(404).end()
      return
    }
    const data = await readFile(filePath)
    response.writeHead(200, { 'Content-Type': mime[extname(filePath)] || 'application/octet-stream', 'Cache-Control': 'no-cache' })
    response.end(data)
  } catch {
    response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }).end('Not found')
  }
})

server.listen(port, '0.0.0.0', () => console.log(`Orbital Cinema listening at http://localhost:${server.address().port}`))
