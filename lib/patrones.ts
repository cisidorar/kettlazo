/**
 * Patrón de movimiento de cada ejercicio. Sirve para la miniatura de color,
 * las zonas que trabaja una sesión y la ficha del ejercicio. Si un ejercicio
 * nuevo no aparece aquí, cae en 'potencia'.
 */

export type Patron = 'potencia' | 'piernas' | 'hombros' | 'espalda' | 'core' | 'brazos';

export const PATRONES: Record<Patron, { etiqueta: string; color: string; descripcion: string }> = {
  potencia: { etiqueta: 'Potencia', color: '#4cc3ff', descripcion: 'Balísticos: la fuerza sale de la cadera' },
  piernas: { etiqueta: 'Piernas', color: '#f5b544', descripcion: 'Sentadillas, estocadas y bisagra' },
  hombros: { etiqueta: 'Hombros', color: '#8b9dff', descripcion: 'Empujes sobre la cabeza' },
  espalda: { etiqueta: 'Espalda', color: '#a78bfa', descripcion: 'Remos y tracción' },
  core: { etiqueta: 'Core', color: '#34d399', descripcion: 'Estabilidad y peso corporal' },
  brazos: { etiqueta: 'Brazos', color: '#f472b6', descripcion: 'Bíceps y mantenciones' },
};

const MAPA: Record<string, Patron> = {
  swing: 'potencia',
  'h2h-swing': 'potencia',
  'swing-curl': 'potencia',
  'swing-jalon-alto': 'potencia',
  'swing-snatch': 'potencia',
  'jalon-alto': 'potencia',
  'dead-high-pull': 'potencia',
  snatch: 'potencia',
  'dead-snatch': 'potencia',
  clean: 'potencia',
  'clean-sentadilla': 'potencia',
  'figura-ocho': 'potencia',

  'push-press': 'hombros',
  empuje: 'hombros',
  jerk: 'hombros',
  'press-mesero-alternado': 'hombros',
  'empuje-mesero': 'hombros',
  'halo-extendido': 'hombros',
  'aperturas-kettlebell': 'hombros',
  'clean-tactico-press': 'potencia',

  remo: 'espalda',
  'remo-balistico': 'espalda',
  'remo-cosaco': 'espalda',
  'remo-gorila': 'espalda',

  sentadilla: 'piernas',
  'sentadilla-pausa': 'piernas',
  'sentadilla-rack': 'piernas',
  'sentadilla-mesero': 'piernas',
  'sentadilla-boxeador': 'piernas',
  'sentadilla-cosaca': 'piernas',
  'sentadilla-peso-corporal': 'piernas',
  'peso-muerto': 'piernas',
  'peso-muerto-escalonado': 'piernas',
  'estocada-maletin': 'piernas',
  'estocada-reversa-peso-muerto': 'piernas',
  'sentadilla-unilateral': 'piernas',
  'paso-lateral': 'piernas',
  marcha: 'piernas',
  'bring-sally-up': 'piernas',

  'curl-biceps': 'brazos',
  'iso-curl': 'brazos',
  'curl-bajo': 'brazos',
  'curl-alto': 'brazos',
  'curl-full': 'brazos',
  'iso-curl-medio': 'brazos',
  'curl-jalones': 'brazos',

  flexion: 'core',
  'flexion-hindu': 'core',
  'toque-hombro': 'core',
  'escalada-montana': 'core',
  'caminata-montana': 'core',
  'piernas-sobre-kb': 'core',
  'toque-kettlebell': 'core',
  'codo-rodilla': 'core',
  'hollow-rock': 'core',
  'sentadilla-somersault': 'piernas',
  'sentadilla-cosaca-sumo': 'piernas',
  'jalon-alto-rodillas': 'potencia',
  'triple-remo-cosaco': 'espalda',
  'remo-balistico-clean': 'espalda',
  'empuje-copa': 'hombros',
  'empuje-largo-mesero': 'hombros',
  'empuje-largo-copa': 'hombros',
  'doble-empuje-alternado': 'hombros',
  'swing-clean': 'potencia',
  'swing-sentadilla': 'potencia',
  'doble-jalon-alternado': 'potencia',
  'doble-remo-gorila-alternado': 'espalda',
  'excavador-tumba': 'core',
  'estocada-reversa': 'piernas',
  'estocada-reversa-giro': 'piernas',
  'curl-tomada-cerrada': 'brazos',
  'clean-press': 'hombros',
  'half-snatch': 'potencia',
  pistolero: 'piernas',
  'empuje-largo': 'hombros',
  molino: 'core',
  'sentadilla-bulgara': 'piernas',
  'bulgara-sin-kb': 'piernas',
  'dead-snatch-empuje': 'potencia',
  'flexion-samurai': 'core',
  'elevacion-piernas': 'core',
  'patada-mariposa': 'core',
  'extension-luchador': 'core',
};

export function patronDe(ejercicioId: string): Patron {
  return MAPA[ejercicioId] ?? 'potencia';
}

export const DESCRIPCION_IMPLEMENTO: Record<string, string> = {
  kb1: 'Una kettlebell',
  kb2: 'Dos kettlebells',
  kb1o2: 'Una o dos kettlebells',
  sinkb: 'Sin kettlebell',
  corporal: 'Peso corporal',
};
