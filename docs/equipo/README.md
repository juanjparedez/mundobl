# El equipo de MundoBL

Dos personas, varios sombreros, y IA como compañera de trabajo. La idea es que
sea profesional pero divertido, y que sirva para el CV de los dos. Si algo deja
de ser divertido, se habla en la revisión semanal.

## Roles

| Persona | Roles principales                                 | Qué decide                                     |
| ------- | ------------------------------------------------- | ---------------------------------------------- |
| Juanjo  | Tech lead, desarrollo, revisión de código, deploy | Cómo se construye y cuándo sale a producción   |
| Flor    | QA, Producto, Comunidad, **Diseño (UI/UX lead)**  | Qué se prioriza para los usuarios y cómo se ve |
| IA      | Par de trabajo de los dos                         | Nada: propone, el equipo decide y revisa       |

- **QA**: encontrar bugs, reproducirlos y escribirlos bien. Probar lo que pasa a
  "En revisión" antes de que salga.
- **Producto**: priorizar con Juanjo y hablar por los usuarios.
- **Comunidad**: leer lo que llega a `/feedback`, pedir datos que falten y
  pasarlo a una tarea clara.
- **Diseño (UI/UX lead)**: Flor lleva las riendas del look and feel. Los
  cambios visuales necesitan su OK antes del merge.

## Diseño: cómo funciona el sistema visual

Los colores, fondos, bordes y espaciados salen de **tokens** (variables CSS),
nunca de colores sueltos en el código:

- `src/styles/variables.css`: los tokens base (`--primary-color`, `--bg-*`,
  `--text-*`, `--spacing-*`, `--border-radius*`).
- `src/styles/skins/`: cada skin cambia esos tokens a otra paleta.
- Cambiar un token cambia todo el sitio a la vez. Por eso una buena tarea de
  diseño dice **qué token** cambiar o qué componente, con una captura del antes
  y una referencia o mockup del después.

Mockups: empezar con capturas anotadas. Si dan ganas de más, Penpot (libre y
gratis) o el plan gratis de Figma.

## Cómo crecer (camino sugerido, sin apuro)

1. **QA manual**: reportar bugs con pasos, esperado, actual y dispositivo.
2. **Casos de prueba**: escribir en la tarea los pasos para probar una función
   entera (por ejemplo, "seguir una serie de punta a punta").
3. **Pruebas automáticas con IA**: convertir esos casos en pruebas de Playwright
   (`e2e/`) con ayuda de Claude, y que Juanjo las revise.
4. **Cambios chicos**: textos, tokens de diseño, estilos. Con PR y revisión.

Cada paso se puede mostrar en el CV: tickets escritos, casos de prueba, PRs
revisados y decisiones de diseño, todo con fecha en el tablero y en GitHub.

## Guías

- [Escribir tareas con ayuda de IA](escribir-tareas.md)
- [Glosario](glosario.md)
- [Cómo trabajamos (proceso completo)](../../CONTRIBUTING.md)
