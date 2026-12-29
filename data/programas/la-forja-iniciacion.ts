import type { Programa, Sesion } from '@/lib/tipos';

/**
 * Bells and Gains — semanas de iniciación 1 a 4.
 * entrenamientos de 4 por semana. Transcrito del PDF del programa.
 */

const semana1: Sesion[] = [
  {
    id: 'i1-a',
    semana: 1,
    letra: 'A',
    nombre: 'Polo Sur',
    resumen: 'EMOM de 21 minutos · 7 vueltas de un ciclo de 3 minutos',
    bloques: [
      {
        tipo: 'emom',
        titulo: 'EMOM 21 minutos',
        minutos: 21,
        ciclo: [
          { movimientos: [{ ejercicio: 'swing', reps: { liviano: 15, mediano: 12, pesado: 9 } }] },
          { movimientos: [{ ejercicio: 'sentadilla-pausa', reps: { liviano: 15, mediano: 12, pesado: 12 } }] },
          // El PDF solo trae el total (10/8/6, como dead high pull); Cas confirmó que es mitad por lado.
          { movimientos: [{ ejercicio: 'jalon-alto', reps: { liviano: '10 (5/5)', mediano: '8 (4/4)', pesado: '6 (3/3)' } }] },
        ],
      },
    ],
  },
  {
    id: 'i1-b',
    semana: 1,
    letra: 'B',
    nombre: 'Reino Tierra',
    resumen: 'EMOM de 18 minutos + bonus de hipertrofia',
    bloques: [
      {
        tipo: 'emom',
        titulo: 'EMOM 18 minutos',
        minutos: 18,
        ciclo: [
          {
            etiqueta: 'Minutos impares',
            movimientos: [
              { ejercicio: 'remo', reps: 5, lado: 'derecha' },
              { ejercicio: 'swing', reps: 4, lado: 'derecha' },
              { ejercicio: 'jalon-alto', reps: 3, lado: 'derecha' },
              { ejercicio: 'sentadilla-mesero', reps: 2, lado: 'derecha' },
            ],
          },
          {
            etiqueta: 'Minutos pares',
            movimientos: [
              { ejercicio: 'remo', reps: 5, lado: 'izquierda' },
              { ejercicio: 'swing', reps: 4, lado: 'izquierda' },
              { ejercicio: 'jalon-alto', reps: 3, lado: 'izquierda' },
              { ejercicio: 'sentadilla-mesero', reps: 2, lado: 'izquierda' },
            ],
          },
        ],
      },
      {
        tipo: 'circuito',
        titulo: 'Bonus de hipertrofia',
        nota: 'Escoge un peso que te permita terminar la ronda sin soltar la kettlebell',
        rondas: 3,
        movimientos: [
          { ejercicio: 'curl-biceps', reps: 8 },
          { ejercicio: 'iso-curl', reps: 8 },
          { ejercicio: 'curl-biceps', reps: 6 },
        ],
        descansoSeg: 45,
      },
    ],
  },
  {
    id: 'i1-c',
    semana: 1,
    letra: 'C',
    nombre: 'Nación del Fuego',
    resumen: 'Tres circuitos de 3 rondas cada uno',
    bloques: [
      {
        tipo: 'circuito',
        titulo: 'Circuito 1 · peso corporal',
        nota: 'Versión adaptada: apoya las rodillas y haz 6 repeticiones',
        rondas: 3,
        movimientos: [
          { ejercicio: 'flexion-hindu', reps: 8 },
          { ejercicio: 'toque-hombro', reps: 8 },
          { ejercicio: 'flexion', reps: 8 },
          { ejercicio: 'toque-hombro', reps: 8 },
        ],
        descansoSeg: 45,
      },
      {
        tipo: 'circuito',
        titulo: 'Circuito 2',
        rondas: 3,
        movimientos: [
          { ejercicio: 'remo-cosaco', reps: { liviano: 20, mediano: 16, pesado: 12 } },
          { ejercicio: 'peso-muerto-escalonado', reps: { liviano: '16 (8/8)', mediano: '12 (6/6)', pesado: '8 (4/4)' } },
        ],
        descansoSeg: 45,
      },
      {
        tipo: 'circuito',
        titulo: 'Circuito 3',
        rondas: 3,
        movimientos: [
          { ejercicio: 'sentadilla-rack', reps: { liviano: '16 (8/8)', mediano: '12 (6/6)', pesado: '8 (4/4)' } },
          { ejercicio: 'swing-curl', reps: { liviano: 12, mediano: 10, pesado: 8 } },
        ],
        descansoSeg: 45,
      },
    ],
  },
  {
    id: 'i1-d',
    semana: 1,
    letra: 'D',
    nombre: 'Templo Aire del Sur',
    resumen: 'EMOM de 21 minutos · ciclo de 3 con trabajo por tiempo',
    bloques: [
      {
        tipo: 'emom',
        titulo: 'EMOM 21 minutos',
        minutos: 21,
        ciclo: [
          { movimientos: [{ ejercicio: 'clean-sentadilla', reps: { liviano: 12, mediano: 10, pesado: 8 } }] },
          { movimientos: [{ ejercicio: 'halo-extendido', reps: { liviano: 14, mediano: 12, pesado: 10 } }] },
          {
            trabajoSeg: 30,
            descansoSeg: 30,
            movimientos: [{ ejercicio: 'escalada-montana', segundos: 30 }],
          },
        ],
      },
    ],
  },
];

