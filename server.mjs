import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.dirname(fileURLToPath(import.meta.url))
const port = Number(process.env.PORT) || 5173

const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
}

function resolveSafe(urlPath) {
  const clean = decodeURIComponent((urlPath || '/').split('?')[0])
  const file = path.join(root, clean === '/' ? '/index.html' : clean)
  return file.startsWith(root) ? file : null
}

http
  .createServer((req, res) => {
    const file = resolveSafe(req.url)
    if (!file) {
      res.writeHead(403, { 'content-type': 'text/plain; charset=utf-8' })
      res.end('403 Forbidden')
      return
    }

    fs.readFile(file, (err, data) => {
      if (err) {
        fs.readFile(path.join(root, '404.html'), (e, fallback) => {
          res.writeHead(404, { 'content-type': 'text/html; charset=utf-8' })
          res.end(e ? '404 Not Found' : fallback)
        })
        return
      }
      res.writeHead(200, {
        'content-type': types[path.extname(file)] || 'application/octet-stream',
        'cache-control': 'no-cache',
      })
      res.end(data)
    })
  })
  .listen(port, () => {
    console.log(`Portfolio running at http://localhost:${port}`)
  })
