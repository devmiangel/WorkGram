# Arquitectura: visión general

> **Responsabilidad:** describir las capas de la aplicación, qué hace cada una y cómo se relacionan.
> **Relacionado:** [stack](stack.md) · [estructura de carpetas](estructura-de-carpetas.md) · [decisiones](../decisiones.md) · [índice](../index.md)

WorkGram es una SPA *local-first*: React Flow dibuja, Zustand recuerda, el modelo `.workgram` es la única fuente de verdad e IndexedDB guarda. No hay servidor de aplicación; el sitio se publica como archivos estáticos (ver [despliegue](../operacion/despliegue.md)). El lienzo está aislado detrás de un adaptador para poder cambiarlo por PixiJS sin tocar el resto.

## Diagrama de capas

```mermaid
flowchart TB
  subgraph P["1 · Presentación"]
    P1["Barra y paleta<br/>shadcn/ui · Lucide"]
    P2["Lienzo React Flow<br/>reemplazable por PixiJS"]
    P3["Panel inspector<br/>texto, color, imagen"]
  end
  subgraph E["2 · Estado"]
    E1["Store por diagrama<br/>Zustand"]
    E2["Historial<br/>zundo"]
    E3["Comandos<br/>atajos y menús"]
  end
  subgraph D["3 · Dominio"]
    D1["Modelo .workgram<br/>validado con Zod"]
  end
  subgraph S["4 · Servicios"]
    S1["Importar / exportar"]
    S2["Auto-organizar (ELK)"]
    S3["Persistencia (Dexie)"]
  end
  subgraph N["5 · Navegador"]
    N1["IndexedDB"]
    N2["Web Locks"]
    N3["BroadcastChannel"]
    N4["Web Workers"]
  end
  P --> E --> D
  S --> D
  E --> S
  S --> N
```

## Responsabilidad de cada capa

| Capa | Hace | No hace | Documento |
| --- | --- | --- | --- |
| 1 · Presentación | Muestra el diagrama y la interfaz; captura acciones del usuario | No guarda datos ni conoce IndexedDB | [lienzo](lienzo.md), [componentes](../diseno/componentes.md) |
| 2 · Estado | Mantiene el diagrama abierto en memoria, el historial y los comandos | No dibuja ni escribe en disco directamente | [estado](estado.md) |
| 3 · Dominio | Define qué es un diagrama válido y sus reglas | No depende de React, React Flow ni del navegador | [modelo de datos](modelo-de-datos.md) |
| 4 · Servicios | Convierte formatos, ordena diagramas y guarda | No contiene lógica de interfaz | [importación y exportación](importacion-exportacion.md), [auto-organizar](auto-organizar.md), [persistencia](persistencia.md) |
| 5 · Navegador | APIs nativas: almacenamiento, candados, mensajes entre pestañas, hilos | — | [aislamiento de diagramas](aislamiento-de-diagramas.md) |

## Reglas de dependencia

1. **El dominio no depende de nada.** Solo usa TypeScript y Zod.
2. **La presentación solo habla con el estado.** El lienzo nunca lee ni escribe el modelo directamente.
3. **Los servicios trabajan sobre el modelo de dominio**, nunca sobre tipos de React Flow.
4. **Ningún tipo de React Flow se guarda ni se exporta.** Siempre se traduce desde y hacia el modelo mediante el adaptador del [lienzo](lienzo.md).
5. **Tareas pesadas fuera del hilo principal:** auto-organizar, importaciones grandes y exportaciones corren en Web Workers.

Estas reglas son las que hacen posible la [migración a PixiJS](migracion-pixijs.md): solo cambia la capa de presentación.

## Flujo de una edición

1. El usuario arrastra un nodo en el lienzo.
2. El adaptador del lienzo traduce el evento a un comando (`moveNodes`).
3. El store aplica el cambio al modelo y zundo registra el paso en el historial.
4. La persistencia detecta el cambio y guarda 500 ms después de la última edición.
5. Antes de escribir, se comprueba que esta pestaña tiene el candado de edición del diagrama.
6. BroadcastChannel avisa a las pestañas de solo lectura del mismo diagrama.

## Rutas de la aplicación

| Ruta | Pantalla |
| --- | --- |
| `/` | Galería de diagramas locales |
| `/d/:id` | Editor del diagrama con ese UUID |

Las rutas las resuelve React Router en el navegador; el hosting devuelve `index.html` para cualquier ruta (ver [despliegue](../operacion/despliegue.md)).
