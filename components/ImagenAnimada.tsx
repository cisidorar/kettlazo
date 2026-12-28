'use client';

import { useEffect, useState } from 'react';

/** Cuánto se queda cada frame en pantalla al alternar: el vaivén de una
 *  repetición, no una presentación de fotos, pero con tiempo de sobra para
 *  alcanzar a ver bien cada posición. */
const MS_POR_FRAME = 1100;

/** Última pose mostrada de cada vaivén. Si la animación se vuelve a montar
 *  (cambia de paso, del descanso al trabajo, siguiente ronda, etc.), sigue desde ahí en
 *  vez de arrancar en el frame 0: así nunca salta entre poses que no son vecinas
 *  (por ejemplo del 3 al 0 en los halos). */
const ULTIMA = new Map<string, { i: number; dir: number; t: number }>();
const VENTANA_CONTINUAR_MS = Infinity; // hasta recargar la página: siempre sigue desde la última pose

/**
 * Muestra una imagen, o alterna entre varias en loop si el ejercicio tiene
 * más de una (p. ej. abajo/arriba de un peso muerto), para simular el
 * movimiento de un video mientras no hay uno grabado. Con un solo frame es
 * una imagen estática normal.
 *
 * Completar todos los frames una vez (p. ej. abajo -> arriba) es una
 * "repetición" visual. Sin `repeticiones`, el loop es indefinido (para las
 * miniaturas). Con `vaiven`, las repeticiones alternan dirección: la primera
 * va del primer al último frame, la segunda vuelve (sin repetir el extremo), etc.
 * Con `repeticiones`, se detiene solo después de esa cantidad
 * de pasadas —dejando el último frame en pantalla un instante más para que
 * alcance a pintarse— y recién ahí llama a `onCompletar`. Todo el conteo y
 * la espera viven en un único timer acá adentro para que no compita con
 * ningún timer del componente que lo usa.
 */
function retomar(key: string): { i: number; dir: number } {
  const m = ULTIMA.get(key);
  return m && Date.now() - m.t < VENTANA_CONTINUAR_MS ? { i: m.i, dir: m.dir } : { i: 0, dir: 1 };
}

export default function ImagenAnimada({
  frames,
  alt,
  className,
  repeticiones,
  vaiven,
  onCompletar,
}: {
  frames: string[];
  alt: string;
  className?: string;
  repeticiones?: number;
  vaiven?: boolean;
  onCompletar?: () => void;
}) {
  const key = frames.join('|');
  const [i, setI] = useState(() => (vaiven ? retomar(key).i : 0));

  useEffect(() => {
    const inicio = vaiven ? retomar(key) : { i: 0, dir: 1 };
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setI(inicio.i);
    if (frames.length < 2) return;

    // El conteo de vueltas y el corte viven acá, en el callback del interval
    // (que corre una sola vez por tick), no dentro del updater de setI: React
    // puede invocar un updater funcional dos veces para chequear que sea puro,
    // y hacer efectos ahí (contar, clearInterval, setTimeout) duplicaba las
    // vueltas y cortaba el loop a la mitad de las repeticiones pedidas.
    let indice = inicio.i;
    let vueltas = 0;
    let dir = inicio.dir;
    const ultimo = frames.length - 1;
    const id = setInterval(() => {
      if (vaiven) {
        indice += dir;
        if (indice >= ultimo) dir = -1;
        else if (indice <= 0) dir = 1;
      } else {
        indice = (indice + 1) % frames.length;
      }
      setI(indice);
      if (vaiven) ULTIMA.set(key, { i: indice, dir, t: Date.now() });
      if (vaiven ? indice === 0 || indice === ultimo : indice === ultimo) {
        vueltas += 1;
        if (repeticiones != null && vueltas >= repeticiones) {
          clearInterval(id);
          setTimeout(() => onCompletar?.(), MS_POR_FRAME);
        }
      }
    }, MS_POR_FRAME);
    return () => {
      clearInterval(id);
      if (vaiven) ULTIMA.set(key, { i: indice, dir, t: Date.now() });
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, repeticiones, vaiven]);

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={frames[i] ?? frames[0]} alt={alt} className={className} />
  );
}
