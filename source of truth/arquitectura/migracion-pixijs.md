# Migración a PixiJS

> **Responsabilidad:** definir cuándo y cómo se reemplaza el motor de dibujo React Flow por PixiJS.
> **Relacionado:** [lienzo](lienzo.md) · [rendimiento](rendimiento.md) · [decisiones](../decisiones.md) · [índice](../index.md)

El MVP usa React Flow. PixiJS (dibujo por GPU con WebGL/WebGPU) es el plan de crecimiento para diagramas muy grandes. La arquitectura está preparada para que **solo cambie la capa de presentación**.

## Cuándo se activa

Basta con que se cumpla una de estas condiciones:

1. Usuarios reales trabajan con diagramas de **más de 2.000 nodos**.
2. El rendimiento cae por debajo de **45 fps** en uso normal (ver [objetivos y métricas](../producto/objetivos-y-metricas.md)).
3. Se necesitan efectos visuales que el DOM no puede ofrecer con fluidez.

## Qué cambia y qué no

| Parte | ¿Cambia? |
| --- | --- |
| `src/render/` | Sí: se agrega `src/render/pixi/` |
| Modelo `.workgram` | No |
| Store, historial y comandos | No |
| Persistencia y aislamiento | No |
| Importación y exportación | No (ya generan desde el modelo) |
| Tokens de diseño y componentes de interfaz | No |

## Pasos

1. Crear `src/render/pixi/` implementando la interfaz `CanvasRenderer` (ver [lienzo](lienzo.md)).
2. Implementar un índice espacial (`rbush`) para saber qué elemento está bajo el puntero.
3. Reproducir los estilos de [formas del diagrama](../diseno/formas-del-diagrama.md) leyendo los mismos tokens.
4. Activar ambos motores detrás de un interruptor de configuración.
5. Pasar el mismo conjunto de [pruebas](../desarrollo/pruebas.md) con los dos motores y comparar fps.
6. Cambiar el motor predeterminado y registrar la decisión en [decisiones](../decisiones.md).
7. Retirar React Flow cuando el nuevo motor lleve un sprint completo sin incidentes.

## Riesgos conocidos

- La edición de texto dentro de los nodos debe resolverse con un campo HTML superpuesto al lienzo.
- La accesibilidad del lienzo requiere una capa paralela de elementos ocultos para lectores de pantalla.
