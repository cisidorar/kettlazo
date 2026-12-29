'use client';

import { useEffect, useEffectEvent, useRef, useState, useSyncExternalStore } from 'react';
import { figuraDe } from '@/lib/figuras';
import { esQuieta, guionDe, type Actor } from '@/lib/repeticiones';
import type { Lado } from '@/lib/tipos';

/** Lo que se está viendo en la escena, para destacarlo en el panel. */
export type Viendo = { id: string; lado?: Lado; rep?: number; de?: number };

/**
 * Quién aparece en la escena. Sin ningún render, el lugar queda reservado.
 * Como muestra (portada, preparación, descanso) los videos se turnan sin parar.
 * Con `contar`, cada uno se repite tantas veces como pide el paso y sigue al próximo;
 * al completar la lista empieza de nuevo, hasta que se acaba el tiempo. Se detiene junto con el reloj.
 */
export default function Figura({
  actores,
  onTecnica,
  contar = false,
  enMarcha = true,
  onViendo,
}: {
  actores: Actor[];
  /** Mientras falta el render: abre el video que ya existe. */
  onTecnica?: () => void;
  contar?: boolean;
  enMarcha?: boolean;
  /** Avisa qué video está en pantalla, para nombrarlo. */
  onViendo?: (v: Viendo | null) => void;
}) {
  // `vuelta` sube en cada cambio de video; `hechas` son las pasadas ya vistas del actual.
  const [{ vuelta, hechas }, setPaso] = useState({ vuelta: 0, hechas: 0 });
  const video = useRef<HTMLVideoElement>(null);
  // El formato del video depende del navegador, así que se elige recién en el cliente.
  const enCliente = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const guion = enCliente ? guionDe(actores, figuraDe) : [];
  const quieto = contar && !enMarcha;

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (quieto) v.pause();
    // Aunque figure como terminado: si la pausa cayó justo al final, ese aviso nunca llega.
    else void v.play().catch(() => {});
  }, [quieto, vuelta, enCliente]);

  const actual = guion.length ? guion[vuelta % guion.length] : null;
  const id = actual?.id;
  const lado = actual?.lado;
  // Solo al contar: "2 de 5" (pasadas del video).
  const de = contar ? (actual?.veces ?? undefined) : undefined;
  const rep = de ? Math.min(hechas + 1, de) : undefined;
  useEffect(() => {
    onViendo?.(id ? { id, lado, rep, de } : null);
  }, [onViendo, id, lado, rep, de]);

  // La imagen quieta no avisa cuándo termina: se avanza por reloj (1 s por cuenta, 3 s como muestra).
  const quieta = !!actual && esQuieta(actual.src);
  const cuentaSegundos = contar && actual?.veces != null;
  const tic = useEffectEvent(() => alTerminarPasada());
  useEffect(() => {
    if (!quieta || quieto || (!cuentaSegundos && guion.length === 1)) return;
    const t = window.setTimeout(tic, cuentaSegundos ? 1000 : 3000);
    return () => window.clearTimeout(t);
  }, [quieta, quieto, cuentaSegundos, guion.length, vuelta, hechas]);

  if (!enCliente) return null;

  if (!guion.length)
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

  const a = guion[vuelta % guion.length];
  const sinFin = guion.length === 1 && (!contar || a.veces === null);

  function alTerminarPasada() {
    // Con un solo video, completar la serie lo repite sin volver a cargarlo.
    if (contar && a.veces !== null && (hechas + 1 < a.veces || guion.length === 1)) {
      setPaso({ vuelta, hechas: (hechas + 1) % a.veces });
      const v = video.current;
      if (!v) return;
      v.currentTime = 0;
      void v.play().catch(() => {});
      return;
    }
    setPaso({ vuelta: vuelta + 1, hechas: 0 });
  }

  return (
    <>
      <div className="figura-sombra" aria-hidden />
      {quieta ? (
        // eslint-disable-next-line @next/next/no-img-element -- export estático
        <img key={`${vuelta}-${a.src}`} src={a.src} alt={`Técnica: ${a.nombre}`} className="figura animate-aparecer" />
      ) : (
      <video
        ref={video}
        key={`${vuelta}-${a.src}`} // cambia con cada video, aunque el ejercicio se repita
        src={a.src}
        className="figura animate-aparecer"
        autoPlay={!quieto}
        muted
        playsInline
        preload="auto"
        loop={sinFin}
        onEnded={alTerminarPasada}
        aria-label={`Técnica: ${a.nombre}`}
      />
      )}
    </>
  );
}
