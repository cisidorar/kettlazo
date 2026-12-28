import type { Sesion } from './tipos';

/** Cada semana son cuatro rutinas y cada rutina es un elemento, siempre en el mismo orden:
 *  completar la semana es completar el ciclo. Fuera del temporizador, el color dice qué rutina es. */
export type Elemento = 'agua' | 'tierra' | 'fuego' | 'aire';

export const ELEMENTOS: Record<Elemento, { nombre: string; color: string }> = {
  agua: { nombre: 'Agua', color: 'var(--color-agua)' },
  tierra: { nombre: 'Tierra', color: 'var(--color-tierra)' },
  fuego: { nombre: 'Fuego', color: 'var(--color-fuego)' },
  aire: { nombre: 'Aire', color: 'var(--color-aire)' },
};

const POR_LETRA: Record<string, Elemento> = { A: 'agua', B: 'tierra', C: 'fuego', D: 'aire' };

export function elementoDe(sesion: Pick<Sesion, 'letra'>): Elemento {
  return POR_LETRA[sesion.letra] ?? 'agua';
}
