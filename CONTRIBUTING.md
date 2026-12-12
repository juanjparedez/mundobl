# Cómo trabajamos en MundoBL

Somos un equipo chico (Juanjo y Flor) que trabaja como un equipo profesional, con
ayuda de IA. Los roles no tienen fronteras: cada tarea dice con qué sombrero se
toma (QA, Diseño, Producto o Desarrollo), no quién "es" qué.

## Dónde vive el trabajo

**Todo pasa por el tablero de tareas: `/admin/feedback`.** No hay listas de
pendientes en docs, en chats ni en GitHub Issues.

- Lo que reporta la comunidad desde `/feedback` aparece solo en el tablero,
  marcado "De la comunidad".
- Lo que propone el equipo se crea con **Nueva tarea**.
- Cada tarea tiene clave `MBL-<número>`. Se usa en ramas, PRs y charlas.

Columnas:

| Columna          | Quiere decir                                                 |
| ---------------- | ------------------------------------------------------------ |
| Pendiente        | Anotada. Falta definirla o priorizarla.                      |
| Lista para hacer | Tiene descripción y criterios de aceptación. Se puede tomar. |
| En curso         | Alguien la está haciendo. Tiene responsable.                 |
| En revisión      | Hay algo para revisar: PR, diseño o prueba de QA.            |
| Hecha            | Publicada en producción.                                     |
| Descartada       | No se hace. El porqué queda en un comentario.                |

Regla simple: **nada pasa a "Lista para hacer" sin criterios de aceptación**, y
**nada pasa a "Hecha" sin estar en producción**.

## Del ticket al deploy

1. **Reportar o proponer.** Escribí la tarea con tus palabras primero (ver
   [guía para escribir tareas](docs/equipo/escribir-tareas.md)). Después pedile
   a la IA que la mejore y compará: así se aprende el vocabulario.
2. **Definir.** En la revisión semanal se completan criterios de aceptación,
   prioridad, rol y el **contexto para IA** (páginas, archivos, tablas,
   decisiones). Pasa a "Lista para hacer".
3. **Tomar.** Quien la toma se asigna y la mueve a "En curso".
4. **Hacer con IA.** En la ficha, **Copiar brief para IA** y pegarlo en Claude.
   El brief ya trae las reglas del repo. Rama: **Copiar nombre de rama**
   (`mbl-42-titulo-corto`).
5. **PR.** Título `MBL-42: qué cambia`. Completar la plantilla del PR. Pegar el
   link del PR en la tarea (campo "Enlace de GitHub") y moverla a "En revisión".
6. **Revisar.** El otro revisa: código, diseño o prueba manual según la tarea.
   Lo visual necesita el OK de Flor; lo técnico, el de Juanjo.
7. **Publicar.** Merge a `main`, "Deploy producción" y la tarea pasa a "Hecha".

Comentarios: por defecto son **notas internas** (solo el equipo). Si la tarea
vino de la comunidad, un comentario público le llega como aviso a quien la
reportó: usarlo para avisar que algo se arregló o pedir un dato.

## Revisión semanal (20 minutos)

Una vez por semana, juntos, con el tablero abierto:

1. Qué pasó a "Hecha" desde la última vez (y festejarlo).
2. Qué está trabado en "En curso" o "En revisión" y por qué.
3. Qué entra a "Lista para hacer": completar criterios y contexto para IA.
4. Flor cuenta qué aprendió de sus tickets (qué cambió la IA y por qué).

## Reglas del código

Las reglas técnicas están en [CLAUDE.md](CLAUDE.md) y el contexto completo en
[docs/ai-context/context.md](docs/ai-context/context.md). Antes de subir:
`npm run test:fast` (tipos, lint y formato). La suite completa:
`npm run test:all` ([pruebas locales](docs/pruebas-locales.md)).

Más sobre roles y cómo crecer en el equipo: [docs/equipo/](docs/equipo/README.md).