const semana2: Sesion[] = [
  {
    id: 'i2-a',
    semana: 2,
    letra: 'A',
    nombre: 'Látigo de agua',
    resumen: 'Tabata de 4 minutos + bloque de 4 rondas',
    bloques: [
      {
        tipo: 'tabata',
        titulo: 'Tabata · 4 minutos',
        nota: 'Mismo peso durante todo el Tabata. Máximas repeticiones posibles en cada intervalo.',
        intervalos: 8,
        trabajoSeg: 20,
        descansoSeg: 10,
        rotacion: [
          { ejercicio: 'peso-muerto', reps: 'Máximas', lado: 'derecha' },
          { ejercicio: 'swing', reps: 'Máximas', lado: 'derecha' },
          { ejercicio: 'push-press', reps: 'Máximas', lado: 'derecha' },
          { ejercicio: 'sentadilla-rack', reps: 'Máximas', lado: 'derecha' },
          { ejercicio: 'peso-muerto', reps: 'Máximas', lado: 'izquierda' },
          { ejercicio: 'swing', reps: 'Máximas', lado: 'izquierda' },
          { ejercicio: 'push-press', reps: 'Máximas', lado: 'izquierda' },
          { ejercicio: 'sentadilla-rack', reps: 'Máximas', lado: 'izquierda' },
        ],
      },
      {
        tipo: 'circuito',
        titulo: 'Bloque de 4 rondas',
        nota: 'Puedes escoger un peso diferente para cada ronda y descansar según necesidad',
        rondas: 4,
        movimientos: [
          { ejercicio: 'remo-gorila', reps: { liviano: 16, mediano: 12, pesado: 8 } },
          { ejercicio: 'estocada-maletin', reps: { liviano: '16 (8/8)', mediano: '14 (7/7)', pesado: '12 (6/6)' } },
          { ejercicio: 'push-press', reps: { liviano: '12 (6/6)', mediano: '10 (5/5)', pesado: '8 (4/4)' } },
        ],
        // Sin descanso fijo: la nota ya dice "descansar según necesidad".
      },
    ],
  },
  {
    id: 'i2-b',
    semana: 2,
    letra: 'B',
    nombre: 'La Bandida Ciega',
    resumen: 'EMOM de 18 minutos + bonus de tren inferior',
    bloques: [
      {
        tipo: 'emom',
        titulo: 'EMOM 18 minutos',
        nota: 'Original del programa: snatch. Lo reemplacé por jalón alto (high pull) hasta dominar el snatch.',
        minutos: 18,
        ciclo: [
          {
            etiqueta: 'Minutos impares',
            movimientos: [
              { ejercicio: 'remo', /* ORIGINAL: remo-balistico */ reps: 6, lado: 'derecha' },
              { ejercicio: 'swing', reps: 4, lado: 'derecha' },
              // ORIGINAL: snatch (aún no lo hago; volver a 'snatch' cuando lo domine). Después pasó por half-snatch y clean; ahora es jalon-alto.
              { ejercicio: 'jalon-alto', reps: 2, lado: 'derecha' },
            ],
          },
          {
            etiqueta: 'Minutos pares',
            movimientos: [
              { ejercicio: 'remo', /* ORIGINAL: remo-balistico */ reps: 6, lado: 'izquierda' },
              { ejercicio: 'swing', reps: 4, lado: 'izquierda' },
              // ORIGINAL: snatch (aún no lo hago; volver a 'snatch' cuando lo domine). Después pasó por half-snatch y clean; ahora es jalon-alto.
              { ejercicio: 'jalon-alto', reps: 2, lado: 'izquierda' },
            ],
          },
        ],
      },
      {
        tipo: 'circuito',
        titulo: 'Bonus de tren inferior',
        rondas: 1,
        movimientos: [{ ejercicio: 'bring-sally-up', reps: 'Una canción completa' }],
      },
    ],
  },
  {
    id: 'i2-c',
    semana: 2,
    letra: 'C',
    nombre: 'Agni Kai',
    resumen: 'EMOM de 20 minutos · 30 s de trabajo y 30 s de descanso',
    bloques: [
      {
        tipo: 'emom',
        titulo: 'EMOM 20 minutos',
        minutos: 20,
        trabajoSeg: 30,
        descansoSeg: 30,
        ciclo: [
          { movimientos: [{ ejercicio: 'h2h-swing', segundos: 30 }] },
          { movimientos: [{ ejercicio: 'clean-sentadilla', segundos: 30 }] },
          { movimientos: [{ ejercicio: 'press-mesero-alternado', segundos: 30 }] },
          { movimientos: [{ ejercicio: 'piernas-sobre-kb', segundos: 30 }] },
        ],
      },
    ],
  },
  {
    id: 'i2-d',
    semana: 2,
    letra: 'D',
    nombre: 'La patineta de aire',
    resumen: 'Circuito descendente de 6 rondas',
    bloques: [
      {
        tipo: 'rondas_variables',
        titulo: 'Circuito descendente',
        nota: 'La ronda 1 va con remos y toques de hombro; desde la ronda 2 son flexiones y piernas sobre kettlebell (así aparece en el programa). En esta rutina el programa pide swing a snatch; lo reemplacé por jalón alto (high pull) hasta dominar el snatch.',
        descansoSeg: 45,
        rondas: [
          {
            etiqueta: 'Ronda 1',
            movimientos: [
              { ejercicio: 'jalon-alto', /* ORIGINAL: swing-snatch */ reps: '12 (6/6)' },
              { ejercicio: 'sentadilla-rack', reps: '20 (10/10)' },
              { ejercicio: 'remo', /* ORIGINAL: remo-balistico */ reps: 20 },
              { ejercicio: 'toque-hombro', reps: 20 },
            ],
          },
          {
            etiqueta: 'Ronda 2',
            movimientos: [
              { ejercicio: 'jalon-alto', /* ORIGINAL: swing-snatch */ reps: '10 (5/5)' },
              { ejercicio: 'sentadilla-rack', reps: '18 (9/9)' },
              { ejercicio: 'flexion', reps: 18 },
              { ejercicio: 'piernas-sobre-kb', reps: 20 },
            ],
          },
          {
            etiqueta: 'Ronda 3',
            movimientos: [
              { ejercicio: 'jalon-alto', /* ORIGINAL: swing-snatch */ reps: '8 (4/4)' },
              { ejercicio: 'sentadilla-rack', reps: '16 (8/8)' },
              { ejercicio: 'flexion', reps: 16 },
              { ejercicio: 'piernas-sobre-kb', reps: 20 },
            ],
          },
          {
            etiqueta: 'Ronda 4',
            movimientos: [
              { ejercicio: 'jalon-alto', /* ORIGINAL: swing-snatch */ reps: '6 (3/3)' },
              { ejercicio: 'sentadilla-rack', reps: '14 (7/7)' },
              { ejercicio: 'flexion', reps: 14 },
              { ejercicio: 'piernas-sobre-kb', reps: 20 },
            ],
          },
          {
            etiqueta: 'Ronda 5',
            movimientos: [
              { ejercicio: 'jalon-alto', /* ORIGINAL: swing-snatch */ reps: '4 (2/2)' },
              { ejercicio: 'sentadilla-rack', reps: '12 (6/6)' },
              { ejercicio: 'flexion', reps: 12 },
              { ejercicio: 'piernas-sobre-kb', reps: 20 },
            ],
          },
          {
            etiqueta: 'Ronda 6',
            movimientos: [
              { ejercicio: 'jalon-alto', /* ORIGINAL: swing-snatch */ reps: '2 (1/1)' },
              { ejercicio: 'sentadilla-rack', reps: '10 (5/5)' },
              { ejercicio: 'flexion', reps: 10 },
              { ejercicio: 'piernas-sobre-kb', reps: 20 },
            ],
          },
        ],
      },
    ],
  },
];

