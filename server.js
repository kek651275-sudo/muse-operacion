const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const data = JSON.parse(
  fs.readFileSync(path.join(__dirname, 'data', 'ejemplo.json'), 'utf8')
);

function send(res, code, obj) {
  const body = JSON.stringify(obj, null, 2);
  res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(body);
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');
  if (req.method !== 'GET') {
    return send(res, 405, { ok: false, error: 'metodo no permitido' });
  }
  switch (url.pathname) {
    case '/':
      return send(res, 200, {
        ok: true,
        servicio: 'muse-operacion',
        version: '0.1.0',
        rutas: ['/api/prospectos', '/api/olas', '/api/resultados']
      });
    case '/api/prospectos':
      return send(res, 200, { ok: true, nota: data.nota, prospectos: data.prospectos });
    case '/api/olas':
      return send(res, 200, { ok: true, olas: data.olas });
    case '/api/resultados':
      return send(res, 200, { ok: true, resultados: data.resultados });
    default:
      return send(res, 404, { ok: false, error: 'ruta no encontrada' });
  }
});

server.listen(PORT, () => {
  console.log('API muse-operacion en http://localhost:' + PORT);
});
