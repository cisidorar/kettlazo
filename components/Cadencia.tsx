'use client';

import { useEffect, useMemo, useRef } from 'react';
import { sonar, vibrar } from '@/lib/audio';
import type { FaseCadencia, Paso } from '@/lib/tipos';

const TEXTO: Record<FaseCadencia['fase'], string> = {
  abajo: 'BAJA',
  arriba: 'SUBE',
  respiro: 'RESPIRA',
};

/** Cuenta guiada SUBE / BAJA: ocupa el lugar del reloj. La fase sale del tiempo transcurrido del
 *  paso, así que va sincronizada con el reloj del runner (pausa, tiempo extra, etc.). */
export default function Cadencia({
  cadencia,
  duracionSeg,
  restanteSeg,
  sonido,
  enMarcha,
  pausado,
  sinEmpezar,
}: {
  cadencia: NonNullable<Paso['cadencia']>;
  duracionSeg: number;
  restanteSeg: number;
  sonido: boolean;
  enMarcha: boolean;
  pausado: boolean;
  sinEmpezar: boolean;
}) {
  const inicios = useMemo(
    () => cadencia.fases.reduce<number[]>((a, _, k) => [...a, k ? a[k - 1] + cadencia.fases[k - 1].seg : 0], []),
    [cadencia.fases],
  );

  const transcurrido = Math.max(0, duracionSeg - restanteSeg);
  let i = 0;
  while (i < inicios.length - 1 && transcurrido >= inicios[i + 1]) i++;
  const f = cadencia.fases[i];
  const siguiente = cadencia.fases[i + 1];
  // Segundos que quedan de ESTA fase (3, 2, 1): es el número gigante.
  const enFase = Math.max(1, Math.ceil(inicios[i] + f.seg - transcurrido));

  // Aviso (sonido + vibración) en cada cambio de fase.
  const previo = useRef(i);
  useEffect(() => {
    if (previo.current === i) return;
    previo.current = i;
    if (!enMarcha) return;
    if (sonido) sonar('cambio');
    vibrar(f.fase === 'respiro' ? [60, 60, 60] : 90);
  }, [i, f.fase, enMarcha, sonido]);

  const sube = f.fase === 'arriba';
  const baja = f.fase === 'abajo';
  const color = baja ? 'var(--color-tinta)' : sube ? 'var(--color-brasa)' : 'var(--color-tenue)';
  const mueve = baja || sube;

  return (
    <div className={`@container flex min-h-80 flex-1 items-center gap-8 lg:min-h-0 ${pausado ? 'opacity-45' : ''}`}>
      {/* Riel: la bola baja en BAJA y sube en SUBE durante exactamente esos segundos */}
      <div className="relative ml-6 h-full max-h-[52dvh] w-3 shrink-0 bg-superficie-alta max-lg:h-72" aria-hidden>
        {/* El carril mide el recorrido (riel menos bola): se mueve con transform, sin recalcular layout */}
        <div
          className="absolute inset-x-0 top-0 h-[calc(100%-4rem)]"
          style={{
            transform: baja ? 'translateY(100%)' : 'translateY(0)',
            transition: `transform ${mueve ? f.seg : 0}s linear`,
          }}
        >
          <div className="absolute top-0 left-1/2 size-16 -translate-x-1/2 rounded-full" style={{ backgroundColor: color }} />
        </div>
      </div>

      <div className="min-w-0 flex-1 text-center">
        <p className="text-2xl font-bold">
          {sinEmpezar
            ? 'Listo para empezar'
            : f.fase === 'respiro'
              ? `Quedan ${cadencia.totalReps - (f.rep ?? 0)} repeticiones`
              : `Repetición ${f.rep} de ${cadencia.totalReps}`}
        </p>
        <p className="lejos leading-none text-[min(19cqw,17dvh)]" style={{ color }} aria-live="assertive">
          {TEXTO[f.fase]}
        </p>
        <p className="cifras leading-none text-[min(38cqw,25dvh)]">{enFase}</p>
        <p className="text-xl text-tenue">{siguiente ? `Luego ${TEXTO[siguiente.fase].toLowerCase()}` : 'Es la última'}</p>
      </div>
    </div>
  );
}