const semana3: Sesion[] = [
  {
    id: 'i3-a',
    semana: 3,
    letra: 'A',
    nombre: 'Pantano brumoso',
    resumen: 'Dos supersets de 6 rondas cada uno',
    bloques: [
      {
        tipo: 'circuito',
        titulo: 'Superset 1 · 6 rondas',
        nota: 'Del primer ejercicio al segundo sin descanso. Con dos kettlebells en la sentadilla de boxeador, haz la mitad de las repeticiones.',
        rondas: 6,
        movimientos: [
          { ejercicio: 'sentadilla-boxeador', reps: 'Hasta fallo técnico · máximo 10 por lado' },
          { ejercicio: 'swing', reps: '10-15', nota: 'Inmediatamente después' },
        ],
        descansoSeg: 60,
      },
      {
        tipo: 'circuito',
        titulo: 'Superset 2 · 6 rondas',
        nota: 'Las sentadillas cosacas pueden sustituirse por cosacas sumo',
        rondas: 6,
        movimientos: [
          { ejercicio: 'sentadilla-cosaca', reps: '10-14' },
          { ejercicio: 'figura-ocho', reps: '16-20', nota: 'Inmediatamente después' },
        ],
        descansoSeg: 60,
      },
    ],
  },
  {
    id: 'i3-b',
    semana: 3,
    letra: 'B',
    nombre: 'Los muros de Ba Sing Se',
    resumen: 'EMOM de 18 minutos + hipertrofia de brazos',
    bloques: [
      {
        tipo: 'emom',
        titulo: 'EMOM 18 minutos',
        minutos: 18,
        ciclo: [
          {
            etiqueta: 'Minutos impares',
            movimientos: [
              { ejercicio: 'swing', reps: 3, lado: 'derecha' },
              { ejercicio: 'jalon-alto', reps: 3, lado: 'derecha' },
              { ejercicio: 'marcha', reps: 6, lado: 'derecha' },
            ],
          },
          {
            etiqueta: 'Minutos pares',
            movimientos: [
              { ejercicio: 'swing', reps: 3, lado: 'izquierda' },
              { ejercicio: 'jalon-alto', reps: 3, lado: 'izquierda' },
              { ejercicio: 'marcha', reps: 6, lado: 'izquierda' },
            ],
          },
        ],
      },
      {
        tipo: 'circuito',
        titulo: 'Hipertrofia de brazos · 3 rondas',
        rondas: 3,
        movimientos: [
          { ejercicio: 'empuje-mesero', reps: 6, nota: 'Bajando en 3 segundos' },
          { ejercicio: 'empuje-mesero', reps: 'Máximas repeticiones' },
        ],
        descansoSeg: 45,
      },
    ],
  },
  {
    id: 'i3-c',
    semana: 3,
    letra: 'C',
    nombre: 'El Espíritu Azul',
    resumen: 'EMOM de 20 minutos · 30 s de trabajo y 30 s de descanso',
    bloques: [
      {
        tipo: 'emom',
        titulo: 'EMOM 20 minutos',
        minutos: 20,
        trabajoSeg: 30,
        descansoSeg: 30,
        ciclo: [
          { movimientos: [{ ejercicio: 'remo-cosaco', segundos: 30 }] },
          { movimientos: [{ ejercicio: 'press-mesero-alternado', segundos: 30 }] },
          { movimientos: [{ ejercicio: 'extension-luchador', segundos: 30 }] },
          { movimientos: [{ ejercicio: 'caminata-montana', segundos: 30 }] },
        ],
      },
    ],
  },
  {
    id: 'i3-d',
    semana: 3,
    letra: 'D',
    nombre: 'El vuelo de Appa',
    resumen: 'Entre 8 y 10 rondas de complex + flexiones',
    bloques: [
      {
        tipo: 'circuito',
        titulo: 'Complex · 8 a 10 rondas',
        nota: 'Si usas ambas kettlebells simultáneamente, haz solo una serie para completar la ronda',
        rondas: 10,
        movimientos: [
          { ejercicio: 'clean', reps: 2, lado: 'derecha' },
          { ejercicio: 'empuje', reps: 1, lado: 'derecha' },
          { ejercicio: 'sentadilla', reps: 3, lado: 'derecha' },
          { ejercicio: 'clean', reps: 2, lado: 'izquierda' },
          { ejercicio: 'empuje', reps: 1, lado: 'izquierda' },
          { ejercicio: 'sentadilla', reps: 3, lado: 'izquierda' },
          { ejercicio: 'flexion', reps: '10-15' },
        ],
        // La tarjeta original no pide un descanso fijo entre rondas: tú decides cuánto
        // descansar según cómo te sientas, y avanzas cuando estés listo.
      },
    ],
  },
];

/**
 * Ediciones 157 y 158 — semanas 4 y 5. Cuatro rutinas (A, B, C y D) sin días
 * fijos. Preparación antes de cada una: Inch Worm Walk, o 3 rondas de un complex
 * de kettlebell liviana. Al terminar cada entrenamiento: movilidad.
 */
