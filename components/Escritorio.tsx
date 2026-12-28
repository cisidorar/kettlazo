'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { esEscritorio } from '@/lib/escritorio';

const SECCIONES = ['/', '/programa', '/historial'];

/** Ajustes de app de Mac: marca <html> para los estilos nativos, deja una franja para arrastrar
 *  la ventana bajo los semáforos y atiende ⌘1/⌘2/⌘3. En el navegador no hace nada. */
export default function Escritorio() {
  const router = useRouter();
  useEffect(() => {
    if (!esEscritorio()) return;
    document.documentElement.classList.add('escritorio');

    const alTeclear = (e: KeyboardEvent) => {
      if (!e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
      const i = ['1', '2', '3'].indexOf(e.key);
      if (i === -1) return;
      e.preventDefault();
      router.push(SECCIONES[i]);
    };
    window.addEventListener('keydown', alTeclear);
    return () => window.removeEventListener('keydown', alTeclear);
  }, [router]);

  // Franja invisible del alto de la barra de título (0 px en el navegador): arrastra la ventana
  // y con doble clic la maximiza.
  return <div data-tauri-drag-region aria-hidden className="fixed inset-x-0 top-0 z-[70] h-[var(--barra-titulo)]" />;
}
