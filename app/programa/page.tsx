'use client';

import { useCallback, useMemo, useState, type CSSProperties } from 'react';
import { compilarSesion, duracionEstimadaSeg, formatearDuracion } from '@/lib/compilador';
import { sesionesCompletadas, siguienteSesion, useProgreso } from '@/lib/progreso';
import { PROGRAMA_ACTUAL } from '@/data/programas/la-forja-iniciacion';
import { patronDe, type Patron } from '@/lib/patrones';
import { Anillo, Etiqueta, Icono, Zonas } from '@/components/Piezas';
import { Cabecera, Marco } from '@/components/Navegacion';
import { ELEMENTOS, elementoDe } from '@/lib/elementos';
import FichaRutina from '@/components/FichaRutina';
import type { Sesion } from '@/lib/tipos';

export default function Programa() {
  const { estado, listo } = useProgreso();
  const [rutina, setRutina] = useState<Sesion | null>(null);
  const cerrarRutina = useCallback(() => setRutina(null), []);
  const hechas = useMemo(() => sesionesCompletadas(estado.historial), [estado.historial]);
  const proxima = useMemo(
    () => siguienteSesion(PROGRAMA_ACTUAL, estado.historial),
    [estado.historial],
  );

  // Duración y zonas de cada rutina, calculadas una vez por nivel.
  const info = useMemo(
    () =>
      new Map(
        PROGRAMA_ACTUAL.sesiones.map((s) => {
          const pasos = compilarSesion(s, estado.nivel);
          const zonas = new Map<Patron, number>();
          for (const p of pasos)
            if (p.tipo === 'trabajo')
              for (const m of p.movimientos) {
                const z = patronDe(m.ejercicio.id);
                zonas.set(z, (zonas.get(z) ?? 0) + 1);
              }
          return [
            s.id,
            {
              duracion: formatearDuracion(duracionEstimadaSeg(pasos)),
              zonas: [...zonas.entries()].sort((a, b) => b[1] - a[1]).map(([z]) => z),
            },
          ];
        }),
      ),
    [estado.nivel],
  );

  const semanas = [...new Set(PROGRAMA_ACTUAL.sesiones.map((s) => s.semana))];
  const total = PROGRAMA_ACTUAL.sesiones.length;
  const nHechas = listo ? PROGRAMA_ACTUAL.sesiones.filter((s) => hechas.has(s.id)).length : 0;

  return (
    <Marco ancho="max-w-6xl" abajo="pb-28">
      <Cabecera />
      <main>
        <div className="mb-6 flex items-center gap-5">
          <Anillo valor={nHechas / total} tamano={72} grosor={7}>
            <span className="text-base">{Math.round((nHechas / total) * 100)}%</span>
          </Anillo>
          <div className="min-w-0 space-y-1">
            <h1 className="lejos text-4xl lg:text-5xl">Programa</h1>
            <p className="text-xl text-tenue">
              {PROGRAMA_ACTUAL.nombre} · {nHechas} de {total} completados
            </p>
          </div>
        </div>

        {/* Saltos rápidos entre semanas */}
        <nav aria-label="Semanas" className="sticky top-0 z-20 -mx-5 mb-6 bg-fondo px-5 py-3 lg:static lg:mx-0 lg:bg-transparent lg:px-0">
          <ul className="flex gap-2 overflow-x-auto">
            {semanas.map((semana) => {
              const delaSemana = PROGRAMA_ACTUAL.sesiones.filter((s) => s.semana === semana);
              const completa = listo && delaSemana.every((s) => hechas.has(s.id));
              const actual = listo && proxima.semana === semana;
              return (
                <li key={semana}>
                  <a
                    href={`#semana-${semana}`}
                    className={`flex min-h-12 items-center gap-1.5 px-4 text-lg font-bold whitespace-nowrap transition-colors ${
                      actual
                        ? 'bg-brasa text-hondo'
                        : completa
                          ? 'bg-superficie text-listo hover:bg-borde'
                          : 'bg-superficie text-tenue hover:bg-borde hover:text-tinta'
                    }`}
                  >
                    {completa && !actual ? <Icono nombre="check" className="h-3.5 w-3.5" /> : null}
                    Semana {semana}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="grid grid-cols-1 gap-x-10 gap-y-10 lg:grid-cols-2">
          {semanas.map((semana) => {
            const delaSemana = PROGRAMA_ACTUAL.sesiones.filter((s) => s.semana === semana);
            const completas = listo ? delaSemana.filter((s) => hechas.has(s.id)).length : 0;
            return (
              <section key={semana} id={`semana-${semana}`} className="scroll-mt-20 space-y-3">
                <div className="flex items-center gap-3 px-1">
                  <h2 className="lejos text-3xl">Semana {semana}</h2>
                  <div className="h-2 flex-1 overflow-hidden bg-superficie-alta">
                    <div
                      className="h-full bg-listo"
                      style={{ width: `${(completas / delaSemana.length) * 100}%` }}
                    />
                  </div>
                  <span className="tabular text-lg text-tenue">
                    {completas}/{delaSemana.length}
                  </span>
                </div>
                <ul className="space-y-2">
                  {delaSemana.map((s) => {
                    const esProxima = listo && s.id === proxima.id;
                    const hecha = listo && hechas.has(s.id);
                    const d = info.get(s.id)!;
                    return (
                      <li key={s.id}>
                        <button
                          onClick={() => setRutina(s)}
                          style={{ '--color-brasa': ELEMENTOS[elementoDe(s)].color } as CSSProperties}
                          className={`flex w-full cursor-pointer items-center gap-4 border-2 p-3 pr-4 text-left transition-[background-color,scale] duration-150 ease-salida active:scale-[0.99] ${
                            esProxima
                              ? 'border-brasa bg-seleccion'
                              : 'border-transparent bg-superficie hover:bg-seleccion'
                          }`}
                        >
                          <span
                            className={`grid h-14 w-14 shrink-0 place-items-center ${
                              esProxima
                                ? 'bg-brasa text-hondo'
                                : hecha
                                  ? 'bg-listo/15 text-listo'
                                  : 'bg-superficie-alta text-brasa'
                            }`}
                          >
                            {hecha && !esProxima ? <Icono nombre="check" className="h-6 w-6" /> : <Icono nombre={elementoDe(s)} className="h-7 w-7" />}
                          </span>
                          <div className="min-w-0 flex-1">
                            <p className="line-clamp-2 text-xl leading-tight font-bold">
                              Rutina {s.letra}
                              {s.nombre ? ` · ${s.nombre}` : ''}
                            </p>
                            <p className="line-clamp-1 text-lg text-tenue">{s.resumen}</p>
                            <p className="mt-1 flex flex-wrap items-center gap-x-3 text-base text-tenue">
                              <span className="inline-flex items-center gap-1">
                                <Icono nombre="reloj" className="h-4 w-4" />
                                {d.duracion}
                              </span>
                              <Zonas patrones={d.zonas} />
                            </p>
                          </div>
                          {esProxima ? (
                            <Etiqueta tono="brasa">Sigue</Etiqueta>
                          ) : (
                            <Icono nombre="adelante" className="h-4 w-4 shrink-0 text-tenue" />
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </section>
            );
          })}
        </div>
      </main>
      <FichaRutina sesion={rutina} nivel={estado.nivel} hecha={!!rutina && listo && hechas.has(rutina.id)} onCerrar={cerrarRutina} />
    </Marco>
  );
}