const semana4: Sesion[] = [
  {
    id: 'e157-a',
    semana: 4,
    letra: 'A',
    edicion: 157,
    nombre: 'Maestra Katara',
    resumen: 'Cuerpo completo · circuito por tiempo de 30 minutos (Circuito 1, principiante)',
    bloques: [
      {
        tipo: 'circuito',
        titulo: 'Circuito 1 · principiante',
        nota: 'Repite este circuito hasta completar 30 minutos. Avanzados: cambia a pistolero x3, empuje largo x3 y molino x3 (repetir con mano contraria) + 10 a 15 flexiones.',
        minutos: 30,
        rondas: 6,
        movimientos: [
          { ejercicio: 'clean', reps: 5 },
          { ejercicio: 'empuje', reps: 5 },
          { ejercicio: 'sentadilla', reps: 5 },
          { ejercicio: 'swing', reps: 5 },
          { ejercicio: 'flexion', reps: '10 a 15', nota: 'Puedes apoyar rodillas' },
        ],
      },
    ],
  },
  {
    id: 'e157-b',
    semana: 4,
    letra: 'B',
    edicion: 157,
    nombre: 'Guerreras Kyoshi',
    resumen: 'Cuerpo completo + hipertrofia de tren inferior · EMOM de 18 minutos',
    bloques: [
      {
        tipo: 'emom',
        titulo: 'EMOM 18 minutos',
        nota: 'Original del programa: half snatch. Lo reemplacé por jalón alto (high pull) hasta poder hacerlo.',
        minutos: 18,
        ciclo: [
          {
            etiqueta: 'Minutos impares',
            movimientos: [
              { ejercicio: 'clean-press', reps: 2, lado: 'derecha' },
              { ejercicio: 'jalon-alto', /* ORIGINAL: half-snatch */ reps: 3, lado: 'derecha' },
              { ejercicio: 'marcha', reps: 4, lado: 'derecha' },
            ],
          },
          {
            etiqueta: 'Minutos pares',
            movimientos: [
              { ejercicio: 'clean-press', reps: 2, lado: 'izquierda' },
              { ejercicio: 'jalon-alto', /* ORIGINAL: half-snatch */ reps: 3, lado: 'izquierda' },
              { ejercicio: 'marcha', reps: 4, lado: 'izquierda' },
            ],
          },
        ],
      },
      {
        tipo: 'circuito',
        titulo: 'Hipertrofia de tren inferior · 3 rondas',
        nota: 'Repetir con el lado contrario para terminar la ronda. Para elevar el pie usa una silla, un banquillo o libros.',
        rondas: 3,
        movimientos: [
          { ejercicio: 'sentadilla-bulgara', reps: 8 },
          { ejercicio: 'sentadilla-bulgara', segundos: 8, nota: 'Mantención ISO' },
          { ejercicio: 'bulgara-sin-kb', reps: 8 },
          { ejercicio: 'bulgara-sin-kb', segundos: 8, nota: 'Mantención ISO' },
        ],
      },
    ],
  },
  {
    id: 'e157-c',
    semana: 4,
    letra: 'C',
    edicion: 157,
    nombre: 'El Dragón del Oeste',
    resumen: 'Acondicionamiento · EMOM de 24 minutos en 2 bloques',
    bloques: [
      {
        tipo: 'emom',
        titulo: 'Bloque 1 · minutos 1-14',
        nota: '30 s de trabajo, resto del minuto descanso.',
        minutos: 14,
        trabajoSeg: 30,
        descansoSeg: 30,
        ciclo: [
          { etiqueta: 'Minutos impares', movimientos: [{ ejercicio: 'swing-curl', segundos: 30 }] },
          { etiqueta: 'Minutos pares', movimientos: [{ ejercicio: 'sentadilla-pausa', segundos: 30 }] },
        ],
      },
      {
        tipo: 'emom',
        titulo: 'Modo Berserker · minutos 15-24',
        nota: '30 s de trabajo, resto del minuto descanso. Cada minuto cuenta. Original del programa: Dead Snatch + empuje; lo reemplacé por clean & press hasta dominar el snatch.',
        minutos: 10,
        trabajoSeg: 30,
        descansoSeg: 30,
        ciclo: [
          { etiqueta: 'Minutos impares', movimientos: [{ ejercicio: 'clean-press', segundos: 30 /* ORIGINAL: dead-snatch-empuje */ }] },
          { etiqueta: 'Minutos pares', movimientos: [{ ejercicio: 'flexion-samurai', segundos: 30 }] },
        ],
      },
    ],
  },
  {
    id: 'e157-d',
    semana: 4,
    letra: 'D',
    edicion: 157,
    nombre: 'El monje Gyatso',
    resumen: 'Cuerpo completo · 2 circuitos (3 y 5 rondas)',
    bloques: [
      {
        tipo: 'circuito',
        titulo: '1er circuito · 3 rondas · peso corporal',
        rondas: 3,
        movimientos: [
          { ejercicio: 'elevacion-piernas', reps: 10 },
          { ejercicio: 'patada-mariposa', reps: 20 },
        ],
      },
      {
        tipo: 'circuito',
        titulo: '2do circuito · 5 rondas · un peso por ronda',
        nota: 'Descansa lo que necesites entre rondas.',
        rondas: 5,
        movimientos: [
          { ejercicio: 'h2h-swing', reps: 10 },
          { ejercicio: 'remo-cosaco', reps: 10 },
          { ejercicio: 'sentadilla-pausa', reps: 10 },
          { ejercicio: 'toque-kettlebell', reps: 20, nota: 'En plancha, al finalizar cada ronda' },
        ],
      },
    ],
  },
];

const semana5: Sesion[] = [
  {
    id: 'e158-a',
    semana: 5,
    letra: 'A',
    edicion: 158,
    nombre: 'El oasis de los espíritus',
    resumen: 'Cuerpo completo · circuito por tiempo de 30 minutos (Circuito 1, principiante)',
    bloques: [
      {
        tipo: 'circuito',
        titulo: 'Circuito 1 · principiante',
        nota: 'Repite este circuito hasta completar 30 minutos. Descansa lo que necesites entre rondas. Avanzados: 3 snatch, 3 empujes, 3 molinos y 3 estocadas reversas (repetir con mano contraria) + 10 a 14 sentadillas cosacas.',
        minutos: 30,
        rondas: 6,
        movimientos: [
          { ejercicio: 'remo', reps: 5, lado: 'derecha' },
          { ejercicio: 'swing', reps: 4, lado: 'derecha' },
          { ejercicio: 'jalon-alto', reps: 3, lado: 'derecha' },
          { ejercicio: 'sentadilla-mesero', reps: 2, lado: 'derecha' },
          { ejercicio: 'remo', reps: 5, lado: 'izquierda' },
          { ejercicio: 'swing', reps: 4, lado: 'izquierda' },
          { ejercicio: 'jalon-alto', reps: 3, lado: 'izquierda' },
          { ejercicio: 'sentadilla-mesero', reps: 2, lado: 'izquierda' },
          { ejercicio: 'sentadilla-cosaca', reps: '10 a 14' },
        ],
      },
    ],
  },
  {
    id: 'e158-b',
    semana: 5,
    letra: 'B',
    edicion: 158,
    nombre: 'La ciudad de Omashu',
    resumen: 'Cuerpo completo + hipertrofia superior · EMOM de 18 minutos',
    bloques: [
      {
        tipo: 'emom',
        titulo: 'EMOM 18 minutos',
        minutos: 18,
        ciclo: [
          { etiqueta: 'Minutos impares', movimientos: [{ ejercicio: 'clean-sentadilla', reps: '6 a 8' }] },
          { etiqueta: 'Minutos pares', movimientos: [{ ejercicio: 'press-mesero-alternado', reps: '6 a 8' }] },
        ],
      },
      {
        tipo: 'circuito',
        titulo: 'Hipertrofia de tren superior · 3 rondas',
        nota: 'Mientras más lento, mejor.',
        rondas: 3,
        movimientos: [
          { ejercicio: 'curl-biceps', reps: 8 },
          { ejercicio: 'iso-curl', segundos: 8 },
          { ejercicio: 'curl-tomada-cerrada', reps: 8 },
        ],
      },
    ],
  },
  {
    id: 'e158-c',
    semana: 5,
    letra: 'C',
    edicion: 158,
    nombre: 'Los guerreros del Sol',
    resumen: 'Acondicionamiento · EMOM de 24 minutos, ciclo de 3 minutos',
    bloques: [
      {
        tipo: 'emom',
        titulo: 'EMOM 24 minutos',
        nota: 'Repite el ciclo. Cada minuto comienza un nuevo trabajo.',
        minutos: 24,
        ciclo: [
          {
            etiqueta: '1er minuto',
            movimientos: [
              { ejercicio: 'clean-sentadilla', reps: 4 },
              { ejercicio: 'swing', reps: 8 },
            ],
          },
          { etiqueta: '2do minuto', trabajoSeg: 30, descansoSeg: 30, movimientos: [{ ejercicio: 'halo-extendido', segundos: 30 }] },
          { etiqueta: '3er minuto', trabajoSeg: 30, descansoSeg: 30, movimientos: [{ ejercicio: 'piernas-sobre-kb', segundos: 30 }] },
        ],
      },
    ],
  },
  {
    id: 'e158-d',
    semana: 5,
    letra: 'D',
    edicion: 158,
    nombre: 'Isla Templo Aire',
    resumen: 'Cuerpo completo · escalera de 6 rondas',
    bloques: [
      {
        tipo: 'rondas_variables',
        titulo: 'Escalera · 6 rondas',
        nota: 'Original del programa: half snatch. Lo reemplacé por jalón alto (high pull) hasta poder hacerlo.',
        rondas: [
          { n: 20, snatch: '20 (10I/10D)' },
          { n: 18, snatch: '18 (9I/9D)' },
          { n: 16, snatch: '16 (8I/8D)' },
          { n: 14, snatch: '14 (7I/7D)' },
          { n: 12, snatch: '12 (6I/6D)' },
          { n: 10, snatch: '10 (5I/5D)' },
        ].map((r, i) => ({
          etiqueta: `Ronda ${i + 1}`,
          movimientos: [
            { ejercicio: 'swing-curl', reps: r.n },
            { ejercicio: 'jalon-alto', /* ORIGINAL: half-snatch */ reps: r.snatch },
            { ejercicio: 'estocada-reversa-giro', reps: r.n },
            { ejercicio: 'flexion-hindu', reps: '6 a 8' },
          ],
        })),
      },
    ],
  },
];

