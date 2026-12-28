/**
 * Modelo de datos de Kettlazo.
 *
 * Idea central: un programa es CONTENIDO, no código. Cada sesión es una lista
 * de bloques; el compilador (lib/compilador.ts) traduce cualquier bloque a una
 * lista plana de pasos, y el runner solo sabe de pasos. Agregar un mes nuevo =
 * escribir datos, no tocar la app.
 */

export type Nivel = 'liviano' | 'mediano' | 'pesado';

export const NIVELES: Nivel[] = ['liviano', 'mediano', 'pesado'];

export const ETIQUETA_NIVEL: Record<Nivel, string> = {
  liviano: 'Liviano',
  mediano: 'Mediano',
  pesado: 'Pesado',
};

export type PorNivel<T> = Record<Nivel, T>;

/** Repeticiones: número fijo, texto libre ("10-15", "hasta fallo") o por nivel. */
export type Reps = number | string | PorNivel<number | string>;

/** •  = una kettlebell · •• = dos · •/•• = una o dos · Ø = sin kettlebell */
export type Implemento = 'kb1' | 'kb2' | 'kb1o2' | 'sinkb' | 'corporal';

export const SIMBOLO_IMPLEMENTO: Record<Implemento, string> = {
  kb1: '•',
  kb2: '••',
  kb1o2: '•/••',
  sinkb: 'Ø',
  corporal: '',
};

export const TEXTO_IMPLEMENTO: Record<Implemento, string> = {
  kb1: '1 KB',
  kb2: '2 KB',
  kb1o2: '1–2 KB',
  sinkb: 'Sin KB',
  corporal: '',
};

export type Lado = 'derecha' | 'izquierda' | 'alterna' | 'ambos';

export const ETIQUETA_LADO: Record<Lado, string> = {
  derecha: 'mano derecha',
  izquierda: 'mano izquierda',
  alterna: 'alternando',
  ambos: 'ambos lados',
};

export type Ejercicio = {
  id: string;
  nombre: string;
  implemento: Implemento;
  nota?: string;
};

export type Movimiento = {
  ejercicio: string; // id del catálogo
  reps?: Reps;
  segundos?: number; // trabajo por tiempo
  lado?: Lado;
  nota?: string;
};

/** Un slot = lo que se hace dentro de un minuto de EMOM (puede tener varios movimientos). */
export type Slot = {
  movimientos: Movimiento[];
  etiqueta?: string;
  /** Sobrescriben el trabajo/descanso del bloque para este minuto. */
  trabajoSeg?: number;
  descansoSeg?: number;
};

type BloqueBase = {
  titulo?: string;
  nota?: string;
};

/** EMOM: el ciclo se repite hasta completar los minutos. Un ciclo de 2 slots
 *  cubre el caso "impares / pares" (repetir con la mano contraria). */
export type BloqueEmom = BloqueBase & {
  tipo: 'emom';
  minutos: number;
  ciclo: Slot[];
  /** Trabajo dentro del minuto. Por defecto 60 (todo el minuto). */
  trabajoSeg?: number;
  /** Descanso dentro del minuto. Por defecto 60 - trabajoSeg. */
  descansoSeg?: number;
};

export type BloqueTabata = BloqueBase & {
  tipo: 'tabata';
  intervalos: number;
  trabajoSeg: number;
  descansoSeg: number;
  /** Se rota un movimiento por intervalo. */
  rotacion: Movimiento[];
};

/** Circuito, superset o complex: rondas iguales, avanzas tú. */
export type BloqueCircuito = BloqueBase & {
  tipo: 'circuito';
  rondas: number;
  movimientos: Movimiento[];
  /** Descanso cronometrado sugerido entre rondas. */
  descansoSeg?: number;
  /** Circuito por tiempo: repites la secuencia durante estos minutos, sin contar rondas
   *  (`rondas` se ignora). El reloj corre solo y no se detiene entre rondas. */
  minutos?: number;
};

/** Escalera o circuito descendente: cada ronda trae sus propias repeticiones. */
export type BloqueRondasVariables = BloqueBase & {
  tipo: 'rondas_variables';
  rondas: { etiqueta?: string; movimientos: Movimiento[] }[];
  descansoSeg?: number;
};

/** Prueba de volumen: el reloj corre, tú acumulas peso x reps. */
export type BloqueAmrapVolumen = BloqueBase & {
  tipo: 'amrap_volumen';
  minutos: number;
  movimiento: Movimiento;
};

/** Una fase de una cuenta guiada: lo que ves en pantalla durante `seg` segundos. */
export type FaseCadencia = { fase: 'abajo' | 'arriba' | 'respiro'; seg: number; rep?: number };

/** Repeticiones lentas guiadas por pantalla: ABAJO / ARRIBA con su tiempo y pausas entre bloques
 *  (como el desafío "Bring Sally Up", pero con ritmo propio y sin música). */
export type BloqueCadencia = BloqueBase & {
  tipo: 'cadencia';
  movimiento: Movimiento;
  /** Repeticiones de cada bloque, p. ej. [8, 5, 5, 12]. */
  bloques: number[];
  bajaSeg: number;
  subeSeg: number;
  /** Pausa entre un bloque y el siguiente. */
  respiroSeg: number;
};

export type Bloque =
  | BloqueEmom
  | BloqueTabata
  | BloqueCircuito
  | BloqueRondasVariables
  | BloqueAmrapVolumen
  | BloqueCadencia;

export type Sesion = {
  id: string;
  semana: number;
  letra: 'A' | 'B' | 'C' | 'D';
  nombre?: string;
  resumen?: string;
  /** Número de edición de la revista/programa de donde sale la rutina (se muestra como etiqueta). */
  edicion?: number;
  bloques: Bloque[];
};

export type Programa = {
  id: string;
  nombre: string;
  fuente?: string;
  sesiones: Sesion[];
};

// ---------- salida del compilador ----------

export type MovimientoResuelto = {
  ejercicio: Ejercicio;
  reps?: string;
  segundos?: number;
  lado?: Lado;
  nota?: string;
};

export type Paso = {
  id: string;
  bloqueIdx: number;
  etiquetaBloque: string;
  /** "Vuelta 3 de 7 · minuto 8" */
  contexto: string;
  /** cronometrado: la app avanza sola. autoguiado: avanzas tú. */
  modo: 'cronometrado' | 'autoguiado';
  tipo: 'preparacion' | 'trabajo' | 'descanso';
  duracionSeg?: number;
  movimientos: MovimientoResuelto[];
  nota?: string;
  /** La prueba de volumen pide anotar peso x reps al terminar. */
  registroVolumen?: boolean;
  /** Circuitos: el paso es una ronda completa (toda la secuencia de una vez). */
  ronda?: { n: number; de: number };
  /** Cuenta guiada ABAJO / ARRIBA: la pantalla muestra la fase actual según el tiempo transcurrido. */
  cadencia?: { fases: FaseCadencia[]; totalReps: number };
};
