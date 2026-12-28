/**
 * Imágenes estáticas del movimiento (una o más posturas clave, no un video),
 * como paso intermedio entre el pictograma SVG dibujado y el video real.
 *
 * Se guardan en /public/ejercicios/<id>.webp — el nombre del archivo es el
 * mismo `id` del ejercicio en el catálogo (data/ejercicios.ts). Si un id no
 * está en este set (o ya tiene video), se sigue usando el Pictograma SVG.
 *
 * Algunos ejercicios tienen más de una imagen (p. ej. la posición de abajo y
 * la de arriba de un peso muerto): esas se guardan como <id>.webp, <id>-2.webp,
 * <id>-3.webp... y FRAMES dice cuántas tiene. EjercicioVisual y Demo las
 * alternan en loop para simular el movimiento mientras no hay video real.
 */

const IMAGENES_DISPONIBLES = new Set<string>([
  'peso-muerto',
  'clean',
  'curl-biceps',
  'curl-bajo',
  'curl-alto',
  'curl-full',
  'iso-curl',
  'halo-extendido',
  'escalada-montana',
  'caminata-montana',
  'figura-ocho',
  'toque-hombro',
  'flexion-hindu',
  'marcha',
  'jalon-alto',
  'remo-cosaco',
  'clean-sentadilla',
  'estocada-reversa-giro',
  'half-snatch',
  'swing-curl',
  'empuje',
  'piernas-sobre-kb',
  'press-mesero-alternado',
  'sentadilla-cosaca',
  'remo',
  'empuje-mesero',
  'hollow-rock',
  'codo-rodilla',
]);

/** Ejercicios con más de una imagen (cuántas), en el orden en que deben
 *  alternarse para que se vea como el movimiento. Un id que no aparece acá
 *  tiene una sola. */
const FRAMES: Record<string, number> = {
  'peso-muerto': 2,
  'clean': 2,
  'curl-bajo': 2,
  'curl-alto': 2,
  'curl-biceps': 2,
  'curl-full': 2,
  'flexion-hindu': 2,
  'remo-cosaco': 2,
  remo: 2,
  'jalon-alto': 2,
  'clean-sentadilla': 5,
  'estocada-reversa-giro': 3,
  'half-snatch': 4,
  'swing-curl': 6,
  'halo-extendido': 4,
  'empuje': 2,
  'piernas-sobre-kb': 2,
  'press-mesero-alternado': 5,
  'sentadilla-cosaca': 2,
  'empuje-mesero': 2,
};

/** Ejercicios cuyas repeticiones alternan dirección (ida, vuelta, ida...) en vez de repetir el recorrido. */
const VAIVEN = new Set<string>(['halo-extendido']);

export function esVaiven(ejercicioId: string): boolean {
  return VAIVEN.has(ejercicioId);
}

/** Ejercicios que usan las imágenes de otro (misma postura, o todavía sin las propias). */
const ALIAS_IMAGEN: Record<string, string> = {
  'estocada-reversa': 'estocada-reversa-giro',
};

function idImagen(ejercicioId: string): string {
  return ALIAS_IMAGEN[ejercicioId] ?? ejercicioId;
}

export function tieneImagen(ejercicioId: string): boolean {
  return IMAGENES_DISPONIBLES.has(idImagen(ejercicioId));
}

/** Todas las imágenes del ejercicio, en orden de reproducción; un solo
 *  elemento salvo que tenga varios frames declarados en FRAMES. */
export function fuentesImagen(ejercicioId: string): string[] {
  const id = idImagen(ejercicioId);
  const n = FRAMES[id] ?? 1;
  return Array.from({ length: n }, (_, i) =>
    i === 0 ? `/ejercicios/${id}.webp` : `/ejercicios/${id}-${i + 1}.webp`,
  );
}

/** La primera imagen sola, para donde solo hace falta una miniatura estática. */
export function fuenteImagen(ejercicioId: string): string {
  return fuentesImagen(ejercicioId)[0];
}
