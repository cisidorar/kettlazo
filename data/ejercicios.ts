import type { Ejercicio } from '@/lib/tipos';

/** Catálogo de ejercicios. El símbolo de implemento viene del PDF:
 *  • una kettlebell · •• dos · •/•• una o dos · Ø sin kettlebell. */
export const EJERCICIOS: Ejercicio[] = [
  // --- balísticos ---
  { id: 'swing', nombre: 'Swing', implemento: 'kb1o2' },
  { id: 'h2h-swing', nombre: 'Swing H2H', implemento: 'kb1', nota: 'Cambio de mano en el aire' },
  { id: 'swing-curl', nombre: 'Swing a curl de bíceps', implemento: 'kb1' },
  { id: 'swing-jalon-alto', nombre: 'Swing a jalón alto', implemento: 'kb1' },
  { id: 'swing-snatch', nombre: 'Swing a snatch', implemento: 'kb1' },
  { id: 'jalon-alto', nombre: 'Jalón alto', implemento: 'kb1' },
  { id: 'dead-high-pull', nombre: 'Dead High Pull', implemento: 'kb1' },
  { id: 'snatch', nombre: 'Snatch', implemento: 'kb1' },
  { id: 'dead-snatch', nombre: 'Dead Snatch', implemento: 'kb1' },
  { id: 'clean', nombre: 'Clean', implemento: 'kb1o2' },
  { id: 'clean-sentadilla', nombre: 'Clean a sentadilla', implemento: 'kb1o2' },
  { id: 'clean-tactico-press', nombre: 'Clean táctico a press', implemento: 'kb1' },
  { id: 'figura-ocho', nombre: 'Figura ocho', implemento: 'kb1' },

  // --- empujes ---
  { id: 'push-press', nombre: 'Push Press', implemento: 'kb1o2' },
  { id: 'empuje', nombre: 'Empuje', implemento: 'kb1o2' },
  { id: 'jerk', nombre: 'Jerk', implemento: 'kb1' },
  { id: 'press-mesero-alternado', nombre: 'Press de mesero alternado', implemento: 'kb1' },
  { id: 'empuje-mesero', nombre: 'Empuje de mesero', implemento: 'kb1' },
  { id: 'halo-extendido', nombre: 'Halos extendidos', implemento: 'kb1' },
  { id: 'aperturas-kettlebell', nombre: 'Aperturas sobre kettlebell', implemento: 'kb1' },

  // --- tracción ---
  { id: 'remo', nombre: 'Remo', implemento: 'kb1' },
  { id: 'remo-balistico', nombre: 'Remo balístico', implemento: 'kb1' },
  { id: 'remo-cosaco', nombre: 'Remo cosaco', implemento: 'kb1o2' },
  { id: 'remo-gorila', nombre: 'Remo de gorila', implemento: 'kb1o2' },

  // --- piernas ---
  { id: 'sentadilla', nombre: 'Sentadilla', implemento: 'kb1o2' },
  { id: 'sentadilla-pausa', nombre: 'Sentadilla con pausa', implemento: 'kb1' },
  { id: 'sentadilla-rack', nombre: 'Sentadilla en rack', implemento: 'kb1o2' },
  { id: 'sentadilla-mesero', nombre: 'Sentadilla de mesero', implemento: 'kb1' },
  { id: 'sentadilla-boxeador', nombre: 'Sentadilla de boxeador', implemento: 'kb1o2', nota: 'Con dos kettlebells, la mitad de las repeticiones' },
  { id: 'sentadilla-cosaca', nombre: 'Sentadilla cosaca', implemento: 'kb1o2', nota: 'Se puede sustituir por cosaca sumo' },
  { id: 'sentadilla-peso-corporal', nombre: 'Sentadilla', implemento: 'corporal' },
  { id: 'peso-muerto', nombre: 'Peso muerto', implemento: 'kb1o2' },
  { id: 'peso-muerto-escalonado', nombre: 'Peso muerto escalonado', implemento: 'kb1o2' },
  { id: 'estocada-maletin', nombre: 'Estocada maletín', implemento: 'kb1o2' },
  { id: 'estocada-reversa-peso-muerto', nombre: 'Estocada reversa a peso muerto', implemento: 'kb1o2' },
  { id: 'sentadilla-unilateral', nombre: 'Sentadilla unilateral', implemento: 'kb1o2' },
  { id: 'paso-lateral', nombre: 'Paso lateral', implemento: 'kb1' },
  { id: 'marcha', nombre: 'Marcha', implemento: 'kb1' },

  // --- brazos / hipertrofia ---
  { id: 'curl-biceps', nombre: 'Curl de bíceps', implemento: 'kb1' },
  { id: 'curl-bajo', nombre: 'Curl de bíceps bajo', implemento: 'kb1' },
  { id: 'curl-alto', nombre: 'Curl de bíceps alto', implemento: 'kb1' },
  { id: 'curl-full', nombre: 'Full curl de bíceps', implemento: 'kb1' },
  { id: 'iso-curl', nombre: 'Mantención isométrica', implemento: 'kb1', nota: 'Sin soltar la kettlebell' },
  { id: 'iso-curl-medio', nombre: 'Sostén isométrico a medio recorrido', implemento: 'kb1' },
  { id: 'curl-jalones', nombre: 'Curl de jalones', implemento: 'kb1' },

  // --- peso corporal y core ---
  { id: 'flexion', nombre: 'Flexión', implemento: 'corporal' },
  { id: 'flexion-hindu', nombre: 'Flexión hindú', implemento: 'corporal', nota: 'Se pueden apoyar las rodillas' },
  { id: 'toque-hombro', nombre: 'Toque de hombro', implemento: 'corporal' },
  { id: 'escalada-montana', nombre: 'Escaladas de montaña', implemento: 'sinkb' },
  { id: 'caminata-montana', nombre: 'Caminatas de montaña', implemento: 'sinkb' },
  { id: 'piernas-sobre-kb', nombre: 'Piernas sobre kettlebell', implemento: 'sinkb' },
  { id: 'toque-kettlebell', nombre: 'Toque de kettlebell', implemento: 'sinkb' },
  { id: 'codo-rodilla', nombre: 'Codos a rodillas', implemento: 'corporal' },
  { id: 'hollow-rock', nombre: 'Mantención Hollow Rock', implemento: 'corporal' },
  { id: 'extension-luchador', nombre: 'Extensiones de luchador', implemento: 'kb1' },
  { id: 'clean-press', nombre: 'Clean & press', implemento: 'kb1o2' },
  { id: 'half-snatch', nombre: 'Half snatch', implemento: 'kb1' },
  { id: 'pistolero', nombre: 'Pistolero', implemento: 'kb1' },
  { id: 'empuje-largo', nombre: 'Empuje largo', implemento: 'kb1' },
  { id: 'molino', nombre: 'Molino', implemento: 'kb1', nota: 'Repetir con mano contraria' },
  { id: 'sentadilla-bulgara', nombre: 'Sentadilla búlgara', implemento: 'kb1o2', nota: 'Apoya el pie trasero en silla, banquillo o libros' },
  { id: 'bulgara-sin-kb', nombre: 'Búlgara sin kettlebell', implemento: 'corporal' },
  { id: 'dead-snatch-empuje', nombre: 'Dead Snatch + empuje', implemento: 'kb1' },
  { id: 'flexion-samurai', nombre: 'Flexión samurai', implemento: 'corporal' },
  { id: 'elevacion-piernas', nombre: 'Elevaciones de piernas', implemento: 'corporal', nota: 'No es necesario elevar la cadera' },
  { id: 'patada-mariposa', nombre: 'Patadas mariposa', implemento: 'corporal' },
  { id: 'estocada-reversa', nombre: 'Estocada reversa', implemento: 'kb1o2', nota: 'Repetir con mano contraria' },
  { id: 'estocada-reversa-giro', nombre: 'Estocada reversa a giro', implemento: 'kb1' },
  { id: 'curl-tomada-cerrada', nombre: 'Curl de tomada cerrada', implemento: 'kb1' },
  { id: 'sentadilla-somersault', nombre: 'Sentadilla somersault', implemento: 'kb1' },
  { id: 'sentadilla-cosaca-sumo', nombre: 'Sentadilla cosaca sumo', implemento: 'kb1o2' },
  { id: 'jalon-alto-rodillas', nombre: 'Jalón alto de rodillas', implemento: 'kb1' },
  { id: 'triple-remo-cosaco', nombre: 'Triple remo cosaco', implemento: 'kb1' },
  { id: 'remo-balistico-clean', nombre: 'Remo balístico a clean', implemento: 'kb1' },
  { id: 'empuje-copa', nombre: 'Empuje de copa', implemento: 'kb1o2' },
  { id: 'swing-sentadilla', nombre: 'Swing a sentadilla', implemento: 'kb1o2' },
  { id: 'doble-jalon-alternado', nombre: 'Doble jalón alternado', implemento: 'kb1' },
  { id: 'doble-remo-gorila-alternado', nombre: 'Doble remo de gorila alternado', implemento: 'kb1o2' },
  { id: 'excavador-tumba', nombre: 'Excavador de tumba', implemento: 'kb1' },
  { id: 'bring-sally-up', nombre: 'Bring Sally Up (sentadillas)', implemento: 'corporal', nota: 'Bajas en "down", subes en "up"' },
  { id: 'tridentes-acero', nombre: 'Tridentes de acero', implemento: 'kb1', nota: 'Cada lado cuenta 1' },
  { id: 'molino-rodilla', nombre: 'Molino de rodilla', implemento: 'kb1', nota: 'Repetir con mano contraria' },
  { id: 'figura-ocho-clean', nombre: 'Figura ocho a clean', implemento: 'kb1', nota: 'Termina en posición de mesero' },
  { id: 'empuje-largo-mesero', nombre: 'Empuje largo de mesero', implemento: 'kb1' },
  { id: 'empuje-largo-copa', nombre: 'Empuje largo de copa', implemento: 'kb1' },
  { id: 'doble-empuje-alternado', nombre: 'Doble empuje alternado', implemento: 'kb2' },
  { id: 'swing-clean', nombre: 'Swing a clean', implemento: 'kb1' },
  { id: 'caminata-gusano', nombre: 'Caminata de gusano', implemento: 'corporal' },
];

const PORiD = new Map(EJERCICIOS.map((e) => [e.id, e]));

export function ejercicio(id: string): Ejercicio {
  const e = PORiD.get(id);
  if (!e) throw new Error(`Ejercicio desconocido: ${id}`);
  return e;
}

export function existeEjercicio(id: string): boolean {
  return PORiD.has(id);
}