/**
 * Edición 168 — semana 6. Cuatro rutinas (A, B, C y D). Preparación antes de cada una:
 * Inch Worm Walk, o 3 rondas de un complex de kettlebell liviana. Al terminar: movilidad.
 */
const semana6: Sesion[] = [
  {
    id: 'e168-a',
    semana: 6,
    letra: 'A',
    edicion: 168,
    nombre: 'Brazos de pulpo',
    resumen: 'Tren inferior · 2 súper sets de 6 rondas',
    bloques: [
      {
        tipo: 'circuito',
        titulo: 'Súper set 1 · 6 rondas',
        nota: 'Los dos movimientos seguidos, sin descanso entre ellos. Las sentadillas de boxeador son por lado. Descansa lo que necesites entre rondas y pasa al segundo súper set solo cuando completes las 6.',
        rondas: 6,
        movimientos: [
          { ejercicio: 'sentadilla-boxeador', reps: '6 a 10 (por lado)' },
          { ejercicio: 'swing', reps: 15 },
        ],
      },
      {
        tipo: 'circuito',
        titulo: 'Súper set 2 · 6 rondas',
        nota: 'Encadena los dos movimientos sin descanso. El entrenamiento termina al completar las 6 rondas.',
        rondas: 6,
        movimientos: [
          { ejercicio: 'sentadilla-somersault', reps: 15 },
          { ejercicio: 'sentadilla-cosaca-sumo', reps: '14 a 20' },
        ],
      },
    ],
  },
  {
    id: 'e168-b',
    semana: 6,
    letra: 'B',
    edicion: 168,
    nombre: 'La cueva de los tejones topo',
    resumen: 'Cuerpo completo + hipertrofia de hombros · EMOM de 20 minutos',
    bloques: [
      {
        tipo: 'emom',
        titulo: 'EMOM 20 minutos',
        nota: 'Impar: el complex. Par: la mano contraria. Comienza cada minuto; lo que sobre del minuto, descansas. Diez vueltas completas.',
        minutos: 20,
        ciclo: [
          {
            etiqueta: 'Minutos impares',
            movimientos: [
              { ejercicio: 'remo', reps: 5, lado: 'derecha' },
              { ejercicio: 'swing', reps: 4, lado: 'derecha' },
              { ejercicio: 'jalon-alto', reps: 3, lado: 'derecha' },
              { ejercicio: 'sentadilla-mesero', reps: 2, lado: 'derecha' },
            ],
          },
          {
            etiqueta: 'Minutos pares',
            movimientos: [
              { ejercicio: 'remo', reps: 5, lado: 'izquierda' },
              { ejercicio: 'swing', reps: 4, lado: 'izquierda' },
              { ejercicio: 'jalon-alto', reps: 3, lado: 'izquierda' },
              { ejercicio: 'sentadilla-mesero', reps: 2, lado: 'izquierda' },
            ],
          },
        ],
      },
      {
        tipo: 'tabata',
        titulo: 'Hipertrofia · Hombros de mármol · 8 rondas',
        nota: '20 s de trabajo y 10 de descanso. Impares: jalones. Pares: flexiones.',
        intervalos: 16,
        trabajoSeg: 20,
        descansoSeg: 10,
        rotacion: [
          { ejercicio: 'jalon-alto-rodillas', segundos: 20 },
          { ejercicio: 'flexion', segundos: 20 },
        ],
      },
    ],
  },
  {
    id: 'e168-c',
    semana: 6,
    letra: 'C',
    edicion: 168,
    nombre: 'El aliento del dragón',
    resumen: 'Cuerpo completo · EMOM de 20 minutos, 10 movimientos, 30 s de trabajo y 30 s de descanso',
    bloques: [
      {
        tipo: 'emom',
        titulo: 'EMOM 20 minutos',
        nota: 'Al llegar al minuto 10 vuelves al primer movimiento y repites el ciclo hasta completar las 20 rondas.',
        minutos: 20,
        trabajoSeg: 30,
        descansoSeg: 30,
        ciclo: [
          { etiqueta: 'Minuto 1', movimientos: [{ ejercicio: 'triple-remo-cosaco', segundos: 30 }] },
          { etiqueta: 'Minuto 2', movimientos: [{ ejercicio: 'remo-balistico-clean', segundos: 30 }] },
          { etiqueta: 'Minuto 3', movimientos: [{ ejercicio: 'empuje-copa', segundos: 30 }] },
          { etiqueta: 'Minuto 4', movimientos: [{ ejercicio: 'swing-sentadilla', segundos: 30 }] },
          { etiqueta: 'Minuto 5', movimientos: [{ ejercicio: 'doble-jalon-alternado', segundos: 30 }] },
          { etiqueta: 'Minuto 6', movimientos: [{ ejercicio: 'sentadilla-pausa', segundos: 30 }] },
          { etiqueta: 'Minuto 7', movimientos: [{ ejercicio: 'doble-remo-gorila-alternado', segundos: 30 }] },
          { etiqueta: 'Minuto 8', movimientos: [{ ejercicio: 'excavador-tumba', segundos: 30 }] },
          { etiqueta: 'Minuto 9', movimientos: [{ ejercicio: 'sentadilla-cosaca', segundos: 30 }] },
          { etiqueta: 'Minuto 10', movimientos: [{ ejercicio: 'piernas-sobre-kb', segundos: 30 }] },
        ],
      },
    ],
  },
  {
    id: 'e168-d',
    semana: 6,
    letra: 'D',
    edicion: 168,
    nombre: 'Avatar Yangchen',
    resumen: 'Cuerpo completo · escalera descendente de 6 rondas',
    bloques: [
      {
        tipo: 'rondas_variables',
        titulo: 'Escalera descendente · 6 rondas',
        nota: 'La escalera baja: en la ronda 1 haces 20 repeticiones de cada movimiento, en la 2 dieciocho, y así hasta diez. En jalón alto (antes half snatch) y estocadas las repeticiones son el total, mitad por cada lado. Cierra cada ronda con 6 a 8 flexiones hindúes.',
        rondas: [20, 18, 16, 14, 12, 10].map((n, i) => ({
          etiqueta: `Ronda ${i + 1}`,
          movimientos: [
            { ejercicio: 'swing-curl', reps: n },
            { ejercicio: 'jalon-alto', /* ORIGINAL: half-snatch */ reps: `${n} (${n / 2} por lado)` },
            { ejercicio: 'estocada-reversa-giro', reps: `${n} (${n / 2} por lado)` },
            { ejercicio: 'flexion-hindu', reps: '6 a 8' },
          ],
        })),
      },
    ],
  },
];

