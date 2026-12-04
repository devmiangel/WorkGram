# Cabeceras y caché

> **Responsabilidad:** definir las políticas de caché y las cabeceras de seguridad que entrega el hosting.
> **Relacionado:** [despliegue](despliegue.md) · [rendimiento](../arquitectura/rendimiento.md) · [tipografía](../diseno/tipografia.md) · [índice](../index.md)

Se definen en `public/_headers`. Vite copia el archivo a `dist/` y Cloudflare lo aplica.

## Archivo `public/_headers`

```text
/assets/*
  Cache-Control: public, max-age=31536000, immutable

/fonts/*
  Cache-Control: public, max-age=31536000, immutable

/index.html
  Cache-Control: no-cache

/*
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
  Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' blob: data:; font-src 'self'; worker-src 'self' blob:; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'none'
```

## Caché

| Ruta | Política | Motivo |
| --- | --- | --- |
| `/assets/*` | Un año, inmutable | Vite pone un hash en el nombre: cada versión nueva cambia el nombre del archivo |
| `/fonts/*` | Un año, inmutable | Las fuentes no cambian; si cambian, cambia el nombre |
| `/index.html` | Sin caché | Cada visita recibe la versión más reciente, que apunta a los archivos nuevos |

## Seguridad

| Cabecera | Efecto |
| --- | --- |
| `Content-Security-Policy` | Solo se ejecuta código del propio sitio; imágenes `blob:` y `data:` permitidas para los nodos de imagen y las exportaciones; workers `blob:` para los Web Workers |
| `X-Frame-Options: DENY` y `frame-ancestors 'none'` | Nadie puede incrustar WorkGram en otra página |
| `X-Content-Type-Options: nosniff` | El navegador no adivina tipos de archivo |
| `Referrer-Policy` | No se filtra la ruta completa (con el ID del diagrama) a otros sitios |
| `Permissions-Policy` | Desactiva cámara, micrófono y ubicación, que la app no usa |

### Ajuste del sprint 6: analítica

Al activar Cloudflare Web Analytics (ver [monitoreo y recuperación](monitoreo-y-recuperacion.md)), la política se amplía solo con lo que la analítica necesita:

- `script-src 'self' https://static.cloudflareinsights.com`
- `connect-src 'self' https://cloudflareinsights.com`

Si la analítica se desactiva, ambos dominios se eliminan.

## Cambios en esta política

Toda nueva fuente externa (un dominio, un tipo de recurso) debe:
1. Justificarse en [decisiones](../decisiones.md).
2. Agregarse aquí y en `public/_headers` en el mismo PR.
3. Pasar la prueba de extremo a extremo correspondiente (ver [pruebas](../desarrollo/pruebas.md)).
