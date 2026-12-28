'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { despertarAudio, sonar, vibrar } from './audio';
import { segundosAutoguiado } from './compilador';
import type { Paso } from './tipos';

export type EstadoRunner = 'listo' | 'corriendo' | 'pausado' | 'terminado';

/** Motor del entrenamiento.
 *
 *  El reloj se calcula contra un timestamp de fin y se re-sincroniza en cada
 *  tick: setInterval acumula desfase y se congela cuando la pestaña pasa a
 *  segundo plano, así que nunca se usa como fuente de verdad. */
export function useRunner(pasos: Paso[], sonido: boolean) {
  const [indice, setIndice] = useState(0);
  const [estado, setEstado] = useState<EstadoRunner>('listo');
  const [restanteMs, setRestanteMs] = useState(duracionMs(pasos[0]));
  const [transcurridoSeg, setTranscurridoSeg] = useState(0);

  const indiceRef = useRef(0);
  const finRef = useRef<number | null>(null);
  const ultimoAvisoRef = useRef(-1);
  const arranqueRef = useRef<number | null>(null);
  const acumuladoRef = useRef(0);
  const sonidoRef = useRef(sonido);

  useEffect(() => {
    sonidoRef.current = sonido;
  }, [sonido]);

  const aplicarPaso = useCallback(
    (i: number, corriendo: boolean) => {
      indiceRef.current = i;
      setIndice(i);
      ultimoAvisoRef.current = -1;
      const ms = duracionMs(pasos[i]);
      setRestanteMs(ms);
      finRef.current = corriendo && ms > 0 ? Date.now() + ms : null;
    },
    [pasos],
  );

  const terminar = useCallback(() => {
    finRef.current = null;
    if (arranqueRef.current) {
      acumuladoRef.current += Date.now() - arranqueRef.current;
      arranqueRef.current = null;
    }
    setEstado('terminado');
    if (sonidoRef.current) sonar('fin');
    vibrar([220, 90, 220]);
  }, []);

  // Si nadie ha tocado play todavía (por ejemplo: llegaste a una ronda sin cronómetro y
  // tocaste "Listo" de una), avanzar igual debe echar a andar el reloj — si no, el tiempo
  // total se queda pegado en 0:00 aunque ya estés entrenando.
  const asegurarArranque = useCallback(() => {
    if (arranqueRef.current !== null) return;
    despertarAudio();
    arranqueRef.current = Date.now();
    setEstado('corriendo');
  }, []);

  const avanzar = useCallback(
    (conAviso = true) => {
      asegurarArranque();
      const siguiente = indiceRef.current + 1;
      if (siguiente >= pasos.length) {
        terminar();
        return;
      }
      if (conAviso) {
        if (sonidoRef.current) sonar('cambio');
        vibrar(140);
      }
      aplicarPaso(siguiente, true);
    },
    [pasos.length, aplicarPaso, terminar, asegurarArranque],
  );

  const retroceder = useCallback(() => {
    const previo = Math.max(0, indiceRef.current - 1);
    aplicarPaso(previo, arranqueRef.current !== null);
  }, [aplicarPaso]);

  const empezar = useCallback(() => {
    despertarAudio();
    acumuladoRef.current = 0;
    arranqueRef.current = Date.now();
    setTranscurridoSeg(0);
    setEstado('corriendo');
    aplicarPaso(0, true);
  }, [aplicarPaso]);

  /** Deja el primer paso cargado y detenido: el reloj arranca cuando tú das play. */
  const preparar = useCallback(() => {
    acumuladoRef.current = 0;
    arranqueRef.current = null;
    setTranscurridoSeg(0);
    setEstado('pausado');
    aplicarPaso(0, false);
  }, [aplicarPaso]);

  const pausar = useCallback(() => {
    if (finRef.current) setRestanteMs(finRef.current - Date.now());
    finRef.current = null;
    if (arranqueRef.current) {
      acumuladoRef.current += Date.now() - arranqueRef.current;
      arranqueRef.current = null;
    }
    setEstado('pausado');
  }, []);

  const reanudar = useCallback(() => {
    despertarAudio();
    arranqueRef.current = Date.now();
    setEstado('corriendo');
    setRestanteMs((ms) => {
      finRef.current = ms > 0 ? Date.now() + ms : null;
      return ms;
    });
  }, []);

  /** Suma tiempo al paso actual (preparación o ronda estimada): para cuando necesitas unos segundos más. */
  const extender = useCallback((seg: number) => {
    ultimoAvisoRef.current = -1;
    if (finRef.current) finRef.current += seg * 1000;
    setRestanteMs((ms) => ms + seg * 1000);
  }, []);

  useEffect(() => {
    if (estado !== 'corriendo') return;

    const id = window.setInterval(() => {
      const ahora = Date.now();

      if (arranqueRef.current) {
        setTranscurridoSeg(
          Math.floor((acumuladoRef.current + (ahora - arranqueRef.current)) / 1000),
        );
      }

      if (finRef.current === null) return; // sin reloj propio (paso sin duración)

      const restante = finRef.current - ahora;
      setRestanteMs(restante);

      const seg = Math.ceil(restante / 1000);
      if (seg <= 10 && seg >= 1 && seg !== ultimoAvisoRef.current) {
        ultimoAvisoRef.current = seg;
        if (sonidoRef.current) sonar('aviso');
        vibrar(60);
      }

      if (restante <= 0) avanzar();
    }, 100);

    return () => window.clearInterval(id);
  }, [estado, avanzar]);

  const paso = pasos[indice];
  const siguiente = pasos[indice + 1];

  return {
    paso,
    siguiente,
    indice,
    total: pasos.length,
    estado,
    restanteSeg: Math.max(0, restanteMs / 1000),
    transcurridoSeg,
    empezar,
    preparar,
    pausar,
    reanudar,
    extender,
    avanzar,
    retroceder,
    terminar,
  };
}

/** Los pasos cronometrados duran lo que dicen; las rondas de circuito, un tiempo estimado por sus
 *  repeticiones: así avanzan solas (con aviso) y no hay que volver al computador a tocar "Listo". */
function duracionMs(paso: Paso | undefined): number {
  if (!paso) return 0;
  if (paso.modo === 'cronometrado') return (paso.duracionSeg ?? 0) * 1000;
  return segundosAutoguiado(paso) * 1000;
}
