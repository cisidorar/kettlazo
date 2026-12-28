'use client';

import { useCallback, useSyncExternalStore } from 'react';
import type { Nivel, Programa, Sesion } from './tipos';

export type Registro = {
  sesionId: string;
  fecha: string; // ISO
  nivel: Nivel;
  duracionSeg: number;
  volumen?: { peso: number; reps: number };
  nota?: string;
};

export type Estado = {
  nivel: Nivel;
  sonido: boolean;
  historial: Registro[];
};

const CLAVE = 'kettlazo:v1';

export const ESTADO_INICIAL: Estado = { nivel: 'mediano', sonido: true, historial: [] };

export function leerEstado(): Estado {
  if (typeof window === 'undefined') return ESTADO_INICIAL;
  try {
    const crudo = window.localStorage.getItem(CLAVE);
    if (!crudo) return ESTADO_INICIAL;
    const datos = JSON.parse(crudo) as Partial<Estado>;
    return {
      nivel: datos.nivel ?? ESTADO_INICIAL.nivel,
      sonido: datos.sonido ?? ESTADO_INICIAL.sonido,
      historial: Array.isArray(datos.historial) ? datos.historial : [],
    };
  } catch {
    return ESTADO_INICIAL;
  }
}

function guardarEstado(estado: Estado): void {
  try {
    window.localStorage.setItem(CLAVE, JSON.stringify(estado));
  } catch {
    /* modo privado o storage lleno: seguimos sin guardar */
  }
}

/** Progresión secuencial: la siguiente rutina es la que viene después de la
 *  última que marcaste como completada (no depende del día del calendario). */
export function siguienteSesion(programa: Programa, historial: Registro[]): Sesion {
  // Toma el registro más reciente cuya rutina todavía existe en el programa
  // (si se quitó una edición, no se vuelve a la rutina 1 por eso).
  for (const r of historial) {
    const idx = programa.sesiones.findIndex((s) => s.id === r.sesionId);
    if (idx !== -1) return programa.sesiones[(idx + 1) % programa.sesiones.length];
  }
  return programa.sesiones[0];
}

/* ---------- respaldo: exportar / importar ---------- */

export function exportarRespaldo(estado: Estado): string {
  return JSON.stringify({ app: 'kettlazo', version: 1, ...estado }, null, 2);
}

/** Valida y normaliza un respaldo; lanza Error con mensaje legible si no sirve. */
export function parsearRespaldo(texto: string): Estado {
  let datos: unknown;
  try {
    datos = JSON.parse(texto);
  } catch {
    throw new Error('El texto no es un respaldo válido.');
  }
  const d = datos as Partial<Estado> | null;
  if (!d || typeof d !== 'object' || !Array.isArray(d.historial)) {
    throw new Error('No encontré un historial en ese respaldo.');
  }
  const historial = d.historial.filter(
    (r): r is Registro =>
      !!r && typeof r.sesionId === 'string' && typeof r.fecha === 'string' && typeof r.duracionSeg === 'number',
  );
  return {
    nivel: d.nivel ?? ESTADO_INICIAL.nivel,
    sonido: d.sonido ?? ESTADO_INICIAL.sonido,
    historial,
  };
}

/** Une dos historiales sin duplicar (la fecha ISO identifica cada registro). */
export function combinarHistorial(a: Registro[], b: Registro[]): Registro[] {
  const porFecha = new Map<string, Registro>();
  for (const r of [...a, ...b]) porFecha.set(r.fecha, r);
  return [...porFecha.values()].sort((x, y) => (x.fecha < y.fecha ? 1 : -1));
}

export function sesionesCompletadas(historial: Registro[]): Set<string> {
  return new Set(historial.map((r) => r.sesionId));
}

function soloFecha(iso: string): string {
  return iso.slice(0, 10);
}

export type Resumen = {
  total: number;
  estaSemana: number;
  racha: number; // días seguidos con entrenamiento, contando desde el último
  ultima?: Registro;
};

export function resumen(historial: Registro[]): Resumen {
  const total = historial.length;
  const ahora = new Date();
  const lunes = new Date(ahora);
  const dia = (ahora.getDay() + 6) % 7; // lunes = 0
  lunes.setDate(ahora.getDate() - dia);
  lunes.setHours(0, 0, 0, 0);
  const estaSemana = historial.filter((r) => new Date(r.fecha) >= lunes).length;

  const dias = [...new Set(historial.map((r) => soloFecha(r.fecha)))].sort().reverse();
  let racha = 0;
  if (dias.length) {
    racha = 1;
    for (let i = 1; i < dias.length; i++) {
      const previo = new Date(dias[i - 1]);
      const actual = new Date(dias[i]);
      const diff = Math.round((previo.getTime() - actual.getTime()) / 86400000);
      if (diff === 1) racha++;
      else break;
    }
  }

  return { total, estaSemana, racha, ultima: historial[0] };
}

/* ---------- store externo sobre localStorage ----------
 * useSyncExternalStore en vez de useState + useEffect: React usa el snapshot
 * del servidor en la hidratación y recién después el del navegador, así no hay
 * mismatch ni renders en cascada. */

let cache: Estado | null = null;
const suscriptores = new Set<() => void>();

function snapshot(): Estado {
  if (!cache) cache = leerEstado();
  return cache;
}

function snapshotServidor(): Estado {
  return ESTADO_INICIAL;
}

function suscribir(avisar: () => void): () => void {
  suscriptores.add(avisar);
  const alCambiarStorage = (e: StorageEvent) => {
    if (e.key === CLAVE) {
      cache = leerEstado();
      suscriptores.forEach((f) => f());
    }
  };
  window.addEventListener('storage', alCambiarStorage);
  return () => {
    suscriptores.delete(avisar);
    window.removeEventListener('storage', alCambiarStorage);
  };
}

function escribir(siguiente: Estado): void {
  cache = siguiente;
  guardarEstado(siguiente);
  suscriptores.forEach((f) => f());
}

const suscribirNada = () => () => {};

/** false en el servidor y en la hidratación, true ya en el navegador. */
export function useHidratado(): boolean {
  return useSyncExternalStore(
    suscribirNada,
    () => true,
    () => false,
  );
}

export function useProgreso() {
  const estado = useSyncExternalStore(suscribir, snapshot, snapshotServidor);
  const listo = useHidratado();

  const actualizar = useCallback((cambio: Partial<Estado>) => {
    escribir({ ...snapshot(), ...cambio });
  }, []);

  const registrar = useCallback((registro: Registro) => {
    const actual = snapshot();
    escribir({ ...actual, historial: [registro, ...actual.historial] });
  }, []);

  const borrarRegistro = useCallback((fecha: string) => {
    const actual = snapshot();
    escribir({ ...actual, historial: actual.historial.filter((r) => r.fecha !== fecha) });
  }, []);

  const importar = useCallback((nuevo: Estado) => {
    const actual = snapshot();
    escribir({ ...nuevo, historial: combinarHistorial(actual.historial, nuevo.historial) });
  }, []);

  return { estado, listo, actualizar, registrar, borrarRegistro, importar };
}
