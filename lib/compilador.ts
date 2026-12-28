import { ejercicio } from '@/data/ejercicios';
import type {
  Bloque,
  FaseCadencia,
  Movimiento,
  MovimientoResuelto,
  Nivel,
  Paso,
  Reps,
  Sesion,
} from './tipos';

/** Cuánto se estima que dura un paso que avanzas tú (para el resumen). */
export const SEG_ESTIMADOS_AUTOGUIADO = 40;

/** Cuenta regresiva antes de cada bloque cronometrado y al empezar un circuito (solo si abre la sesión). */
export const SEG_PREPARACION = 15;

export function resolverReps(reps: Reps | undefined, nivel: Nivel): string | undefined {
  if (reps === undefined) return undefined;
  if (typeof reps === 'number') return String(reps);
  if (typeof reps === 'string') return reps;
  const v = reps[nivel];
  return typeof v === 'number' ? String(v) : v;
}

function resolver(m: Movimiento, nivel: Nivel): MovimientoResuelto {
  return {
    ejercicio: ejercicio(m.ejercicio),
    reps: resolverReps(m.reps, nivel),
    segundos: m.segundos,
    lado: m.lado,
    nota: m.nota,
  };
}

/** Igual que resolver, pero público: la pantalla de inicio lo usa para la vista previa. */
export const resolverMovimiento = resolver;

type PasoSinId = Omit<Paso, 'id'>;

function preparacion(bloqueIdx: number, etiqueta: string, movimientos: MovimientoResuelto[]): PasoSinId {
  return {
    bloqueIdx,
    etiquetaBloque: etiqueta,
    contexto: 'Preparados',
    modo: 'cronometrado',
    tipo: 'preparacion',
    duracionSeg: SEG_PREPARACION,
    movimientos,
  };
}

