import type { Lado, MovimientoResuelto } from './tipos';
import { tieneImagen } from './imagenes';

/**
 * Videos reales del movimiento (grabados y pasados por el pipeline de
 * animación), como reemplazo del pictograma SVG cuando existen.
 *
 * Se guardan en /public/ejercicios/<id>.webm y <id>.mp4 — el nombre del archivo
 * es el mismo `id` del ejercicio en el catálogo (data/ejercicios.ts). El .mp4 es
 * el respaldo para Safari viejo, que no reproduce WebM. Si un id no está en este
 * set, se sigue usando el Pictograma SVG de siempre.
 */

const VIDEOS_DISPONIBLES = new Set<string>([
  'swing',
  'flexion',
  'remo-balistico',
  'sentadilla',
  'push-press',
  'clean-press',
  'sentadilla-rack',
  'sentadilla-pausa',
  'jalon-alto',
  'remo',
  'curl-biceps',
  'sentadilla-mesero',
]);

/**
 * Ejercicios a una mano con un video por lado: además de <id> (una repetición con
 * la derecha y una con la izquierda) existen <id>-derecha e <id>-izquierda, que se
 * usan cuando el paso dice con qué mano va.
 */
const VIDEOS_POR_LADO = new Set<string>(['jalon-alto', 'remo', 'sentadilla-mesero']);

/**
 * Alias temporales: ejercicios que todavía no tienen su propio video grabado,
 * pero se parecen lo suficiente a otro que sí tiene como para prestarle el
 * video mientras tanto. Sacar la entrada de acá en cuanto se grabe el propio.
 */
const ALIAS_VIDEO: Record<string, string> = {
  'remo-gorila': 'remo',
};

function idVideo(ejercicioId: string): string {
  return ALIAS_VIDEO[ejercicioId] ?? ejercicioId;
}

export function tieneVideo(ejercicioId: string): boolean {
  return VIDEOS_DISPONIBLES.has(idVideo(ejercicioId));
}

export function fuentesVideo(ejercicioId: string, lado?: Lado) {
  const id = idVideo(ejercicioId);
  const porLado = VIDEOS_POR_LADO.has(id);
  const unaMano = porLado && (lado === 'derecha' || lado === 'izquierda');
  const archivo = unaMano ? `${id}-${lado}` : id;
  return {
    webm: `/ejercicios/${archivo}.webm`,
    mp4: `/ejercicios/${archivo}.mp4`,
    /** Repeticiones que muestra una pasada del video (2 = una por mano). */
    reps: porLado && !unaMano ? 2 : 1,
  };
}

/** Video o imagen: cualquier cosa que la demo grande pueda mostrar en vez del
 *  pictograma SVG. */
export function tieneDemo(ejercicioId: string): boolean {
  return tieneVideo(ejercicioId) || tieneImagen(ejercicioId);
}

/** Posiciones (dentro de la lista) de los movimientos que tienen video o imagen. */
export function indicesConVideo(movs: MovimientoResuelto[]): number[] {
  return movs.flatMap((m, i) => (tieneDemo(m.ejercicio.id) ? [i] : []));
}

/** El movimiento que muestra la demo grande: el pedido si tiene video o imagen,
 *  si no el primero que sí tenga. -1 si ninguno tiene. */
export function demoResuelta(movs: MovimientoResuelto[], pedido: number): number {
  const conDemo = indicesConVideo(movs);
  if (conDemo.length === 0) return -1;
  return conDemo.includes(pedido) ? pedido : conDemo[0];
}
