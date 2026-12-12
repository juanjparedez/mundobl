# Escribir tareas con ayuda de IA

La regla: **primero con tus palabras, después la IA**. Así se ve qué cambió y
se aprende el vocabulario. Pegá las dos versiones en la tarea si te sirve
comparar.

## Bug

Lo mínimo para que alguien lo pueda arreglar sin preguntarte nada:

- **Título**: qué falla y dónde. "El filtro por país no funciona en /catalogo".
- **Pasos para reproducirlo**: numerados, desde que abrís el sitio.
- **Esperado**: qué tendría que pasar.
- **Actual**: qué pasa en realidad.
- **Dispositivo**: teléfono o compu, sistema, navegador. Arriba de tu
  perfil (`/perfil`) hay un botón que copia la versión y el dispositivo: pegalo.
- **Captura** si se ve algo raro (en el formulario de `/feedback`).
- **Prioridad**: Crítica si nadie puede usar algo importante; Alta si molesta a
  muchos; Media o Baja para el resto.

## Mejora o idea

- **Qué problema resuelve** y para quién (no la solución primero).
- **Cómo sabemos que está bien hecha**: los criterios de aceptación.
- Si es visual: **captura del antes** y **referencia o mockup del después**.

## Decisión

Usá el tipo "Decisión" para dejar registrado algo que se definió: qué se
decidió, qué opciones había y por qué se eligió esa. Sirve para no volver a
discutir lo mismo y como contexto para la IA.

## Prompts listos para la IA

Pegá esto en Claude y después tu borrador:

```text
Sos QA en MundoBL, un catálogo web de series asiáticas BL/GL. Convertí mi
reporte en un ticket de bug claro con: título corto, pasos numerados,
resultado esperado, resultado actual, dispositivo y prioridad sugerida (con el
porqué). No inventes datos: si falta algo, decime qué preguntar. Al final,
explicame en dos líneas qué términos técnicos usaste y qué significan.

Mi reporte:
```

```text
Ayudame a escribir criterios de aceptación para esta tarea de MundoBL. Una
línea por criterio, que se puedan probar a mano ("Dado..., cuando..., entonces..."
si aplica). Incluí un criterio para el celular.

La tarea:
```

```text
Soy la responsable de diseño de MundoBL. Los estilos usan tokens CSS
(--primary-color, --bg-*, --text-*, --spacing-*) y skins. Convertí esta idea
visual en una tarea: qué pantalla, qué cambia, qué token o componente creés que
se toca, y criterios para revisarla en claro, oscuro y en el celular.

La idea:
```

Cuando la tarea ya está definida, el botón **Copiar brief para IA** de la ficha
arma el prompt completo para trabajarla (con criterios, contexto y las reglas
del repo).
