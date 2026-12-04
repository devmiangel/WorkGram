# Principios visuales

> **Responsabilidad:** fijar los principios que guían toda decisión de diseño de WorkGram.
> **Relacionado:** [paleta](paleta.md) · [tipografía](tipografia.md) · [componentes](componentes.md) · [índice](../index.md)

El estilo de WorkGram es sobrio y corporativo: superficies planas, un solo color de marca (índigo), neutros fríos y el diagrama como protagonista. La interfaz se aparta; el diagrama destaca.

1. **El lienzo manda.** La interfaz usa neutros; el color se reserva para el diagrama, la selección y las acciones principales.
2. **Plano y preciso.** Sin degradados. Sombras solo en elementos flotantes: menús, diálogos y barra de herramientas.
3. **Densidad profesional.** Controles compactos de 32 px, alineados a una retícula de 4 px.
4. **Accesible.** Contraste mínimo AA (4,5:1 en texto), foco visible en todo control y todas las acciones disponibles con teclado.
5. **Claro y oscuro desde el inicio.** Todo color se define con tokens que tienen valor para ambos temas.
6. **Un solo origen para cada valor.** Ningún componente escribe colores ni medidas a mano: usa los tokens de `src/ui/tokens.css`.

## Aplicación

| Principio | Dónde se concreta |
| --- | --- |
| El lienzo manda | [paleta](paleta.md), [formas del diagrama](formas-del-diagrama.md) |
| Plano y preciso | [espaciado y forma](espaciado-y-forma.md) |
| Densidad profesional | [componentes](componentes.md), [disposición del editor](disposicion-del-editor.md) |
| Accesible | [componentes](componentes.md), [definición de terminado](../desarrollo/definicion-de-terminado.md) |
| Claro y oscuro | [paleta](paleta.md) |
| Un solo origen | [paleta](paleta.md#tokens), [estructura de carpetas](../arquitectura/estructura-de-carpetas.md) |
