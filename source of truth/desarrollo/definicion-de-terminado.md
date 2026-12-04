# Definición de terminado

> **Responsabilidad:** establecer las condiciones que debe cumplir toda historia para considerarse terminada.
> **Relacionado:** [metodología](metodologia.md) · [flujo Git](flujo-git.md) · [pruebas](pruebas.md) · [índice](../index.md)

Una historia está terminada solo cuando cumple **todas** estas condiciones:

- [ ] Cumple sus criterios de aceptación en la vista previa publicada del PR.
- [ ] Tiene pruebas según [pruebas](pruebas.md) y la [integración continua](integracion-continua.md) está en verde.
- [ ] Funciona en tema claro y oscuro (ver [paleta](../diseno/paleta.md)).
- [ ] Es usable con teclado, tiene etiquetas accesibles y cumple contraste AA (ver [componentes](../diseno/componentes.md#accesibilidad)).
- [ ] Usa solo tokens de diseño; ningún color ni medida escrito a mano (ver [principios](../diseno/principios.md)).
- [ ] No supera el presupuesto de 350 KB ni empeora las metas de [objetivos y métricas](../producto/objetivos-y-metricas.md).
- [ ] Respeta las reglas de dependencia (ver [visión general](../arquitectura/vision-general.md#reglas-de-dependencia)).
- [ ] Si cambia algo descrito en esta documentación, el documento está actualizado en el mismo PR.
- [ ] Fue revisada por otra persona e integrada en `main`.
- [ ] Está publicada en producción.
