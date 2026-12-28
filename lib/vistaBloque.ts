import { resolverMovimiento } from '@/lib/compilador';
import { ETIQUETA_LADO, type Bloque, type MovimientoResuelto, type Nivel } from '@/lib/tipos';

export type Grupo = { titulo?: string; lineas: MovimientoResuelto[] };

const mayus = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);
export type VistaBloque = { titulo: string; subtitulo: string; grupos: Grupo[]; extra?: string; nota?: string };

/** Resume un bloque para la vista previa, leyendo el bloque tal como está escrito en el programa. */
export function vistaBloque(b: Bloque, i: number, nivel: Nivel): VistaBloque {
  const titulo = b.titulo ?? `Bloque ${i + 1}`;
  const res = (m: Parameters<typeof resolverMovimiento>[0]) => resolverMovimiento(m, nivel);

  switch (b.tipo) {
    case 'emom': {
      const trabajo = b.trabajoSeg ?? 60;
      const partido = trabajo < 60;
      return {
        titulo,
        subtitulo: partido
          ? `${b.minutos} min · ${trabajo} s trabajo / ${b.descansoSeg ?? 60 - trabajo} s descanso`
          : b.ciclo.length === 1
            ? `${b.minutos} min · una serie cada minuto`
            : `${b.minutos} min · cambia cada minuto · ${Math.round(b.minutos / b.ciclo.length)} vueltas`,
        grupos: b.ciclo.map((slot, j) => ({
          titulo: slot.etiqueta ?? (b.ciclo.length > 1 ? `Minuto ${j + 1}` : undefined),
          lineas: slot.movimientos.map(res),
        })),
        nota: b.nota,
      };
    }
    case 'tabata': {
      const movs = b.rotacion.map(res);
      const iguales = movs.every((m) => m.reps === movs[0].reps);
      const grupos: Grupo[] = [];
      let ultimoLado: string | undefined;
      for (const m of movs) {
        const limpio = { ...m, lado: undefined, reps: iguales ? undefined : m.reps };
        if (m.lado && grupos.length && ultimoLado === m.lado) {
          grupos[grupos.length - 1].lineas.push(limpio);
        } else {
          grupos.push({ titulo: m.lado ? mayus(ETIQUETA_LADO[m.lado]) : undefined, lineas: [limpio] });
        }
        ultimoLado = m.lado;
      }
      return {
        titulo,
        subtitulo: `${b.intervalos} intervalos · ${b.trabajoSeg} s / ${b.descansoSeg} s`,
        grupos,
        // Solo lo repetimos si la nota del bloque no lo dice ya.
        extra:
          iguales && movs[0].reps && !b.nota?.toLowerCase().includes(movs[0].reps.toLowerCase())
            ? `${movs[0].reps} repeticiones en cada intervalo`
            : undefined,
        nota: b.nota,
      };
    }
    case 'circuito':
      return {
        titulo,
        subtitulo: b.minutos
          ? `${b.minutos} min · repites el circuito hasta que suene el final`
          : `${b.rondas} ${b.rondas === 1 ? 'ronda' : 'rondas'}` +
            (b.descansoSeg ? ` · ${b.descansoSeg} s de descanso` : ''),
        grupos: [{ lineas: b.movimientos.map(res) }],
        nota: b.nota,
      };
    case 'rondas_variables':
      return {
        titulo,
        subtitulo: `${b.rondas.length} rondas · las repeticiones cambian`,
        grupos: [{ titulo: b.rondas[0].etiqueta, lineas: b.rondas[0].movimientos.map(res) }],
        extra: `+ ${b.rondas.length - 1} rondas más`,
        nota: b.nota,
      };
    case 'cadencia': {
      const total = b.bloques.reduce((t, n) => t + n, 0);
      return {
        titulo,
        subtitulo: `${total} repeticiones · bloques de ${b.bloques.join(', ')}`,
        grupos: [{ lineas: [res(b.movimiento)] }],
        extra: 'La pantalla te dice cuándo bajar y cuándo subir',
        nota: b.nota,
      };
    }
    case 'amrap_volumen':
      return {
        titulo,
        subtitulo: `${b.minutos} min · el reloj no se detiene`,
        grupos: [{ lineas: [res(b.movimiento)] }],
        nota: b.nota,
      };
  }
}

