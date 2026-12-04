# Visión del producto

> **Responsabilidad:** explicar qué problema resuelve WorkGram, para quién y con qué propuesta de valor.
> **Relacionado:** [alcance](alcance.md) · [objetivos y métricas](objetivos-y-metricas.md) · [índice](../index.md)

## Qué es

WorkGram es un editor web de diagramas de flujo con acabado profesional. Funciona sin registro, guarda todo en el navegador del usuario y permite importar y exportar en formatos estándar.

## Problema

- Las herramientas gratuitas suelen verse poco profesionales o pedir una cuenta antes de empezar.
- Las herramientas profesionales son pesadas, de pago o dejan los diagramas atrapados en un formato propietario.

## Propósito

Ofrecer un espacio inmediato para crear diagramas de procesos con calidad de presentación, de forma privada y sin fricción. El modelo de uso se inspira en Excalidraw: abrir y diagramar, sin cuenta. El acabado está orientado a entornos corporativos.

## Público objetivo

- Analistas de procesos y de negocio que documentan flujos y procedimientos.
- Equipos de calidad, operaciones y TI que necesitan diagramas para manuales, auditorías o presentaciones.
- Estudiantes y docentes de ingeniería y administración.

## Propuesta de valor

1. **Inmediato:** abrir y diagramar, sin cuenta ni instalación.
2. **Profesional:** formas estándar de diagramas de flujo, estilos corporativos e imágenes dentro de los nodos. Ver [formas del diagrama](../diseno/formas-del-diagrama.md).
3. **Portable:** importa diagramas previos y exporta a PNG, SVG, PDF y formatos abiertos. Ver [importación y exportación](../arquitectura/importacion-exportacion.md).
4. **Privado:** los diagramas nunca salen del navegador del usuario. Ver [persistencia](../arquitectura/persistencia.md).
5. **Rápido:** fluido en el uso diario, con un camino de crecimiento definido para diagramas grandes. Ver [migración a PixiJS](../arquitectura/migracion-pixijs.md).

## Fuera de foco

WorkGram no busca ser una pizarra libre, una herramienta de UML completa ni una plataforma colaborativa en tiempo real durante el MVP. Los límites exactos están en [alcance](alcance.md).
