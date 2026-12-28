'use client';

import { useEffect } from 'react';

/** Mantiene la pantalla encendida mientras dura el entrenamiento.
 *  Donde no exista la API, simplemente no hace nada. */
export function useMantenerPantalla(activo: boolean): void {
  useEffect(() => {
    if (!activo) return;

    // App de escritorio (Tauri): el WebView no trae Wake Lock, así que se le
    // pide al sistema que no suspenda el Mac mientras dura el entrenamiento.
    const tauri = (window as unknown as {
      __TAURI__?: { core?: { invoke: (cmd: string, args?: object) => Promise<unknown> } };
    }).__TAURI__;
    if (tauri?.core) {
      void tauri.core.invoke('mantener_despierto', { activo: true }).catch(() => {});
      return () => {
        void tauri.core!.invoke('mantener_despierto', { activo: false }).catch(() => {});
      };
    }

    if (typeof navigator === 'undefined' || !('wakeLock' in navigator)) return;

    let lock: WakeLockSentinel | null = null;
    let cancelado = false;

    const pedir = async () => {
      try {
        lock = await navigator.wakeLock.request('screen');
      } catch {
        /* denegado o batería baja */
      }
    };

    const alVolver = () => {
      if (!cancelado && document.visibilityState === 'visible') void pedir();
    };

    void pedir();
    document.addEventListener('visibilitychange', alVolver);

    return () => {
      cancelado = true;
      document.removeEventListener('visibilitychange', alVolver);
      void lock?.release().catch(() => {});
    };
  }, [activo]);
}
