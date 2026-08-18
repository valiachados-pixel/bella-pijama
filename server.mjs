import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const port = process.env.PORT || 5173
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.png':'image/png', '.jpg':'image/jpeg', '.jpeg':'image/jpeg', '.svg':'image/svg+xml' }

http.createServer((req, res) => {
  const url = req.url?.split('?')[0] || '/'
  const requested = url === '/' ? '/index.html' : url
  const file = path.normalize(path.join(__dirname, requested))
  if (!file.startsWith(__dirname)) { res.writeHead(403); return res.end('Forbidden') }
  fs.readFile(file, (err, data) => {
    if (err) {
      fs.readFile(path.join(__dirname, 'index.html'), (fallbackErr, html) => {
        if (fallbackErr) { res.writeHead(404); return res.end('Not found') }
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }); res.end(html)
      })
      return
    }
    res.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream' }); res.end(data)
  })
}).listen(port, () => console.log(`Bella Pijama Preview: http://localhost:${port}`))
