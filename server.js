import { createServer } from 'node:http'
const port = Number(process.env.PORT ?? 3000)
createServer((req, res) => {
  if (req.url === '/health') { res.writeHead(503, {'content-type':'application/json'}); res.end(JSON.stringify({status:'unhealthy'})); return }
  res.writeHead(200, {'content-type':'text/plain'}); res.end('dummy-broken')
}).listen(port, '0.0.0.0', () => console.log(`dummy-broken on ${port}`))
