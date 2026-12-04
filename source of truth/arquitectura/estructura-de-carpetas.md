# Estructura de carpetas

> **Responsabilidad:** definir dónde vive cada parte del código fuente y qué puede importar cada carpeta.
> **Relacionado:** [visión general](vision-general.md) · [lienzo](lienzo.md) · [despliegue](../operacion/despliegue.md) · [índice](../index.md)

## Repositorio

```text
workgram/
├─ .github/workflows/
│  ├─ ci.yml              revisiones en cada push
│  ├─ preview.yml         vista previa por pull request
│  └─ deploy.yml          producción al integrar en main
├─ source of truth/       esta documentación (fuente de verdad)
├─ public/
│  ├─ _headers            caché y seguridad (ver operacion/cabeceras-y-cache.md)
│  └─ fonts/              Inter y JetBrains Mono en WOFF2
├─ src/
│  ├─ app/                rutas, proveedores, layout general
│  ├─ features/
│  │  ├─ gallery/         galería de diagramas
│  │  └─ editor/          barra, paleta, inspector, atajos, diálogos
│  ├─ domain/             modelo .workgram, esquemas Zod, reglas, migraciones
│  ├─ state/              fábrica del store, comandos, historial
│  ├─ render/
│  │  ├─ CanvasRenderer.ts   interfaz del lienzo
│  │  └─ reactflow/          implementación actual
│  ├─ services/
│  │  ├─ io/              adaptadores de importación y exportación
│  │  ├─ layout/          integración con ELK
│  │  └─ storage/         Dexie, candados, BroadcastChannel
│  ├─ workers/            entradas de Web Workers (layout, io, imágenes)
│  └─ ui/
│     ├─ tokens.css       tokens de diseño (--wg-*)
│     └─ components/      componentes de shadcn/ui adaptados
├─ tests/
│  ├─ e2e/                Playwright
│  └─ fixtures/           diagramas de prueba (incluye uno de 1.000 nodos)
├─ wrangler.jsonc         configuración de Cloudflare
├─ vite.config.ts
├─ tsconfig.json
└─ package.json
```

Las pruebas unitarias viven junto a su archivo: `adapter.ts` → `adapter.test.ts`.

## Qué puede importar cada carpeta

| Carpeta | Puede importar | Nunca importa |
| --- | --- | --- |
| `domain/` | Solo `zod` | React, React Flow, Dexie, APIs del navegador |
| `state/` | `domain/` | `render/`, `services/storage/` directamente |
| `render/reactflow/` | `domain/`, `state/`, `ui/` | `services/` |
| `services/` | `domain/` | `render/`, `features/` |
| `features/` | Todo lo anterior | `@xyflow/react` (solo vía `render/`) |
| `ui/` | Radix, Tailwind, Lucide | `domain/`, `state/` |
| `render/` (interfaz) | `domain/`, `state/` | `services/`, `features/` |
| `workers/` | `domain/`, `services/` | `render/`, `features/` |
| `app/` | Todo lo anterior salvo `workers/` | `@xyflow/react` |

Estas reglas se verifican con `eslint-plugin-boundaries` en la [integración continua](../desarrollo/integracion-continua.md). Corresponden a las reglas de dependencia de la [visión general](vision-general.md#reglas-de-dependencia).

## Convenciones de nombres

| Elemento | Convención | Ejemplo |
| --- | --- | --- |
| Componentes React | PascalCase | `InspectorPanel.tsx` |
| Funciones y variables | camelCase | `createDiagramStore` |
| Archivos no componentes | kebab-case | `drawio-adapter.ts` |
| Tokens CSS | prefijo `--wg-` | `--wg-primary` |
| Comandos | verbo + objeto | `alignSelection` |
