'use client';

import { useState } from 'react';
import { figuraDe } from '@/lib/figuras';
import type { Lado } from '@/lib/tipos';

export type Actor = { id: string; nombre: string; lado?: Lado };

/** Quién aparece en la escena. Con varios renders se turnan, uno por pasada; sin ninguno, el lugar queda reservado. */
export default function Figura({
  actores,
  onTecnica,
}: {
  actores: Actor[];
  /** Mientras falta el render: abre el video que ya existe. */
  onTecnica?: () => void;
}) {
  const [vuelta, setVuelta] = useState(0);
  const listos = actores.flatMap((a) => {
    const src = figuraDe(a.id, a.lado);
    return src ? [{ ...a, src }] : [];
  });

  if (!listos.length)
    return (
      <div className="figura-aviso">
        <p>
          Aquí va tu render
          <br />
          de este ejercicio
        </p>
        {onTecnica ? (
          <button onClick={onTecnica} className="min-h-11 cursor-pointer font-bold text-brasa underline underline-offset-4">
            Ver técnica
          </button>
        ) : null}
      </div>
    );

  const a = listos[vuelta % listos.length];
  return (
    <>
      <div className="figura-sombra" aria-hidden />
      <video
        key={a.src}
        src={a.src}
        className="figura animate-aparecer"
        autoPlay
        muted
        playsInline
        loop={listos.length === 1}
        onEnded={() => setVuelta((v) => v + 1)}
        aria-label={`Técnica: ${a.nombre}`}
      />
    </>
  );
}