/**
 * Edición 173 — semana 7. Cuatro rutinas (A, B, C y D). Preparación antes de cada una:
 * Inch Worm Walk, o 3 rondas de un complex de kettlebell liviana. Al terminar: movilidad.
 * Nota: la edición 169 no está en la carpeta de rutinas, por eso la numeración de semanas salta de la 168 a la 173.
 */
const semana7: Sesion[] = [
  {
    id: 'e173-a',
    semana: 7,
    letra: 'A',
    edicion: 173,
    nombre: 'Polo Norte',
    resumen: 'Cuerpo completo · escalera descendente de 6 rondas',
    bloques: [
      {
        tipo: 'rondas_variables',
        titulo: 'Escalera descendente · 6 rondas',
        rondas: [20, 18, 16, 14, 12, 10].map((n, i) => ({
          etiqueta: `Ronda ${i + 1}`,
          movimientos: [
            { ejercicio: 'swing', reps: `${n} (${n / 2}/${n / 2})` },
            { ejercicio: 'sentadilla', reps: n, nota: 'De copa' },
            { ejercicio: 'push-press', reps: `${n} (${n / 2}/${n / 2})` },
            { ejercicio: 'caminata-montana', reps: n },
          ],
        })),
      },
    ],
  },
  {
    id: 'e173-b',
    semana: 7,
    letra: 'B',
    edicion: 173,
    nombre: 'Metal control',
    resumen: 'EMOM de 18 minutos + desafío Bring Sally Up',
    bloques: [
      {
        tipo: 'emom',
        titulo: 'EMOM 18 minutos',
        nota: 'Una mano por minuto: arrancas el complex al empezar cada minuto y descansas lo que sobre. Nueve vueltas por lado.',
        minutos: 18,
        ciclo: [
          {
            etiqueta: 'Minutos impares',
            movimientos: [
              { ejercicio: 'swing', reps: 3, lado: 'derecha' },
              { ejercicio: 'jalon-alto', reps: 3, lado: 'derecha' },
              { ejercicio: 'empuje-mesero', reps: 3, lado: 'derecha' },
              { ejercicio: 'estocada-reversa', reps: 3, lado: 'derecha' },
            ],
          },
          {
            etiqueta: 'Minutos pares',
            movimientos: [
              { ejercicio: 'swing', reps: 3, lado: 'izquierda' },
              { ejercicio: 'jalon-alto', reps: 3, lado: 'izquierda' },
              { ejercicio: 'empuje-mesero', reps: 3, lado: 'izquierda' },
              { ejercicio: 'estocada-reversa', reps: 3, lado: 'izquierda' },
            ],
          },
        ],
      },
      {
        tipo: 'cadencia',
        titulo: 'Desafío Bring Sally Up · tren inferior',
        movimiento: { ejercicio: 'bring-sally-up', reps: 30 },
        bloques: [8, 5, 5, 12],
        bajaSeg: 3,
        subeSeg: 3,
        respiroSeg: 8,
      },
    ],
  },
  {
    id: 'e173-c',
    semana: 7,
    letra: 'C',
    edicion: 173,
    nombre: 'Relámpago',
    resumen: 'Cuerpo completo · EMOM de 24 minutos, 8 ciclos de 3 minutos',
    bloques: [
      {
        tipo: 'emom',
        titulo: 'EMOM 24 minutos',
        nota: 'Un bloque de tres minutos repetido ocho veces. Empiezas al comenzar cada minuto y descansas lo que sobre. Minuto 1: todo con el mismo lado. Minuto 2: la secuencia con la mano contraria. Minuto 3: flexiones hindúes (puedes apoyar las rodillas). El programa pide snatch; lo reemplacé por jalón alto (high pull) hasta dominar el snatch.',
        minutos: 24,
        ciclo: [
          {
            etiqueta: 'Minuto 1',
            movimientos: [
              { ejercicio: 'clean-press', reps: 3, lado: 'derecha' },
              { ejercicio: 'estocada-reversa', reps: 3, lado: 'derecha' },
              { ejercicio: 'jalon-alto', /* ORIGINAL: snatch */ reps: 3, lado: 'derecha' },
            ],
          },
          {
            etiqueta: 'Minuto 2',
            movimientos: [
              { ejercicio: 'clean-press', reps: 3, lado: 'izquierda' },
              { ejercicio: 'estocada-reversa', reps: 3, lado: 'izquierda' },
              { ejercicio: 'jalon-alto', /* ORIGINAL: snatch */ reps: 3, lado: 'izquierda' },
            ],
          },
          {
            etiqueta: 'Minuto 3',
            movimientos: [{ ejercicio: 'flexion-hindu', reps: '6 a 8' }],
          },
        ],
      },
    ],
  },
  {
    id: 'e173-d',
    semana: 7,
    letra: 'D',
    edicion: 173,
    nombre: 'Proyección espiritual',
    resumen: 'Tren inferior y core · 2 circuitos',
    bloques: [
      {
        tipo: 'circuito',
        titulo: 'Primer circuito · 6 a 8 rondas',
        nota: 'Los cuatro seguidos y las flexiones al cerrar cada ronda (puedes apoyar las rodillas). Elige un peso y descansa lo que necesites entre rondas.',
        rondas: 6,
        movimientos: [
          { ejercicio: 'peso-muerto', reps: '10 por lado' },
          { ejercicio: 'swing', reps: '8 por lado', nota: 'A una mano' },
          { ejercicio: 'clean', reps: 8, nota: 'A dos manos' },
          { ejercicio: 'sentadilla', reps: 8 },
          { ejercicio: 'flexion', reps: 10 },
        ],
      },
      {
        tipo: 'circuito',
        titulo: 'Core de hierro · 3 rondas',
        nota: 'Los dos seguidos, tres rondas. Elige un peso que te deje controlar la bajada: aquí manda el control, no la velocidad. En los tridentes cada lado cuenta 1.',
        rondas: 3,
        movimientos: [
          { ejercicio: 'tridentes-acero', reps: 12 },
          { ejercicio: 'molino-rodilla', reps: '6 (3/3)' },
        ],
      },
    ],
  },
];

