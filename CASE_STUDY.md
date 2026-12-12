# Case Study: Arquitectura de MundoBL — Escalabilidad, Costos y Consistencia

> **Producto:** [mundobl.com.ar](https://mundobl.com.ar)  
> **Autor / Ingeniería:** Juan Paredez  
> **Product Owner & Curaduría:** Flor  
> **Estado:** En producción continua desde febrero de 2026

---

## 1. Resumen Ejecutivo y Métricas Reales (Octubre 2026)

MundoBL es una plataforma web especializada en la catalogación, seguimiento, curaduría editorial y streaming oficial embebido de producciones audiovisuales asiáticas (BL/GL).

- **Escala real en producción:** **~174 usuarios registrados**, **~763 series y películas catalogadas**.
- **Modelo colaborativo real:** Diseñado bajo los requerimientos de una Product Owner dedicada (Flor), con flujos para colaboradores externos y curaduría concurrente.
- **Stack tecnológico:** Next.js 16 (App Router), React 19, TypeScript estricto (0 `any`), Prisma 7, Cloudflare D1 (SQLite) sobre Cloudflare Workers, imágenes en R2.

---

## 2. Los 6 Pilares de Arquitectura Técnica

### 1. Infraestructura acotada en costo: de Vercel + Supabase a Cloudflare Workers + D1

- **Problema:** En planes gratuitos, Vercel Hobby se pasó dos veces de cuota (CPU e ISR writes) y amenazó con pausar la cuenta; en noviembre de 2026 Supabase superó su cuota de egress (9,06 de 5,5 GB) por un loop de revalidación ISR y quedó bloqueado.
- **Solución:**
  - Hosting en Cloudflare Workers Paid (USD 5/mes) con OpenNext: ISR en R2, cola de revalidación en Durable Objects, rate limiting y redirecciones resueltos en el Worker antes de Next.
  - Base movida de Supabase Postgres a Cloudflare D1 (26/11/2026): se copiaron 81.091 filas en 88 tablas y se verificaron iguales tabla por tabla antes del cambio.
  - Las restricciones de D1 quedaron como reglas de código: sin transacciones interactivas (`atomicWrite` con batch de D1 y `withLease` como candado), y listas largas partidas para respetar el tope de ~100 parámetros por consulta (`findInChunks`).
- **Impacto:** Un solo proveedor, costo fijo y sin egress cobrado por la base ni por R2.

### 2. Optimización de Payload e ISR: Compresión a 5.8 KB gzip

- **Problema:** El explorador del catálogo enviaba inicialmente la entidad completa de cada serie (sinopsis extensas, notas privadas, elencos completos), produciendo un payload JSON inicial de más de **1.017 KB**.
- **Solución:**
  1. Se implementó una proyección liviana (`getCatalogSeries`) que extrae únicamente los campos indispensables para el renderizado de tarjetas.
  2. El transporte comprime los metadatos compartidos, bajando el JSON transferido a **183 KB** (apenas **5.8 KB gzipped**).
  3. Las sinopsis y datos extensos se desacoplaron a una API micro-endpoint bajo demanda (`/api/series/[id]/preview`) con TTL de caché de 6 horas, que se revalida automáticamente solo cuando un curador edita la serie.

### 3. Concurrencia Editorial y Auditoría (`editVersion` y `SeriesRevision`)

- **Problema:** Múltiples editores y colaboradores externos actualizan títulos simultáneamente. Si un editor guardaba desde una pestaña abierta horas antes, sobrescribía inadvertidamente el trabajo reciente de otro curador.
- **Solución:**
  - Control de concurrencia optimista mediante el campo atómico `Series.editVersion`. Si la versión enviada no coincide exactamente con la vigente en base de datos, el servidor rechaza la transacción con `409 EDIT_CONFLICT`.
  - Antes de persistir cualquier mutación en el formulario, se dispara un snapshot JSON inmutable en la tabla `SeriesRevision` (registrando autor, timestamp y contenido previo). Al no tener clave foránea restrictiva, la auditoría sobrevive incluso a la eliminación de la serie.

### 4. Resiliencia Operativa: Backups en R2 con Ensayo de Restauración

- **Problema:** En sistemas de producción, un backup que no se prueba periódicamente genera una falsa sensación de seguridad.
- **Solución:**
  - D1 guarda 30 días de Time Travel (restauración a un minuto exacto).
  - El workflow semanal `backup.yml` exporta la D1, carga el volcado en una SQLite vacía, corre `foreign_key_check` y cuenta filas por tabla. Un volcado que no carga no se sube. Los que pasan se comprimen (~2 MB) y se guardan en un bucket privado de R2 con retención de 90 días.

### 5. Gobernanza de Internacionalización (10 Idiomas y más de 3.500 Claves)

- **Problema:** Ofrecer soporte exhaustivo en 10 idiomas (`es`, `en`, `it`, `de`, `fr`, `ja`, `ko`, `zh-CN`, `zh-TW`, `th`) suele derivar en desincronización de textos o claves faltantes en tiempo de ejecución.
- **Solución:** Arnés automatizado de comprobación de locales que audita en CI la consistencia estructural y la presencia obligatoria de las más de **3.500 claves** en los 10 diccionarios. La carga es dinámica y asíncrona para no penalizar el bundle inicial de JavaScript del cliente.

### 6. Modelo Relacional Complejo (88 Modelos Prisma)

- **Dominio:** La aplicación modela un grafo relacional profundo:
  - Producciones, temporadas, episodios y especiales.
  - Universos compartidos y franquicias (_shared universes_).
  - Elenco multidimensional (actores, directores, guionistas, productoras) y roles de colaboradores externos con permisos acotados a su propio contenido.
  - Sistema de calificación multicriterio (química, trama, casting, banda sonora, ritmo) y logros derivados de la actividad real del usuario sin telemetría invasiva.
- **Control de esquema:** migraciones SQL versionadas en `migrations/`; `npm run db:check` verifica que reconstruidas desde cero coincidan con `schema.prisma`, y el deploy las aplica a la D1 antes del build.

---

## 3. Conclusión

MundoBL demuestra que una aplicación de nicho puede construirse con los mismos estándares de ingeniería de una empresa de software de primer nivel: optimización consciente de recursos serverless, seguridad relacional estricta, control de costos y disciplina operativa verificada.
