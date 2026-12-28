'use client';

import { useCallback, useMemo, useState } from 'react';
import { formatearDuracion } from '@/lib/compilador';
import { exportarRespaldo, parsearRespaldo, resumen, useProgreso, type Registro } from '@/lib/progreso';
import { PROGRAMA_ACTUAL, TODAS_LAS_RUTINAS } from '@/data/programas/la-forja-iniciacion';
import { ETIQUETA_NIVEL } from '@/lib/tipos';
import { Boton, Hoja, Icono } from '@/components/Piezas';
import { Cabecera, Marco } from '@/components/Navegacion';

const fmtDia = new Intl.DateTimeFormat('es-CL', { weekday: 'short', day: 'numeric', month: 'short' });
const fmtHora = new Intl.DateTimeFormat('es-CL', { hour: '2-digit', minute: '2-digit' });
const fmtMes = new Intl.DateTimeFormat('es-CL', { month: 'long', year: 'numeric' });

export default function Historial() {
  const { estado, listo, borrarRegistro, importar } = useProgreso();
  const [panel, setPanel] = useState<'' | 'exportar' | 'importar'>('');
  const [texto, setTexto] = useState('');
  const [aviso, setAviso] = useState('');
  const [porBorrar, setPorBorrar] = useState<Registro | null>(null);
  const cerrarBorrar = useCallback(() => setPorBorrar(null), []);
  const stats = useMemo(() => resumen(estado.historial), [estado.historial]);
  const minutos = useMemo(
    () => estado.historial.reduce((t, r) => t + r.duracionSeg, 0),
    [estado.historial],
  );

  // Agrupado por mes, del más reciente al más antiguo.
  const porMes = useMemo(() => {
    const grupos = new Map<string, Registro[]>();
    for (const r of estado.historial) {
      const k = fmtMes.format(new Date(r.fecha));
      grupos.set(k, [...(grupos.get(k) ?? []), r]);
    }
    return [...grupos.entries()];
  }, [estado.historial]);

  return (
    <Marco ancho="max-w-3xl" abajo="pb-28">
      <Cabecera />
      <main className="space-y-8">
        <div>
          <h1 className="lejos text-4xl lg:text-5xl">Historial</h1>
          <p className="tabular mt-2 text-xl text-tenue">
            {stats.total} entrenamientos · {listo && minutos ? formatearDuracion(minutos) : '0 min'} · {stats.racha}{' '}
            días seguidos
          </p>
        </div>

        {listo && estado.historial.length === 0 ? (
          <div className="flex flex-col items-center gap-4 py-16 text-center">
            <p className="lejos text-3xl">Aquí quedará tu progreso</p>
            <p className="max-w-sm text-lg text-tenue">
              Cuando termines tu primer entrenamiento verás la fecha, la duración y el peso que usaste.
            </p>
            <Boton href="/" variante="principal" className="mt-2 gap-2">
              <Icono nombre="play" className="h-5 w-5" />
              Empezar el de hoy
            </Boton>
          </div>
        ) : null}

        {porMes.map(([mes, registros]) => (
          <section key={mes}>
            <h2 className="lejos mb-2 text-3xl first-letter:uppercase">
              {mes}
            </h2>
            <ul className="divide-y divide-borde border-y border-borde">
              {registros.map((r) => {
                const actual = PROGRAMA_ACTUAL.sesiones.find((x) => x.id === r.sesionId);
                const s = actual ?? TODAS_LAS_RUTINAS.find((x) => x.id === r.sesionId);
                const fecha = new Date(r.fecha);
                return (
                  <li key={r.fecha} className="flex items-start gap-4 py-4">
                    <span className="tabular w-14 shrink-0 text-center">
                      <span className="cifras block text-3xl leading-none">{fecha.getDate()}</span>
                      <span className="block text-base text-tenue">
                        {fmtDia.format(fecha).split(' ')[0].replace(',', '')}
                      </span>
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-xl leading-tight font-bold">
                        {actual
                          ? `S${actual.semana} · Rutina ${actual.letra}`
                          : s
                            ? 'Rutina anterior'
                            : 'Rutina anterior'}
                        {s?.nombre ? ` · ${s.nombre}` : ''}
                      </p>
                      <p className="mt-1 text-lg text-tenue">
                        {formatearDuracion(r.duracionSeg)} · {ETIQUETA_NIVEL[r.nivel]} · {fmtHora.format(fecha)}
                        {r.volumen
                          ? ` · ${(r.volumen.peso * r.volumen.reps).toLocaleString('es-CL')} kg`
                          : ''}
                      </p>
                      {r.nota ? <p className="mt-1 text-lg text-tenue italic">{r.nota}</p> : null}
                    </div>
                    <button
                      onClick={() => setPorBorrar(r)}
                      className="-mr-2 grid h-11 w-11 shrink-0 cursor-pointer place-items-center text-tenue transition-colors hover:bg-superficie hover:text-tinta"
                      aria-label="Borrar entrenamiento"
                    >
                      <Icono nombre="cerrar" className="h-4 w-4" />
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}

        <section className="space-y-3 border-t border-borde pt-6">
          <h2 className="lejos text-3xl">Respaldo</h2>
          <div className="flex flex-wrap gap-2">
            <button
              className="btn btn--contorno btn--chico"
              onClick={() => {
                setTexto(exportarRespaldo(estado));
                setPanel('exportar');
                setAviso('');
              }}
            >
              Exportar progreso
            </button>
            <button
              className="btn btn--contorno btn--chico"
              onClick={() => {
                setTexto('');
                setPanel('importar');
                setAviso('');
              }}
            >
              Importar progreso
            </button>
          </div>
          {panel ? (
            <div className="space-y-2">
              <p className="text-lg text-tenue">
                {panel === 'exportar'
                  ? 'Copia este texto y guárdalo. Para pasarlo a otro dispositivo, pégalo en Importar progreso.'
                  : 'Pega aquí el texto del respaldo. Se une a tu historial actual sin duplicar.'}
              </p>
              <textarea
                value={texto}
                onChange={(e) => setTexto(e.target.value)}
                readOnly={panel === 'exportar'}
                rows={8}
                className="w-full border-2 border-linea bg-transparent p-3 font-mono text-sm"
              />
              <div className="flex gap-2">
                {panel === 'exportar' ? (
                  <button
                    className="btn btn--contorno btn--chico"
                    onClick={async () => {
                      try {
                        await navigator.clipboard.writeText(texto);
                        setAviso('Copiado al portapapeles.');
                      } catch {
                        setAviso('No pude copiar solo: selecciona el texto y usa Cmd+C.');
                      }
                    }}
                  >
                    Copiar
                  </button>
                ) : (
                  <button
                    className="btn btn--contorno btn--chico"
                    onClick={() => {
                      try {
                        const nuevo = parsearRespaldo(texto);
                        importar(nuevo);
                        setAviso(`Listo: ${nuevo.historial.length} entrenamientos importados.`);
                        setTexto('');
                      } catch (e) {
                        setAviso(e instanceof Error ? e.message : 'No se pudo importar.');
                      }
                    }}
                  >
                    Importar
                  </button>
                )}
                <button className="btn btn--fantasma btn--chico" onClick={() => setPanel('')}>
                  Cerrar
                </button>
              </div>
              {aviso ? <p role="status" className="text-lg">{aviso}</p> : null}
            </div>
          ) : null}
        </section>
      </main>
      <Hoja abierta={!!porBorrar} onCerrar={cerrarBorrar} titulo="¿Borrar este entrenamiento?">
        <div className="space-y-5">
          <div>
            <h2 className="lejos text-4xl">¿Borrar este entrenamiento?</h2>
            <p className="mt-2 text-tenue">Se quita del historial y no se puede deshacer.</p>
          </div>
          <div className="flex flex-col gap-3">
            <Boton variante="principal" onClick={cerrarBorrar} foco>
              Conservarlo
            </Boton>
            <Boton
              variante="salida"
              onClick={() => {
                if (porBorrar) borrarRegistro(porBorrar.fecha);
                cerrarBorrar();
              }}
            >
              Borrar
            </Boton>
          </div>
        </div>
      </Hoja>
    </Marco>
  );
}
