/**
 * Pictograma por ejercicio: qué postura dibujar mientras entrenas, para que
 * reconozcas el movimiento aunque no sepas todavía cómo se llama.
 *
 * No usamos fotos: son ilustraciones propias (figura de línea), livianas y
 * coherentes con el resto de la app. Varios ejercicios comparten postura
 * cuando el gesto es el mismo (todas las variantes de swing, por ejemplo).
 */

export const POSES = [
  'swing',
  'jalon',
  'snatch',
  'clean',
  'figura8',
  'press',
  'halo',
  'remo',
  'sentadilla',
  'sentadilla-cosaca',
  'sentadilla-corporal',
  'peso-muerto',
  'peso-muerto-un-pie',
  'estocada',
  'marcha',
  'curl',
  'flexion',
  'flexion-hindu',
  'plancha',
  'escalada',
  'hollow',
  'extension',
] as const;

export type Pose = (typeof POSES)[number];

const POSE_POR_ID: Record<string, Pose> = {
  // balísticos
  swing: 'swing',
  'h2h-swing': 'swing',
  'swing-curl': 'swing',
  'swing-jalon-alto': 'jalon',
  'jalon-alto': 'jalon',
  'dead-high-pull': 'jalon',
  'swing-snatch': 'snatch',
  snatch: 'snatch',
  'dead-snatch': 'snatch',
  clean: 'clean',
  'clean-sentadilla': 'clean',
  'figura-ocho': 'figura8',

  // empujes
  'push-press': 'press',
  empuje: 'press',
  jerk: 'press',
  'press-mesero-alternado': 'press',
  'empuje-mesero': 'press',
  'empuje-largo-mesero': 'press',
  'empuje-largo-copa': 'press',
  'doble-empuje-alternado': 'press',
  'swing-clean': 'clean',
  'halo-extendido': 'halo',
  'aperturas-kettlebell': 'halo',
  'clean-tactico-press': 'press',

  // tracción
  remo: 'remo',
  'remo-balistico': 'remo',
  'remo-cosaco': 'remo',
  'remo-gorila': 'remo',

  // piernas
  sentadilla: 'sentadilla',
  'sentadilla-pausa': 'sentadilla',
  'sentadilla-rack': 'sentadilla',
  'sentadilla-mesero': 'sentadilla',
  'sentadilla-boxeador': 'sentadilla',
  'sentadilla-cosaca': 'sentadilla-cosaca',
  'sentadilla-peso-corporal': 'sentadilla-corporal',
  'peso-muerto': 'peso-muerto',
  'peso-muerto-escalonado': 'peso-muerto-un-pie',
  'estocada-maletin': 'estocada',
  'estocada-reversa-peso-muerto': 'estocada',
  'sentadilla-unilateral': 'sentadilla',
  'paso-lateral': 'marcha',
  marcha: 'marcha',

  // brazos
  'curl-biceps': 'curl',
  'iso-curl': 'curl',
  'curl-bajo': 'curl',
  'curl-alto': 'curl',
  'curl-full': 'curl',
  'iso-curl-medio': 'curl',
  'curl-jalones': 'jalon',

  // peso corporal y core
  flexion: 'flexion',
  'flexion-hindu': 'flexion-hindu',
  'toque-hombro': 'plancha',
  'escalada-montana': 'escalada',
  'caminata-montana': 'escalada',
  'piernas-sobre-kb': 'plancha',
  'toque-kettlebell': 'plancha',
  'codo-rodilla': 'escalada',
  'hollow-rock': 'hollow',
  'sentadilla-somersault': 'sentadilla',
  'sentadilla-cosaca-sumo': 'sentadilla-cosaca',
  'jalon-alto-rodillas': 'jalon',
  'triple-remo-cosaco': 'remo',
  'remo-balistico-clean': 'remo',
  'empuje-copa': 'press',
  'swing-sentadilla': 'swing',
  'doble-jalon-alternado': 'jalon',
  'doble-remo-gorila-alternado': 'remo',
  'excavador-tumba': 'peso-muerto',
  'estocada-reversa': 'estocada',
  'estocada-reversa-giro': 'estocada',
  'curl-tomada-cerrada': 'curl',
  'clean-press': 'press',
  'half-snatch': 'snatch',
  pistolero: 'sentadilla',
  'empuje-largo': 'press',
  molino: 'extension',
  'sentadilla-bulgara': 'estocada',
  'bulgara-sin-kb': 'estocada',
  'dead-snatch-empuje': 'snatch',
  'flexion-samurai': 'flexion',
  'elevacion-piernas': 'hollow',
  'patada-mariposa': 'hollow',
  'extension-luchador': 'extension',
  'bring-sally-up': 'sentadilla-corporal',
  'tridentes-acero': 'hollow',
  'molino-rodilla': 'extension',
  'figura-ocho-clean': 'figura8',
  'caminata-gusano': 'plancha',
};

export function poseDe(ejercicioId: string): Pose {
  return POSE_POR_ID[ejercicioId] ?? 'swing';
}
