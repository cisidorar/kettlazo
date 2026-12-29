import type { Lado } from './tipos';

/**
 * Renders con fondo transparente que se paran sobre el piso de la escena.
 * Para sumar uno: dejar `<nombre>.webm` y `<nombre>.mov` en /public/figuras y agregar el nombre aquí.
 * El nombre es el id del ejercicio, o `<id>-derecha` / `<id>-izquierda` si cambia según la mano.
 * Mientras un ejercicio no esté en la lista, la escena muestra el aviso "Aquí va tu render".
 */
const RENDERS = new Set<string>([
  'clean-derecha',
  'clean-izquierda',
  'curl-biceps',
  'empuje-derecha',
  'empuje-izquierda',
  'empuje-mesero-derecha',
  'empuje-mesero-izquierda',
  'flexion',
  'flexion-hindu',
  'jalon-alto-derecha',
  'jalon-alto-izquierda',
  'remo-derecha',
  'remo-izquierda',
  'sentadilla',
  'sentadilla-mesero-derecha',
  'sentadilla-mesero-izquierda',
  'sentadilla-pausa',
  'swing',
  'swing-derecha',
  'swing-izquierda',
  'toque-hombro',
]);

/** Ejercicios que usan el video de otro. */
const MISMO_VIDEO: Record<string, string> = { 'push-press': 'empuje-mesero' };

/** Mantenciones: una imagen quieta (en /public/figuras) en vez de video. */
const QUIETAS: Record<string, string> = { 'iso-curl': 'iso-curl', 'iso-curl-medio': 'iso-curl' };

/** Safari y la app de Mac no leen la transparencia del .webm: necesitan HEVC en .mov. */
function esWebKit(): boolean {
  if (typeof navigator === 'undefined') return false;
  return /AppleWebKit/.test(navigator.userAgent) && !/Chrom(e|ium)|Edg|Android/.test(navigator.userAgent);
}

export function figuraDe(ejercicioId: string, lado?: Lado): string | null {
  if (QUIETAS[ejercicioId]) return `/figuras/${QUIETAS[ejercicioId]}.png`;
  const id = MISMO_VIDEO[ejercicioId] ?? ejercicioId;
  const opciones = [`${id}-${lado}`, id];
  // Sin mano indicada y con un video por lado: se muestra la derecha.
  if (lado !== 'izquierda') opciones.push(`${id}-derecha`);
  const nombre = opciones.find((n) => RENDERS.has(n));
  return nombre ? `/figuras/${nombre}.${esWebKit() ? 'mov' : 'webm'}` : null;
}
