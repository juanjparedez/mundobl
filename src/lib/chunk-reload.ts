// Despues de un deploy, una pestaña abierta de antes pide chunks que ya no
// existen y el boundary muestra "Loading chunk ... failed" (#183 de /feedback).
// Recargar trae el HTML nuevo con los chunks nuevos. Una vez por minuto como
// mucho: si el chunk falta de verdad, se muestra el error en vez de un loop.

const CHUNK_ERROR_PATTERN =
  /Loading (CSS )?chunk [\w-]+ failed|Failed to fetch dynamically imported module|Importing a module script failed|error loading dynamically imported module/i;

const RELOAD_KEY = 'mb-chunk-reload-at';
const RELOAD_WINDOW_MS = 60_000;

export function isChunkLoadError(error: unknown): boolean {
  if (!(error instanceof Error)) return false;
  return (
    error.name === 'ChunkLoadError' || CHUNK_ERROR_PATTERN.test(error.message)
  );
}

/** Lectura pura: se puede llamar al renderizar el boundary. */
export function shouldReloadForChunkError(error: unknown): boolean {
  if (typeof window === 'undefined' || !isChunkLoadError(error)) return false;
  try {
    const last = Number(window.sessionStorage.getItem(RELOAD_KEY) ?? 0);
    return Date.now() - last >= RELOAD_WINDOW_MS;
  } catch {
    // Sin sessionStorage no hay forma de cortar un loop de recargas.
    return false;
  }
}

export function reloadForChunkError(): void {
  try {
    window.sessionStorage.setItem(RELOAD_KEY, String(Date.now()));
  } catch {
    return;
  }
  window.location.reload();
}
