# Despliegue

> **Responsabilidad:** describir cómo se publica WorkGram: plataforma, configuración, vistas previas y producción.
> **Relacionado:** [cabeceras y caché](cabeceras-y-cache.md) · [monitoreo y recuperación](monitoreo-y-recuperacion.md) · [integración continua](../desarrollo/integracion-continua.md) · [ADR-008](../decisiones.md#adr-008--cloudflare-workers-static-assets-como-hosting) · [índice](../index.md)

## Qué se publica

WorkGram es un **sitio estático**: `vite build` genera la carpeta `dist/` con `index.html`, JavaScript, CSS, fuentes y Web Workers. No hay código que se ejecute en un servidor; toda la lógica corre en el navegador. El servidor solo entrega archivos.

## Plataforma: Cloudflare Workers (Static Assets)

- Los archivos se distribuyen en la red global de Cloudflare (CDN): cada usuario descarga desde el punto más cercano.
- El plan gratuito permite peticiones y ancho de banda ilimitados para archivos estáticos, incluido el uso comercial.
- HTTPS automático, versiones con historial y vuelta atrás en segundos.
- Para la fase 2, el servicio de enlaces compartidos se agrega en el mismo proyecto.

Se eligió sobre Cloudflare Pages, Vercel y Railway; el razonamiento está en [ADR-008](../decisiones.md#adr-008--cloudflare-workers-static-assets-como-hosting).

## Visión general del proceso

```mermaid
flowchart LR
  A[Pull request] --> B[CI: lint, tipos, pruebas, build, peso]
  B --> C[Vista previa pr-N]
  C --> D[Playwright sobre la vista previa]
  D --> E[Revisión y squash merge a main]
  E --> F[CI en main]
  F --> G[wrangler deploy a producción]
  G -. problema .-> H[wrangler rollback]
```

## Paso 1. Requisitos

- Cuenta de Cloudflare (plan gratuito).
- Repositorio en GitHub.
- Dominio propio: opcional; sin él, la dirección es `workgram.<subdominio>.workers.dev`.

## Paso 2. Configuración del proyecto

Wrangler, la herramienta de línea de comandos de Cloudflare, se instala como dependencia de desarrollo:

```bash
npm install -D wrangler
```

`wrangler.jsonc` en la raíz del repositorio:

```jsonc
{
  "name": "workgram",
  "compatibility_date": "2026-12-01",
  "assets": {
    "directory": "./dist",
    "not_found_handling": "single-page-application"
  },
  "preview_urls": true
}
```

| Clave | Para qué |
| --- | --- |
| `assets.directory` | Carpeta generada por `vite build` |
| `not_found_handling: single-page-application` | Rutas como `/d/<id>` devuelven `index.html` para que React Router las resuelva (ver [visión general](../arquitectura/vision-general.md#rutas-de-la-aplicación)) |
| `preview_urls` | Activa las URL de vista previa; se declara explícitamente |

Las cabeceras de caché y seguridad se definen en `public/_headers` (ver [cabeceras y caché](cabeceras-y-cache.md)).

Los scripts `preview:local` y `deploy` están en [integración continua](../desarrollo/integracion-continua.md#scripts-de-packagejson). `npm run preview:local` sirve `dist/` en local igual que en producción, con rutas y cabeceras.

## Paso 3. Primer despliegue manual

Se hace una vez para validar la configuración:

```bash
npx wrangler login
npm run deploy
```

Comprobar en la URL que devuelve Wrangler:
1. La galería carga.
2. Al recargar estando en `/d/<id>`, el diagrama sigue abriéndose.
3. Las cabeceras de [cabeceras y caché](cabeceras-y-cache.md) aparecen en DevTools → Network.

## Paso 4. Credenciales para GitHub

1. En Cloudflare: **My Profile → API Tokens → Create Token**, plantilla **"Edit Cloudflare Workers"**.
2. Copiar el **Account ID** del panel de Workers.
3. Guardarlos como secretos del repositorio:

```bash
gh secret set CLOUDFLARE_API_TOKEN
gh secret set CLOUDFLARE_ACCOUNT_ID
```

## Vista previa por pull request

`.github/workflows/preview.yml`: crea una vista previa por PR, comenta su enlace, ejecuta Playwright sobre ella y la borra al cerrar el PR.

```yaml
name: Vista previa
on:
  pull_request:
    types: [opened, synchronize, reopened, closed]

permissions:
  contents: read
  pull-requests: write

jobs:
  preview:
    if: github.event.action != 'closed'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 22, cache: npm }
      - run: npm ci
      - run: npm run lint && npm run typecheck && npm test
      - run: npm run build && npm run size
      - id: preview
        env:
          CLOUDFLARE_API_TOKEN: ${{ secrets.CLOUDFLARE_API_TOKEN }}
          CLOUDFLARE_ACCOUNT_ID: ${{ secrets.CLOUDFLARE_ACCOUNT_ID }}
        run: |
          set -o pipefail
          out="$(npx wrangler preview --name "pr-${{ github.event.pull_request.number }}" --json)"
          echo "url=$(echo "$out" | jq -er '.preview_urls[0] // .preview.urls[0]')" >> "$GITHUB_OUTPUT"
      - env:
          GH_TOKEN: ${{ secrets.GITHUB_TOKEN }}
        run: |
          gh pr comment ${{ github.event.pull_request.number }} --body "Vista previa: ${{ steps.preview.outputs.url }}"
      - run: npx playwright install --with-deps
      - env:
          BASE_URL: ${{ steps.preview.outputs.url }}
        run: npm run e2e

  cleanup:
    if: github.event.action == 'closed'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - env:
          CLOUDFLARE_API_TOKEN: ${{ secrets.CLOUDFLARE_API_TOKEN }}
          CLOUDFLARE_ACCOUNT_ID: ${{ secrets.CLOUDFLARE_ACCOUNT_ID }}
        run: npx wrangler preview delete --name "pr-${{ github.event.pull_request.number }}" --skip-confirmation
```

## Producción

`.github/workflows/deploy.yml`: publica en cada integración a `main`.

```yaml
name: Producción
on:
  push:
    branches: [main]

concurrency: production

jobs:
  deploy:
    runs-on: ubuntu-latest
    permissions:
      contents: read
      deployments: write
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 22, cache: npm }
      - run: npm ci
      - run: npm run lint && npm run typecheck && npm test
      - run: npm run build && npm run size
      - uses: cloudflare/wrangler-action@v4
        with:
          apiToken: ${{ secrets.CLOUDFLARE_API_TOKEN }}
          accountId: ${{ secrets.CLOUDFLARE_ACCOUNT_ID }}
          command: deploy
```

`concurrency: production` evita que dos publicaciones se crucen.

## Dominio propio

Se configura en el sprint 6 (ver [hoja de ruta](../desarrollo/hoja-de-ruta.md)):

1. Agregar el dominio a Cloudflare y cambiar los *nameservers* en el registrador.
2. Declararlo en `wrangler.jsonc`:

```jsonc
"routes": [{ "pattern": "workgram.tudominio.com", "custom_domain": true }]
```

En la siguiente publicación, Cloudflare crea el registro DNS y el certificado HTTPS.

## Entornos

| Entorno | URL | Se actualiza |
| --- | --- | --- |
| Local | `http://localhost:5173` (`npm run dev`) o `wrangler dev` | Al guardar |
| Vista previa | `pr-<número>-workgram.<subdominio>.workers.dev` | En cada push al PR |
| Producción | Dominio propio (o `workgram.<subdominio>.workers.dev` hasta el sprint 6) | Al integrar en `main` |

## Cuándo se configura cada paso

| Sprint | Paso |
| --- | --- |
| 0 · Fundación | Pasos 1 a 4, vista previa y producción: la app vacía ya se publica sola |
| 4 · Importar y exportar | Revisar la política de seguridad si un exportador necesita permisos nuevos |
| 6 · Lanzamiento | Dominio propio y Web Analytics (ver [monitoreo y recuperación](monitoreo-y-recuperacion.md)) |

## Portabilidad

`dist/` son archivos estándar. Mover WorkGram a otro hosting estático (Vercel, Netlify) solo requiere su configuración de rutas y cabeceras; el código no cambia. Por eso no se usan funciones exclusivas del proveedor en el MVP.
