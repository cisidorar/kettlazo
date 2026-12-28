'use client';

/** Puente mínimo con la app de escritorio (Tauri). En el navegador todo cae a la API web. */

type VentanaTauri = {
  isFullscreen: () => Promise<boolean>;
  setFullscreen: (v: boolean) => Promise<void>;
};
type Tauri = { window?: { getCurrentWindow: () => VentanaTauri } };

function tauri(): Tauri | undefined {
  if (typeof window === 'undefined') return undefined;
  return (window as unknown as { __TAURI__?: Tauri }).__TAURI__;
}

/** ¿Corre dentro de la app de Mac? */
export function esEscritorio(): boolean {
  return !!tauri();
}

/** Pantalla completa nativa de macOS en la app; la del navegador en la web.
 *  `modo`: 'alternar' (tecla F), 'entrar' (al empezar a entrenar) o 'salir' (al terminar). */
export async function pantallaCompleta(modo: 'alternar' | 'entrar' | 'salir' = 'alternar'): Promise<void> {
  try {
    const ventana = tauri()?.window?.getCurrentWindow();
    if (ventana) {
      const activa = await ventana.isFullscreen();
      const quiero = modo === 'alternar' ? !activa : modo === 'entrar';
      if (quiero !== activa) await ventana.setFullscreen(quiero);
      return;
    }
    if (typeof document === 'undefined') return;
    const activa = !!document.fullscreenElement;
    const quiero = modo === 'alternar' ? !activa : modo === 'entrar';
    if (quiero && !activa) await document.documentElement.requestFullscreen();
    else if (!quiero && activa) await document.exitFullscreen();
  } catch {
    /* sin permiso o sin gesto del usuario: no pasa nada */
  }
}
