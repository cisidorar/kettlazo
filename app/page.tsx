'use client';

import { textoCantidad } from '@/lib/cantidad';
import { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { compilarSesion, duracionEstimadaSeg } from '@/lib/compilador';
import { sesionesCompletadas, siguienteSesion, useProgreso } from '@/lib/progreso';
import { PROGRAMA_ACTUAL } from '@/data/programas/la-forja-iniciacion';
import { NIVELES, type Sesion } from '@/lib/tipos';
import { Icono, Zonas } from '@/components/Piezas';
import { patronDe, type Patron } from '@/lib/patrones';
import { Cabecera, Marco, NavSuperior } from '@/components/Navegacion';
import FichaRutina from '@/components/FichaRutina';
import Escena from '@/components/Escena';
import Figura from '@/components/Figura';
import CicloSemana from '@/components/CicloSemana';
import { elementoDe } from '@/lib/elementos';

const KETTLEBELL: Record<(typeof NIVELES)[number], string> = {
  liviano: 'Liviana',
  mediano: 'Mediana',
  pesado: 'Pesada',
};

const DESCRIPCION_NIVEL: Record<(typeof NIVELES)[number], string> = {
  liviano: 'Kettlebell liviana: más repeticiones.',
  mediano: 'Peso de referencia.',
  pesado: 'Kettlebell pesada: menos repeticiones.',
};

export default function Hoy() {
  const router = useRouter();
  const { estado, listo, actualizar } = useProgreso();
  const [rutina, setRutina] = useState<Sesion | null>(null);
  const cerrarRutina = useCallback(() => setRutina(null), []);

  const sesion = useMemo(
    () => siguienteSesion(PROGRAMA_ACTUAL, estado.historial),
    [estado.historial],
  );
  const pasos = useMemo(() => compilarSesion(sesion, estado.nivel), [sesion, estado.nivel]);
  const hechas = useMemo(() => sesionesCompletadas(estado.historial), [estado.historial]);
  const zonas = useMemo(() => {
    const ids = new Set(pasos.flatMap((p) => (p.tipo === 'trabajo' ? p.movimientos.map((m) => m.ejercicio.id) : [])));
    const conteo = new Map<Patron, number>();
    for (const id of ids) conteo.set(patronDe(id), (conteo.get(patronDe(id)) ?? 0) + 1);
    return [...conteo.entries()].sort((x, y) => y[1] - x[1]).map(([p]) => p);
  }, [pasos]);

  // Los ejercicios del día, una vez cada uno y en orden, con las repeticiones de su primera aparición
  const ejercicios = useMemo(() => {
    const vistos = new Map<string, { id: string; nombre: string; cantidad: string }>();
    for (const p of pasos)
      if (p.tipo === 'trabajo')
        for (const m of p.movimientos)
          if (!vistos.has(m.ejercicio.id))
            vistos.set(m.ejercicio.id, {
              id: m.ejercicio.id,
              nombre: m.ejercicio.nombre,
              cantidad: textoCantidad(m),
            });
    return [...vistos.values()];
  }, [pasos]);

  const semana = PROGRAMA_ACTUAL.sesiones.filter((x) => x.semana === sesion.semana);
  const titulo = sesion.nombre ?? `Rutina ${sesion.letra}`;
  // El título ocupa el ancho de la columna según su palabra más larga, sin cortarla nunca.
  const letras = Math.max(...titulo.split(' ').map((p) => p.length));
  const minutos = Math.round(duracionEstimadaSeg(pasos) / 60);
  const fecha = listo
    ? new Intl.DateTimeFormat('es-CL', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date())
    : '';

  // Atajos de teclado: Enter empieza, 1/2/3 cambian el peso.
  useEffect(() => {
    const alTeclear = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target as HTMLElement | null;
      if (t && t !== document.body) return; // no pisar botones, links ni inputs
      if (e.key === 'Enter') router.push(`/entrenar/${sesion.id}?auto=1`);
      const n = ['1', '2', '3'].indexOf(e.key);
      if (n !== -1) actualizar({ nivel: NIVELES[n] });
    };
    window.addEventListener('keydown', alTeclear);
    return () => window.removeEventListener('keydown', alTeclear);
  }, [router, sesion.id, actualizar]);

  const botonSonido = (
    <button
      onClick={() => actualizar({ sonido: !estado.sonido })}
      className="btn btn--contorno btn--chico whitespace-nowrap"
      aria-pressed={estado.sonido}
    >
      Sonido: {estado.sonido ? 'sí' : 'no'}
    </button>
  );

  return (
    <Marco ancho="max-w-none" abajo="pb-28" aSangre>
      <div className="lg:hidden">
        <Cabecera subtitulo={PROGRAMA_ACTUAL.nombre} derecha={botonSonido} />
      </div>

      {/* Hasta leer el progreso guardado no se sabe qué toca: se espera en vez de mostrar otra rutina */}
      <main
        className={`grid gap-8 transition-opacity duration-200 lg:grid-cols-[minmax(35rem,1fr)_1fr] lg:gap-0 ${
          listo ? '' : 'opacity-0'
        }`}
      >
        <div className="flex min-w-0 flex-col lg:min-h-dvh lg:px-10 lg:pb-7 xl:px-14 bajo:pb-4">
          <NavSuperior derecha={botonSonido} />

          <div className="@container my-auto py-4 lg:py-4 bajo:py-3">
            <p className="min-h-6 text-xl text-brasa first-letter:uppercase bajo:text-lg">{fecha}</p>
            <h1
              className="lejos leading-[0.95] text-balance"
              style={{ fontSize: `clamp(2.75rem, min(${(100 / (letras * 0.62)).toFixed(1)}cqw, 11dvh), 6rem)` }}
            >
              {titulo}
            </h1>
            <p className="mt-3 text-xl leading-snug bajo:mt-2 bajo:text-lg">
              <b className="font-bold">{minutos} minutos</b>, {ejercicios.length}{' '}
              {ejercicios.length === 1 ? 'ejercicio' : 'ejercicios'}. <Zonas patrones={zonas} />
            </p>

            <h2 id="peso" className="mt-6 text-xl font-bold bajo:mt-3">
              ¿Qué kettlebell usarás hoy?
            </h2>
            <div role="group" aria-labelledby="peso" className="mt-3 grid grid-cols-3 gap-3 bajo:mt-2">
              {NIVELES.map((n) => {
                const on = estado.nivel === n;
                return (
                  <button
                    key={n}
                    onClick={() => actualizar({ nivel: n })}
                    aria-pressed={on}
                    className={`flex min-h-14 cursor-pointer items-center justify-center gap-2 border-2 px-1 text-xl transition-colors max-sm:text-lg bajo:min-h-12 ${
                      on ? 'border-brasa bg-seleccion font-bold' : 'border-linea hover:border-tinta'
                    }`}
                  >
                    {on ? <Icono nombre="check" className="h-5 w-5 shrink-0 text-brasa" /> : null}
                    {KETTLEBELL[n]}
                  </button>
                );
              })}
            </div>
            <p className="mt-2 text-lg text-tenue">{DESCRIPCION_NIVEL[estado.nivel]}</p>

            <Link
              href={`/entrenar/${sesion.id}?auto=1`}
              className="btn btn--empezar mt-5 bajo:mt-3 bajo:min-h-16"
            >
              <Icono nombre="play" className="h-7 w-7" />
              Empezar
              <kbd className="hidden border-fondo/40! text-sm! text-fondo! lg:inline">Enter</kbd>
            </Link>

            <h2 className="mt-5 text-xl font-bold bajo:mt-4">Lo que harás</h2>
            <ul className={`mt-1 grid gap-x-8 ${ejercicios.length > 1 ? 'sm:grid-cols-2' : ''}`}>
              {ejercicios.map((e) => (
                <li key={e.id} className="flex items-baseline justify-between gap-3 border-b border-borde py-2 text-lg leading-tight">
                  <span>{e.nombre}</span>
                  <b className="max-w-[55%] shrink-0 text-right font-bold">{e.cantidad}</b>
                </li>
              ))}
            </ul>
          </div>

          <section aria-labelledby="semana-actual">
            <div className="mb-2 flex items-center justify-between gap-4">
              <h2 id="semana-actual" className="lejos text-2xl">
                Semana {sesion.semana} de {PROGRAMA_ACTUAL.sesiones.at(-1)?.semana}
              </h2>
              <Link
                href="/programa"
                className="inline-flex min-h-11 items-center text-lg text-brasa underline underline-offset-4 transition-colors hover:text-tinta"
              >
                Todo el programa
              </Link>
            </div>
            <CicloSemana sesiones={semana} actualId={sesion.id} hechas={hechas} onElegir={setRutina} />
          </section>
        </div>

        <Escena
          elemento={elementoDe(sesion)}
          className="max-lg:-mx-5 max-lg:aspect-square lg:sticky lg:top-0 lg:h-dvh"
        >
          <Figura key={sesion.id} actores={ejercicios} />
        </Escena>
      </main>

      <FichaRutina sesion={rutina} nivel={estado.nivel} hecha={!!rutina && hechas.has(rutina.id)} onCerrar={cerrarRutina} />
    </Marco>
  );
}
