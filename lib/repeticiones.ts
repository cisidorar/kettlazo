import { leerCantidad } from './cantidad';
import type { Lado } from './tipos';

export type Actor = { id: string; nombre: string; lado?: Lado; reps?: string; segundos?: number };

/** `veces`: pasadas del video (o segundos, si es una imagen quieta) antes de seguir. `null`: no hay número que contar. */
export type Toma = Actor & { src: string; veces: number | null };

/** Una mantención es una imagen: no tiene pasadas, se cuenta el tiempo. */
export const esQuieta = (src: string) => src.endsWith('.png');

/** Renders que traen más de una repetición por pasada. */
const REPS_POR_PASADA: Record<string, number> = { 'toque-hombro': 2 };

/** De un rango ("6 a 10", "10-15") se cuenta el mínimo. */
function contar(reps: string | undefined): { n: number; porLado: boolean } | null {
  // Sin número al principio ("Máximas") o varias series ("3 · 2 · 1"): no se cuenta.
  if (!reps || reps.includes('·')) return null;
  const { principal, unidad, esNumero } = leerCantidad({ reps });
  return esNumero ? { n: parseInt(principal, 10), porLado: unidad === 'por lado' } : null;
}

/** Qué videos mostrar y cuántas veces cada uno, en el orden en que se hacen. */
export function guionDe(actores: Actor[], videoDe: (id: string, lado?: Lado) => string | null): Toma[] {
  return actores.flatMap<Toma>((a) => {
    const src = videoDe(a.id, a.lado);
    if (!src) return [];
    const cuenta = contar(a.reps);
    if (esQuieta(src)) return [{ ...a, src, veces: a.segundos ?? cuenta?.n ?? null }];
    if (!cuenta) return [{ ...a, src, veces: null }];
    const veces = Math.ceil(cuenta.n / (REPS_POR_PASADA[a.id] ?? 1));
    if (!cuenta.porLado || a.lado === 'derecha' || a.lado === 'izquierda') return [{ ...a, src, veces }];
    // "Por lado" sin mano fija: primero una y después la otra. Si hay un solo video, el doble.
    const derecha = videoDe(a.id, 'derecha');
    const izquierda = videoDe(a.id, 'izquierda');
    if (derecha && izquierda && derecha !== izquierda)
      return [
        { ...a, lado: 'derecha', src: derecha, veces },
        { ...a, lado: 'izquierda', src: izquierda, veces },
      ];
    return [{ ...a, src, veces: veces * 2 }];
  });
}