/**
 * Edición 174 — semana 8. Cuatro rutinas (A, B, C y D). Preparación antes de cada una:
 * Inch Worm Walk, o 3 rondas de un complex de kettlebell liviana. Al terminar: movilidad.
 */
const semana8: Sesion[] = [
  {
    id: 'e174-a',
    semana: 8,
    letra: 'A',
    edicion: 174,
    nombre: 'Luna y océano',
    resumen: 'Fuerza y movilidad · EMOM de 21 minutos, 7 ciclos de 3 minutos',
    bloques: [
      {
        tipo: 'emom',
        titulo: 'EMOM 21 minutos',
        nota: 'Un ciclo de tres minutos repetido siete veces. Empiezas al comenzar cada minuto y descansas lo que sobre. Minuto 1: complex con tu kettlebell más pesada, 4 pasadas alternando de lado. Minuto 2: 12 repeticiones contando de lado a lado. Minuto 3: 30 s de trabajo y 30 de descanso.',
        minutos: 21,
        ciclo: [
          {
            etiqueta: 'Minuto 1',
            movimientos: [
              { ejercicio: 'pistolero', reps: 1 },
              { ejercicio: 'jalon-alto', reps: 1 },
              { ejercicio: 'clean-press', reps: 1 },
            ],
          },
          {
            etiqueta: 'Minuto 2',
            movimientos: [
              { ejercicio: 'figura-ocho-clean', reps: 12, nota: 'Termina en posición de mesero' },
            ],
          },
          {
            etiqueta: 'Minuto 3',
            trabajoSeg: 30,
            descansoSeg: 30,
            movimientos: [{ ejercicio: 'sentadilla-cosaca', segundos: 30, nota: 'Sin peso' }],
          },
        ],
      },
    ],
  },
  {
    id: 'e174-b',
    semana: 8,
    letra: 'B',
    edicion: 174,
    nombre: 'Zaofu',
    resumen: 'Cuerpo completo · EMOM de 16 minutos + hombros',
    bloques: [
      {
        tipo: 'emom',
        titulo: 'EMOM 16 minutos',
        nota: 'Una mano por minuto: arrancas el complex al empezar cada minuto y descansas lo que sobre. Ocho minutos con cada mano.',
        minutos: 16,
        ciclo: [
          {
            etiqueta: 'Minutos impares',
            movimientos: [
              { ejercicio: 'swing', reps: 4, lado: 'derecha' },
              { ejercicio: 'clean-sentadilla', reps: 4, lado: 'derecha' },
              { ejercicio: 'empuje-mesero', reps: 4, lado: 'derecha' },
            ],
          },
          {
            etiqueta: 'Minutos pares',
            movimientos: [
              { ejercicio: 'swing', reps: 4, lado: 'izquierda' },
              { ejercicio: 'clean-sentadilla', reps: 4, lado: 'izquierda' },
              { ejercicio: 'empuje-mesero', reps: 4, lado: 'izquierda' },
            ],
          },
        ],
      },
      {
        tipo: 'circuito',
        titulo: 'Yugo y lanza · hombros · 3 rondas',
        nota: 'Por ronda: 6 halos y 6 empujes, luego 4 y 4, luego 2 y 2, sin soltar la kettlebell. Descansa lo que necesites y vuelve.',
        rondas: 3,
        movimientos: [
          { ejercicio: 'halo-extendido', reps: '6 · 4 · 2' },
          { ejercicio: 'empuje-copa', reps: '6 · 4 · 2' },
        ],
      },
    ],
  },
  {
    id: 'e174-c',
    semana: 8,
    letra: 'C',
    edicion: 174,
    nombre: 'La isla Ember',
    resumen: 'Cuerpo completo · EMOM de 20 minutos, 10 movimientos',
    bloques: [
      {
        tipo: 'emom',
        titulo: 'EMOM 20 minutos',
        nota: 'Un movimiento al empezar cada minuto y descansas lo que sobre. En los minutos 11 al 20 repites los diez en el mismo orden. El snatch (10 repeticiones, 5 por lado) lo reemplacé por jalón alto (high pull) hasta dominarlo.',
        minutos: 20,
        ciclo: [
          { etiqueta: 'Minuto 1', movimientos: [{ ejercicio: 'swing', reps: 12 }] },
          { etiqueta: 'Minuto 2', movimientos: [{ ejercicio: 'remo-gorila', reps: 10 }] },
          { etiqueta: 'Minuto 3', movimientos: [{ ejercicio: 'sentadilla-cosaca-sumo', reps: 10 }] },
          { etiqueta: 'Minuto 4', movimientos: [{ ejercicio: 'halo-extendido', reps: 10 }] },
          { etiqueta: 'Minuto 5', movimientos: [{ ejercicio: 'sentadilla-somersault', reps: 10 }] },
          { etiqueta: 'Minuto 6', movimientos: [{ ejercicio: 'caminata-gusano', reps: 6 }] },
          { etiqueta: 'Minuto 7', movimientos: [{ ejercicio: 'jalon-alto', /* ORIGINAL: snatch */ reps: '10 (5/5)' }] },
          { etiqueta: 'Minuto 8', movimientos: [{ ejercicio: 'estocada-reversa', reps: 10 }] },
          { etiqueta: 'Minuto 9', movimientos: [{ ejercicio: 'curl-biceps', reps: 10 }] },
          { etiqueta: 'Minuto 10', movimientos: [{ ejercicio: 'toque-kettlebell', reps: 10, nota: 'En plancha' }] },
        ],
      },
    ],
  },
  {
    id: 'e174-d',
    semana: 8,
    letra: 'D',
    edicion: 174,
    nombre: 'Maestro Tenzin',
    resumen: 'Cuerpo completo · 8 rondas',
    bloques: [
      {
        tipo: 'circuito',
        titulo: 'La ronda del caballero · 8 rondas',
        nota: 'Los cinco seguidos y vuelves a empezar. Elige un peso que te deje encadenar la ronda sin soltar la kettlebell y descansa lo que necesites entre rondas. Nivel élite: 10 rondas. Las flexiones pueden ir con las rodillas apoyadas.',
        rondas: 8,
        movimientos: [
          { ejercicio: 'remo-cosaco', reps: '8 (4/4)', nota: 'Remos amplios' },
          { ejercicio: 'peso-muerto', reps: '8 (4/4)' },
          { ejercicio: 'swing', reps: 4 },
          { ejercicio: 'estocada-reversa', reps: 4 },
          { ejercicio: 'flexion', reps: 10 },
        ],
      },
    ],
  },
];

/**
 * Edición 171. Cuatro rutinas (A, B, C y D).
 */
