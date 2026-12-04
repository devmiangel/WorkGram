# Flujo de trabajo con Git

> **Responsabilidad:** definir ramas, commits, pull requests e integración del código.
> **Relacionado:** [integración continua](integracion-continua.md) · [despliegue](../operacion/despliegue.md) · [definición de terminado](definicion-de-terminado.md) · [índice](../index.md)

## Ramas

| Rama | Propósito | Se publica en |
| --- | --- | --- |
| `main` | Siempre publicable; refleja producción | Producción (automático) |
| `feat/<tema>` | Funcionalidad nueva | Vista previa del PR |
| `fix/<tema>` | Corrección | Vista previa del PR |
| `docs/<tema>` | Solo documentación | Vista previa del PR |
| `chore/<tema>` | Configuración, dependencias | Vista previa del PR |

Las ramas son cortas: idealmente menos de 3 días de vida. `main` está protegida: no se hace push directo.

## Commits

Formato **Conventional Commits**:

```text
feat(editor): agregar alineación de la selección
fix(storage): liberar el candado al cerrar la pestaña
docs(arquitectura): actualizar modelo de datos a v2
```

Tipos: `feat`, `fix`, `refactor`, `perf`, `test`, `docs`, `style`, `chore`, `ci`.

## Pull requests

1. Título en formato Conventional Commits.
2. Descripción: qué cambia, por qué, cómo probarlo y enlace a la historia.
3. Si contradice algún documento de esta carpeta, el PR incluye su actualización.
4. Se crea automáticamente una vista previa y su enlace se comenta en el PR (ver [despliegue](../operacion/despliegue.md#vista-previa-por-pull-request)).
5. Requisitos para integrar:
   - Integración continua en verde (ver [integración continua](integracion-continua.md)).
   - Al menos una revisión aprobada.
   - Cumple la [definición de terminado](definicion-de-terminado.md).
6. Se integra con **squash merge**: un commit por PR en `main`.
7. Al integrar, se publica a producción y la vista previa se elimina.

## Versiones

Se usa versionado semántico (`MAJOR.MINOR.PATCH`). Cada lanzamiento de fin de sprint crea una etiqueta Git (`v0.1.0`, `v0.2.0`…) con notas generadas a partir de los commits. El MVP sale como `v1.0.0`.
