import type { Lado } from './tipos';

/**
 * Renders con fondo transparente que se paran sobre el piso de la escena.
 * Para sumar uno: dejar `<nombre>.webm` y `<nombre>.mov` en /public/figuras y agregar el nombre aquí.
 * El nombre es el id del ejercicio, o `<id>-derecha` / `<id>-izquierda` si cambia según la mano.
 * Mientras un ejercicio no esté en la lista, la escena muestra el aviso "Aquí va tu render".
 */
const RENDERS = new Set<string>([]);

/** Safari y la app de Mac no leen la transparencia del .webm: necesitan HEVC en .mov. */
function esWebKit(): boolean {
  if (typeof navigator === 'undefined') return false;
  return /AppleWebKit/.test(navigator.userAgent) && !/Chrom(e|ium)|Edg|Android/.test(navigator.userAgent);
}

export function figuraDe(ejercicioId: string, lado?: Lado): string | null {
  const nombre = [`${ejercicioId}-${lado}`, ejercicioId].find((n) => RENDERS.has(n));
  return nombre ? `/figuras/${nombre}.${esWebKit() ? 'mov' : 'webm'}` : null;
}
