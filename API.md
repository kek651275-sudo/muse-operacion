# API muse-operacion

API sencilla en Node, sin dependencias, que responde JSON para la operación de automatizaciones y agentes para negocios.

## Rutas

- `GET /` — estado del servicio y lista de rutas.
- `GET /api/prospectos` — prospectos (datos de ejemplo ficticios).
- `GET /api/olas` — olas de prospección.
- `GET /api/resultados` — resultados de llamadas.

## Cómo correrla

```bash
node server.js
# API muse-operacion en http://localhost:3000
curl http://localhost:3000/api/prospectos
```

## Reglas del repositorio

- El repositorio es público: aquí va código y flujos, nunca secretos, llaves ni datos de clientes.
- Los datos de `data/ejemplo.json` son ficticios. Los datos reales viven fuera del repositorio.
- GitHub Actions prueba los endpoints en cada push (`.github/workflows/api.yml`).
