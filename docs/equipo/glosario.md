# Glosario del equipo

| Término                 | Qué es                                                                                 |
| ----------------------- | -------------------------------------------------------------------------------------- |
| Tarea / ticket          | Una unidad de trabajo en el tablero, con clave `MBL-<número>`.                         |
| Épica                   | Un objetivo grande partido en subtareas, cada una con su responsable.                  |
| Pasar a (hand-off)      | Darle la tarea a la otra persona cuando te toca esperar o ya hiciste tu parte.         |
| Tarea interna           | Toda tarea creada por el equipo: solo la ven los admins, nunca sale en /feedback.      |
| Backlog                 | Todo lo anotado que todavía no se empezó (columna "Pendiente").                        |
| Criterios de aceptación | La lista de condiciones que tiene que cumplir algo para darlo por terminado.           |
| Reproducir un bug       | Lograr que el error vuelva a pasar siguiendo pasos concretos.                          |
| Esperado / actual       | Lo que debería pasar contra lo que pasa de verdad.                                     |
| QA                      | Control de calidad: probar que las cosas funcionan antes y después de publicarlas.     |
| Caso de prueba          | Pasos escritos para probar una función, con el resultado esperado de cada uno.         |
| Prueba automática       | Un programa que repite un caso de prueba solo (en MundoBL, con Playwright).            |
| Regresión               | Algo que andaba y dejó de andar después de un cambio.                                  |
| Repositorio (repo)      | Donde vive el código: `github.com/juanjparedez/mundobl`.                               |
| Rama (branch)           | Una copia del código para trabajar un cambio sin tocar `main`.                         |
| `main`                  | La rama principal: lo que está en `main` es lo que se publica.                         |
| Commit                  | Un cambio guardado en el repo, con un mensaje que dice qué hace.                       |
| Pull request (PR)       | El pedido para sumar una rama a `main`. Ahí se revisa antes del merge.                 |
| Revisión (review)       | Otra persona mira el PR y lo aprueba o pide cambios.                                   |
| Merge                   | Sumar el PR a `main`.                                                                  |
| Deploy                  | Publicar `main` en el sitio real ("Deploy producción" en GitHub Actions).              |
| Producción              | El sitio que usa la gente: mundobl.com.ar.                                             |
| Local                   | El sitio corriendo en tu compu, para probar sin afectar a nadie.                       |
| Frontend / backend      | Lo que se ve en el navegador / lo que corre en el servidor y la base de datos.         |
| Base de datos (D1)      | Donde se guardan series, usuarios y seguimiento. MundoBL usa Cloudflare D1.            |
| Migración               | Un cambio en la estructura de la base de datos, aplicado en orden.                     |
| Token de diseño         | Una variable CSS con un valor de diseño (color, espacio, radio) que usa todo el sitio. |
| Skin                    | Un conjunto de tokens que le da otra paleta al sitio.                                  |
| Responsive              | Que una pantalla se adapte bien a celular, tablet y compu.                             |
| i18n                    | Traducciones: MundoBL está en 10 idiomas y todo texto nuevo va en los 10.              |
| Brief para IA           | El resumen de una tarea listo para pegar en Claude (botón en la ficha).                |
