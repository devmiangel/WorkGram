# Integración continua

> **Responsabilidad:** definir las comprobaciones automáticas que valida cada cambio antes de integrarse y publicarse.
> **Relacionado:** [flujo Git](flujo-git.md) · [pruebas](pruebas.md) · [despliegue](../operacion/despliegue.md) · [índice](../index.md)

Plataforma: **GitHub Actions** con Node.js 22. Tres flujos de trabajo en `.github/workflows/`.

## Flujos de trabajo

| Archivo | Se ejecuta | Hace |
| --- | --- | --- |
| `ci.yml` | En cada push a cualquier rama distinta de `main` | Comprobaciones 1 a 6 |
| `preview.yml` | Al abrir, actualizar o cerrar un pull request | Comprobaciones 1 a 6, publica la vista previa, ejecuta la comprobación 7 sobre ella; al cerrar, borra la vista previa |
| `deploy.yml` | Al integrar en `main` | Comprobaciones 1 a 6 y publica en producción |

El detalle de publicación (comandos de Wrangler y credenciales) está en [despliegue](../operacion/despliegue.md).

## Comprobaciones, en orden

| # | Comprobación | Herramienta | Falla si |
| --- | --- | --- | --- |
| 1 | Estilo y formato | ESLint + Prettier | Hay errores de lint o archivos sin formatear |
| 2 | Límites entre carpetas | `eslint-plugin-boundaries` | Se rompe una regla de [estructura de carpetas](../arquitectura/estructura-de-carpetas.md#qué-puede-importar-cada-carpeta) |
| 3 | Tipos | `tsc --noEmit` | Hay errores de tipos |
| 4 | Pruebas unitarias y de componentes | Vitest + Testing Library | Una prueba falla o la cobertura de `domain/` o `services/io/` baja de 90 % |
| 5 | Compilación | `vite build` | El build falla |
| 6 | Presupuesto de peso | `size-limit` | El JavaScript inicial supera 350 KB comprimido |
| 7 | Extremo a extremo y visuales | Playwright sobre la URL de vista previa | Falla un flujo o cambia una captura sin aprobación |

Si un paso falla, los siguientes no se ejecutan y el PR no se puede integrar.

## Scripts de `package.json`

```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "lint": "eslint . && prettier --check .",
    "typecheck": "tsc --noEmit",
    "test": "vitest run --coverage",
    "size": "size-limit",
    "e2e": "playwright test",
    "preview:local": "npm run build && wrangler dev",
    "deploy": "npm run build && wrangler deploy"
  }
}
```

La CI usa exactamente estos scripts, así cualquier persona puede reproducir una comprobación en su equipo.
