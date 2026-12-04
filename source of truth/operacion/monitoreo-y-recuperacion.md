# Monitoreo y recuperación

> **Responsabilidad:** definir cómo se observa la aplicación en producción y cómo se responde ante un problema.
> **Relacionado:** [despliegue](despliegue.md) · [cabeceras y caché](cabeceras-y-cache.md) · [objetivos y métricas](../producto/objetivos-y-metricas.md) · [índice](../index.md)

## Monitoreo

| Qué | Herramienta | Desde |
| --- | --- | --- |
| Visitas y rendimiento real (Core Web Vitals) | Cloudflare Web Analytics, sin cookies | Sprint 6 |
| Historial de publicaciones | Panel de Cloudflare: **Workers & Pages → workgram → Deployments** | Sprint 0 |
| Estado de la CI | Pestaña Actions de GitHub | Sprint 0 |
| Errores reportados por usuarios | Issues de GitHub con la etiqueta `bug` | Sprint 6 |

La analítica no recoge datos de los diagramas: solo métricas de carga y navegación. Esto mantiene la promesa de privacidad de la [visión](../producto/vision.md).

## Volver a una versión anterior

Cada publicación queda registrada como una versión con su commit. Ante un problema en producción:

```bash
npx wrangler rollback
```

O desde el panel: **Deployments → versión anterior → Rollback**. El cambio es inmediato y no requiere recompilar.

## Respuesta a incidentes

1. **Detectar:** un fallo en producción reportado por la analítica, una prueba o un usuario.
2. **Contener:** hacer rollback a la última versión estable.
3. **Corregir:** rama `fix/<tema>`, PR con su prueba de extremo a extremo que reproduzca el fallo (ver [flujo Git](../desarrollo/flujo-git.md)).
4. **Publicar:** integrar en `main`; la publicación es automática.
5. **Aprender:** anotar causa y prevención en la retrospectiva del sprint (ver [metodología](../desarrollo/metodologia.md)).

## Datos de los usuarios

Un rollback de la aplicación **no afecta los diagramas**, que viven en el navegador de cada usuario. Lo que sí debe cuidarse es el formato: una versión nueva no puede dejar datos que una anterior no sepa leer. Por eso:

- Toda migración de `schemaVersion` debe ser compatible hacia atrás durante al menos una versión (ver [modelo de datos](../arquitectura/modelo-de-datos.md#evolución-del-formato)).
- Las migraciones de la base de datos Dexie solo agregan; nunca eliminan campos en la misma versión que los deja de usar.
