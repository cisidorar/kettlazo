'use client';

import { useLayoutEffect, useMemo } from 'react';
import { PROGRAMA_ACTUAL } from '@/data/programas/la-forja-iniciacion';
import { elementoDe, type Elemento } from './elementos';
import { siguienteSesion, useProgreso } from './progreso';

/** Viste toda la app con un elemento (las paletas están en globals.css). */
export function useTema(elemento: Elemento) {
  useLayoutEffect(() => {
    document.documentElement.dataset.elemento = elemento;
  }, [elemento]);
}

/** El elemento de la rutina que toca hoy. */
export function useElementoDeHoy(): Elemento {
  const { estado } = useProgreso();
  return useMemo(() => elementoDe(siguienteSesion(PROGRAMA_ACTUAL, estado.historial)), [estado.historial]);
}