const semana171: Sesion[] = [
  {
    id: 'e171-a',
    semana: 9,
    letra: 'A',
    edicion: 171,
    nombre: 'Sangre control',
    resumen: 'Cuerpo completo · Tabata de 4 minutos + complex de 6 a 8 rondas',
    bloques: [
      {
        tipo: 'tabata',
        titulo: 'Tabata · cuerpo completo',
        nota: '20 s de trabajo y 10 de descanso. La segunda mitad repite los cuatro con la mano contraria.',
        intervalos: 8,
        trabajoSeg: 20,
        descansoSeg: 10,
        rotacion: (['derecha', 'izquierda'] as const).flatMap((lado) => [
          { ejercicio: 'swing', segundos: 20, lado },
          { ejercicio: 'empuje-largo-mesero', segundos: 20, lado },
          { ejercicio: 'estocada-reversa', segundos: 20, lado },
          { ejercicio: 'flexion', segundos: 20 },
        ]),
      },
      {
        tipo: 'circuito',
        titulo: 'Complex Bala de Cañón · 6 a 8 rondas',
        nota: 'Los cinco seguidos sin soltar la kettlebell y las flexiones al cerrar la ronda. Puedes hacer hasta 8 rondas.',
        rondas: 6,
        movimientos: [
          { ejercicio: 'remo', reps: 4 },
          { ejercicio: 'peso-muerto', reps: 4 },
          { ejercicio: 'swing', reps: 4 },
          { ejercicio: 'sentadilla', reps: 4 },
          { ejercicio: 'empuje-copa', reps: 4 },
          { ejercicio: 'flexion', reps: 10, nota: 'Puedes apoyar las rodillas' },
        ],
        descansoSeg: 90,
      },
    ],
  },
  {
    id: 'e171-b',
    semana: 9,
    letra: 'B',
    edicion: 171,
    nombre: 'Lava control',
    resumen: 'Cuerpo completo · EMOM de 20 minutos + piernas',
    bloques: [
      {
        tipo: 'emom',
        titulo: 'EMOM 20 minutos',
        nota: 'Una mano por minuto. Descansas lo que sobre del minuto.',
        minutos: 20,
        ciclo: (['derecha', 'izquierda'] as const).map((lado, i) => ({
          etiqueta: i === 0 ? 'Minutos impares' : 'Minutos pares',
          movimientos: [
            { ejercicio: 'clean', reps: 2, lado },
            { ejercicio: 'sentadilla', reps: 2, lado },
            { ejercicio: 'empuje', reps: 2, lado },
            { ejercicio: 'marcha', reps: 6, lado },
          ],
        })),
      },
      {
        tipo: 'circuito',
        titulo: 'Ritual de Freyja · piernas · 3 rondas',
        nota: 'Los tres seguidos, sin soltar la kettlebell.',
        rondas: 3,
        movimientos: [
          { ejercicio: 'sentadilla-cosaca', reps: 6 },
          { ejercicio: 'sentadilla', reps: 8, nota: 'De copa' },
          { ejercicio: 'swing', reps: 10 },
        ],
        descansoSeg: 90,
      },
    ],
  },
  {
    id: 'e171-c',
    semana: 9,
    letra: 'C',
    edicion: 171,
    nombre: 'El cometa de Sozin',
    resumen: 'Acondicionamiento · EMOM de 20 minutos, 10 movimientos',
    bloques: [
      {
        tipo: 'emom',
        titulo: 'EMOM 20 minutos',
        nota: 'Un movimiento por minuto; el ciclo de diez se repite dos veces.',
        minutos: 20,
        trabajoSeg: 30,
        descansoSeg: 30,
        ciclo: [
          'h2h-swing',
          'remo', // ORIGINAL: remo-balistico
          'doble-empuje-alternado',
          'swing-clean',
          'estocada-reversa',
          'swing-curl',
          'empuje-largo-copa',
          'piernas-sobre-kb',
          'halo-extendido',
          'flexion-hindu',
        ].map((ejercicio, i) => ({ etiqueta: `Minuto ${i + 1}`, movimientos: [{ ejercicio, segundos: 30 }] })),
      },
    ],
  },
  {
    id: 'e171-d',
    semana: 9,
    letra: 'D',
    edicion: 171,
    nombre: 'Estado Avatar',
    resumen: 'Prueba de volumen · jerk durante 10 minutos',
    bloques: [
      {
        tipo: 'amrap_volumen',
        titulo: 'Jerk · 10 minutos',
        nota: 'Peso × repeticiones = volumen. Cambia de brazo y de peso cuando quieras. Cuenta solo las repeticiones con el brazo bloqueado arriba.',
        minutos: 10,
        movimiento: { ejercicio: 'jerk', reps: 'Máximas' },
      },
    ],
  },
];

export const LA_FORJA_INICIACION: Programa = {
  id: 'la-forja-iniciacion',
  nombre: 'Semanas de iniciación',
  fuente: 'Bells and Gains',
  sesiones: [...semana1, ...semana2, ...semana3, ...semana4, ...semana5, ...semana6, ...semana7, ...semana8],
};

/** Semana de iniciación 4, rutina B. De esa semana solo se transcribió esta. */
const cargaTeutonica: Sesion = {
  id: 'i4-b',
  semana: 4,
  letra: 'B',
  nombre: 'Carga Teutónica',
  resumen: 'EMOM de 18 minutos · swings, remos y flexiones hindúes',
  bloques: [
    {
      tipo: 'emom',
      titulo: 'EMOM 18 minutos',
      minutos: 18,
      ciclo: [
        {
          etiqueta: 'Minutos impares',
          movimientos: [
            { ejercicio: 'swing', reps: 8 },
            { ejercicio: 'remo', /* ORIGINAL: remo-balistico */ reps: 8 },
          ],
        },
        {
          etiqueta: 'Minutos pares',
          movimientos: [{ ejercicio: 'flexion-hindu', reps: '6 a 8', nota: 'Puedes apoyar las rodillas' }],
        },
      ],
    },
  ],
};

/** Todas las rutinas transcritas, estén o no en la selección. El historial las usa para mostrar
 *  el nombre de entrenamientos hechos antes de reducir el programa. */
export const TODAS_LAS_RUTINAS: Sesion[] = [...LA_FORJA_INICIACION.sesiones, cargaTeutonica, ...semana171];

/** Las 6 semanas elegidas (4 rutinas cada una), en el orden en que tocan. */
const SEMANAS_ELEGIDAS = ['i1', 'i2', 'i3', 'e168', 'e173', 'e171'];
const SELECCION = SEMANAS_ELEGIDAS.flatMap((semana) => ['a', 'b', 'c', 'd'].map((r) => `${semana}-${r}`));

const LETRAS = ['A', 'B', 'C', 'D'] as const;

export const PROGRAMA_ACTUAL: Programa = {
  id: 'seleccion-6-semanas',
  nombre: 'Mis 6 semanas',
  fuente: 'Bells and Gains',
  // Se conserva el id original (así el historial sigue valiendo) y se renumeran semana y letra.
  sesiones: SELECCION.map((id, i) => {
    const s = TODAS_LAS_RUTINAS.find((x) => x.id === id);
    if (!s) throw new Error(`Rutina desconocida en la selección: ${id}`);
    return { ...s, semana: Math.floor(i / 4) + 1, letra: LETRAS[i % 4] };
  }),
};