function compilarBloque(bloque: Bloque, idx: number, nivel: Nivel): PasoSinId[] {
  const etiqueta = bloque.titulo ?? '';
  const pasos: PasoSinId[] = [];

  switch (bloque.tipo) {
    case 'emom': {
      const vueltas = Math.ceil(bloque.minutos / bloque.ciclo.length);
      const primero = bloque.ciclo[0].movimientos.map((m) => resolver(m, nivel));
      pasos.push(preparacion(idx, etiqueta, primero));

      for (let minuto = 0; minuto < bloque.minutos; minuto++) {
        const slot = bloque.ciclo[minuto % bloque.ciclo.length];
        const vuelta = Math.floor(minuto / bloque.ciclo.length) + 1;
        const trabajo = slot.trabajoSeg ?? bloque.trabajoSeg ?? 60;
        const descanso = slot.descansoSeg ?? bloque.descansoSeg ?? 60 - trabajo;

        const partes = [`Minuto ${minuto + 1} de ${bloque.minutos}`];
        if (bloque.ciclo.length > 1) partes.push(`vuelta ${vuelta} de ${vueltas}`);
        if (slot.etiqueta) partes.push(slot.etiqueta);

        pasos.push({
          bloqueIdx: idx,
          etiquetaBloque: etiqueta,
          contexto: partes.join(' · '),
          modo: 'cronometrado',
          tipo: 'trabajo',
          duracionSeg: trabajo,
          movimientos: slot.movimientos.map((m) => resolver(m, nivel)),
          nota: bloque.nota,
        });

        if (descanso > 0) {
          pasos.push({
            bloqueIdx: idx,
            etiquetaBloque: etiqueta,
            contexto: `Descanso · minuto ${minuto + 1} de ${bloque.minutos}`,
            modo: 'cronometrado',
            tipo: 'descanso',
            duracionSeg: descanso,
            movimientos: [],
          });
        }
      }
      return pasos;
    }

    case 'tabata': {
      const primero = [resolver(bloque.rotacion[0], nivel)];
      pasos.push(preparacion(idx, etiqueta, primero));

      for (let i = 0; i < bloque.intervalos; i++) {
        const mov = bloque.rotacion[i % bloque.rotacion.length];
        pasos.push({
          bloqueIdx: idx,
          etiquetaBloque: etiqueta,
          contexto: `Intervalo ${i + 1} de ${bloque.intervalos}`,
          modo: 'cronometrado',
          tipo: 'trabajo',
          duracionSeg: bloque.trabajoSeg,
          movimientos: [resolver(mov, nivel)],
          nota: bloque.nota,
        });
        if (bloque.descansoSeg > 0) {
          pasos.push({
            bloqueIdx: idx,
            etiquetaBloque: etiqueta,
            contexto: `Descanso · intervalo ${i + 1} de ${bloque.intervalos}`,
            modo: 'cronometrado',
            tipo: 'descanso',
            duracionSeg: bloque.descansoSeg,
            movimientos: [],
          });
        }
      }
      return pasos;
    }

    case 'circuito': {
      if (bloque.minutos) {
        const movs = bloque.movimientos.map((m) => resolver(m, nivel));
        pasos.push(preparacion(idx, etiqueta, movs));
        pasos.push({
          bloqueIdx: idx,
          etiquetaBloque: etiqueta,
          contexto: `${bloque.minutos} minutos · repite el circuito`,
          modo: 'cronometrado',
          tipo: 'trabajo',
          duracionSeg: bloque.minutos * 60,
          movimientos: movs,
          nota: bloque.nota,
        });
        return pasos;
      }
      // Una ronda completa es UN paso: con la kettlebell en la mano no puedes tocar
      // la pantalla entre ejercicio y ejercicio, así que ves la secuencia entera y
      // marcas "Listo" una sola vez, cuando la sueltas.
      if (idx === 0) pasos.push(preparacion(idx, etiqueta, bloque.movimientos.map((m) => resolver(m, nivel))));
      for (let ronda = 1; ronda <= bloque.rondas; ronda++) {
        pasos.push({
          bloqueIdx: idx,
          etiquetaBloque: etiqueta,
          contexto: `Ronda ${ronda} de ${bloque.rondas}`,
          modo: 'autoguiado',
          tipo: 'trabajo',
          movimientos: bloque.movimientos.map((m) => resolver(m, nivel)),
          nota: bloque.nota,
          ronda: { n: ronda, de: bloque.rondas },
        });
        if (bloque.descansoSeg && ronda < bloque.rondas) {
          pasos.push({
            bloqueIdx: idx,
            etiquetaBloque: etiqueta,
            contexto: `Descanso · fin de la ronda ${ronda}`,
            modo: 'cronometrado',
            tipo: 'descanso',
            duracionSeg: bloque.descansoSeg,
            movimientos: [],
          });
        }
      }
      return pasos;
    }

    case 'rondas_variables': {
      if (idx === 0) {
        pasos.push(
          preparacion(idx, etiqueta, (bloque.rondas[0]?.movimientos ?? []).map((m) => resolver(m, nivel))),
        );
      }
      bloque.rondas.forEach((ronda, r) => {
        pasos.push({
          bloqueIdx: idx,
          etiquetaBloque: etiqueta,
          contexto: ronda.etiqueta ?? `Ronda ${r + 1} de ${bloque.rondas.length}`,
          modo: 'autoguiado',
          tipo: 'trabajo',
          movimientos: ronda.movimientos.map((m) => resolver(m, nivel)),
          nota: bloque.nota,
          ronda: { n: r + 1, de: bloque.rondas.length },
        });
        if (bloque.descansoSeg && r < bloque.rondas.length - 1) {
          pasos.push({
            bloqueIdx: idx,
            etiquetaBloque: etiqueta,
            contexto: `Descanso · ${ronda.etiqueta ?? `ronda ${r + 1}`}`,
            modo: 'cronometrado',
            tipo: 'descanso',
            duracionSeg: bloque.descansoSeg,
            movimientos: [],
          });
        }
      });
      return pasos;
    }

    case 'cadencia': {
      const mov = [resolver(bloque.movimiento, nivel)];
      const fases: FaseCadencia[] = [];
      let rep = 0;
      bloque.bloques.forEach((n, b) => {
        for (let k = 0; k < n; k++) {
          rep++;
          fases.push({ fase: 'abajo', seg: bloque.bajaSeg, rep });
          fases.push({ fase: 'arriba', seg: bloque.subeSeg, rep });
        }
        if (b < bloque.bloques.length - 1) fases.push({ fase: 'respiro', seg: bloque.respiroSeg, rep });
      });
      pasos.push(preparacion(idx, etiqueta, mov));
      pasos.push({
        bloqueIdx: idx,
        etiquetaBloque: etiqueta,
        contexto: `${rep} repeticiones · sigue la pantalla`,
        modo: 'cronometrado',
        tipo: 'trabajo',
        duracionSeg: fases.reduce((t, f) => t + f.seg, 0),
        movimientos: mov,
        nota: bloque.nota,
        cadencia: { fases, totalReps: rep },
      });
      return pasos;
    }

    case 'amrap_volumen': {
      const mov = [resolver(bloque.movimiento, nivel)];
      pasos.push(preparacion(idx, etiqueta, mov));
      pasos.push({
        bloqueIdx: idx,
        etiquetaBloque: etiqueta,
        contexto: `${bloque.minutos} minutos · el reloj no se detiene`,
        modo: 'cronometrado',
        tipo: 'trabajo',
        duracionSeg: bloque.minutos * 60,
        movimientos: mov,
        nota: bloque.nota,
        registroVolumen: true,
      });
      return pasos;
    }
  }
}

/** Traduce una sesión completa a la lista plana de pasos que ejecuta el runner. */
export function compilarSesion(sesion: Sesion, nivel: Nivel): Paso[] {
  return sesion.bloques
    .flatMap((bloque, idx) => compilarBloque(bloque, idx, nivel))
    .map((paso, i) => ({ ...paso, id: `p${i}` }));
}

const SEG_POR_REP = 3;
const SEG_TRANSICION = 8;

/** Un paso autoguiado dura lo que tardan sus repeticiones (~3 s cada una) más un
 *  respiro para prepararse. Sin repeticiones numéricas se usa un valor fijo. */
export function segundosAutoguiado(paso: Paso): number {
  const reps = paso.movimientos.reduce((total, m) => {
    const n = parseInt(m.reps?.match(/\d+/)?.[0] ?? '', 10);
    return total + (Number.isFinite(n) ? n : 0);
  }, 0);
  // En una ronda con varios ejercicios, unos segundos extra para pasar de uno a otro.
  const cambios = Math.max(0, paso.movimientos.length - 1) * 4;
  return reps > 0 ? reps * SEG_POR_REP + SEG_TRANSICION + cambios : SEG_ESTIMADOS_AUTOGUIADO;
}

/** Duración estimada: lo cronometrado es exacto, lo autoguiado se estima. */
export function duracionEstimadaSeg(pasos: Paso[]): number {
  return pasos.reduce((total, p) => {
    if (p.modo === 'cronometrado') return total + (p.duracionSeg ?? 0);
    return total + segundosAutoguiado(p);
  }, 0);
}

export function formatearDuracion(segundos: number): string {
  const min = Math.round(segundos / 60);
  return `${min} min`;
}

export function mmss(segundos: number): string {
  const s = Math.max(0, Math.ceil(segundos));
  const m = Math.floor(s / 60);
  return `${m}:${String(s % 60).padStart(2, '0')}`;
}

/** Nombres únicos de ejercicios de una sesión, para la vista previa. */
export function ejerciciosDeSesion(sesion: Sesion, nivel: Nivel = 'mediano'): string[] {
  const vistos = new Set<string>();
  for (const paso of compilarSesion(sesion, nivel)) {
    if (paso.tipo !== 'trabajo') continue;
    for (const m of paso.movimientos) vistos.add(m.ejercicio.nombre);
  }
  return [...vistos];
}
