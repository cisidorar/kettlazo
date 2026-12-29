'use client';

import { memo, useCallback, useEffect, useEffectEvent, useMemo, useRef, useState, type ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { compilarSesion, mmss, segundosAutoguiado } from '@/lib/compilador';
import { audioListo, despertarAudio, sonarHipertrofia } from '@/lib/audio';
import { pantallaCompleta } from '@/lib/escritorio';
import { useProgreso, type Registro } from '@/lib/progreso';
import { useRunner } from '@/lib/useRunner';
import { useMantenerPantalla } from '@/lib/wakelock';
import type { MovimientoResuelto, Nivel, Paso, Sesion } from '@/lib/tipos';
import { leerCantidad, textoCantidad } from '@/lib/cantidad';
import { ETIQUETA_LADO, ETIQUETA_NIVEL } from '@/lib/tipos';
import { patronDe, type Patron } from '@/lib/patrones';
import Demo from './Demo';
import Cadencia from './Cadencia';
import AnilloElementos from './Elementos';
import Escena from './Escena';
import Figura, { type Viendo } from './Figura';
import Reloj from './Reloj';
import { demoResuelta } from '@/lib/videos';
import { elementoDe } from '@/lib/elementos';
import { useTema } from '@/lib/useTema';
import {
  Boton,
  Hoja,
  Icono,
  Llama,
  Miniatura,
  TiraSemana,
} from './Piezas';

export default function Runner({ sesion }: { sesion: Sesion }) {
  const { estado, listo, registrar, actualizar } = useProgreso();
  useTema(elementoDe(sesion));

  if (!listo) {
    return (
      <main className="grid min-h-dvh place-items-center text-tenue">
        <span className="animate-pulse">Cargando…</span>
      </main>
    );
  }

  return (
    <Entrenamiento
      sesion={sesion}
      nivel={estado.nivel}
      sonido={estado.sonido}
      historial={estado.historial}
      onSonido={(v) => actualizar({ sonido: v })}
      onGuardar={registrar}
    />
  );
}

/** Ejercicios distintos de una lista de pasos y sus zonas, de la más a la menos frecuente. */
function analizar(pasos: Paso[]) {
  const ids = new Map<string, number>();
  for (const p of pasos)
    if (p.tipo === 'trabajo')
      for (const m of p.movimientos) ids.set(m.ejercicio.id, (ids.get(m.ejercicio.id) ?? 0) + 1);
  const conteo = new Map<Patron, number>();
  for (const [id, n] of ids) conteo.set(patronDe(id), (conteo.get(patronDe(id)) ?? 0) + n);
  return {
    nEjercicios: ids.size,
    zonas: [...conteo.entries()].sort((a, b) => b[1] - a[1]).map(([p]) => p),
  };
}

function Entrenamiento({
  sesion,
  nivel,
  sonido,
  historial,
  onSonido,
  onGuardar,
}: {
  sesion: Sesion;
  nivel: Nivel;
  sonido: boolean;
  historial: Registro[];
  onSonido: (activo: boolean) => void;
  onGuardar: ReturnType<typeof useProgreso>['registrar'];
}) {
  const router = useRouter();
  const pasos = useMemo(() => compilarSesion(sesion, nivel), [sesion, nivel]);
  const r = useRunner(pasos, sonido);
  useMantenerPantalla(r.estado === 'corriendo' || r.estado === 'pausado');
  const [verSesion, setVerSesion] = useState(false);
  const [confirmandoSalida, setConfirmandoSalida] = useState(false);
  const cerrarSalida = useCallback(() => setConfirmandoSalida(false), []);
  // Video de técnica elegido; null = hoja cerrada
  const [tecnica, setTecnica] = useState<number | null>(null);
  const cerrarTecnica = useCallback(() => setTecnica(null), []);
  const [viendo, setViendo] = useState<Viendo | null>(null);

  // Teclado en escritorio: espacio pausa/sigue, flechas cambian de paso.
  const control = useRef(r);
  useEffect(() => {
    control.current = r;
  });

  // Sin portada: al entrar a una rutina queda todo cargado y detenido hasta que das play.
  const arrancado = useRef(false);
  useEffect(() => {
    if (arrancado.current) return;
    arrancado.current = true;
    // Desde "Empezar" de la pantalla de hoy (?auto=1) la cuenta previa corre sola: un solo gesto
    // y te puedes alejar. Sin eso, queda cargado y detenido hasta que das play.
    const auto = new URLSearchParams(window.location.search).get('auto') === '1';
    if (auto) {
      control.current.empezar();
      void pantallaCompleta('entrar');
    } else control.current.preparar();
    if (window.location.search) window.history.replaceState(null, '', window.location.pathname);
  }, []);
  const cerrarSesion = useCallback(() => setVerSesion(false), []);

  // Un pop up tapa el reloj: el tiempo se detiene mientras está abierto y sigue al cerrarlo.
  const tapado = verSesion || confirmandoSalida || tecnica !== null;
  const pausadoPorPopup = useRef(false);
  useEffect(() => {
    const c = control.current;
    if (tapado && c.estado === 'corriendo') {
      pausadoPorPopup.current = true;
      c.pausar();
    } else if (!tapado && pausadoPorPopup.current) {
      pausadoPorPopup.current = false;
      if (c.estado === 'pausado') c.reanudar();
    }
  }, [tapado]);

  // Teclado pensado para entrenar a un par de metros: cualquier tecla marca "Listo" en las rondas,
  // Espacio pausa en lo cronometrado, P pausa siempre, + suma tiempo y F pone pantalla completa.
  useEffect(() => {
    const alTeclear = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const c = control.current;
      if (c.estado !== 'corriendo' && c.estado !== 'pausado') return;
      const t = e.target as HTMLElement | null;
      if (t && ['INPUT', 'TEXTAREA'].includes(t.tagName)) return;
      if (document.querySelector('[role="dialog"]')) return;
      const k = e.key;
      const tecla = k.length === 1 || k === 'Enter';
      if (!tecla && k !== 'ArrowRight' && k !== 'ArrowLeft') return; // Shift, Tab, F5… no cuentan
      e.preventDefault(); // un botón con foco no debe además "hacer clic" con Espacio/Enter
      const pausar = () => (c.estado === 'pausado' ? c.reanudar() : c.pausar());
      if (k === 'ArrowRight') c.avanzar(false);
      else if (k === 'ArrowLeft') c.retroceder();
      else if (k === 'f' || k === 'F') void pantallaCompleta();
      else if (k === 'p' || k === 'P') pausar();
      else if (k === '+' || k === '=') c.extender(15);
      else if (c.estado === 'pausado') c.reanudar();
      else if (c.paso.modo === 'autoguiado') c.avanzar(false);
      else if (k === ' ') pausar();
    };
    window.addEventListener('keydown', alTeclear);
    return () => window.removeEventListener('keydown', alTeclear);
  }, []);

  // Los navegadores a veces exigen un gesto antes de dejar sonar: si no suena, se pide una tecla.
  const [sinAudio, setSinAudio] = useState(false);
  useEffect(() => {
    if (!sonido) return;
    const id = window.setTimeout(() => {
      if (!audioListo()) setSinAudio(true);
    }, 900);
    const desbloquear = () => {
      despertarAudio();
      setSinAudio(false);
    };
    window.addEventListener('keydown', desbloquear);
    window.addEventListener('pointerdown', desbloquear);
    return () => {
      window.clearTimeout(id);
      window.removeEventListener('keydown', desbloquear);
      window.removeEventListener('pointerdown', desbloquear);
    };
  }, [sonido]);

  // Al dejar el entrenamiento (terminar o salir) se vuelve a la ventana normal.
  // (El temporizador evita salir en el montaje doble de React en desarrollo.)
  const vivo = useRef(true);
  useEffect(() => {
    vivo.current = true;
    return () => {
      vivo.current = false;
      window.setTimeout(() => {
        if (!vivo.current) void pantallaCompleta('salir');
      }, 0);
    };
  }, []);

  // El cursor estorba sobre un reloj que se mira de lejos: se oculta tras 3 s sin moverlo.
  useEffect(() => {
    let id = 0;
    const mostrar = () => {
      document.body.classList.remove('sin-cursor');
      window.clearTimeout(id);
      id = window.setTimeout(() => document.body.classList.add('sin-cursor'), 3000);
    };
    mostrar();
    window.addEventListener('mousemove', mostrar);
    return () => {
      window.removeEventListener('mousemove', mostrar);
      window.clearTimeout(id);
      document.body.classList.remove('sin-cursor');
    };
  }, []);

  const titulo = sesion.nombre ?? `Rutina ${sesion.letra}`;

  if (r.estado === 'listo') {
    return <main className="min-h-dvh" aria-busy="true" />;
  }

  if (r.estado === 'terminado') {
    return (
      <Final
        sesion={sesion}
        nivel={nivel}
        pasos={pasos}
        titulo={titulo}
        historial={historial}
        duracionSeg={r.transcurridoSeg}
        pideVolumen={pasos.some((p) => p.registroVolumen)}
        onGuardar={(extra) => {
          onGuardar({
            sesionId: sesion.id,
            fecha: new Date().toISOString(),
            nivel,
            duracionSeg: r.transcurridoSeg,
            ...extra,
          });
          router.push('/');
        }}
        onSalir={() => router.push('/')}
      />
    );
  }

  const paso = r.paso;
  const cronometrado = paso.modo === 'cronometrado';
  const enDescanso = paso.tipo === 'descanso';
  const esPrep = paso.tipo === 'preparacion';
  const esTrabajo = paso.tipo === 'trabajo';
  const enPausa = r.estado === 'pausado';
  const sinEmpezar = enPausa && r.indice === 0 && r.transcurridoSeg === 0;
  // Pausa "de verdad" (ya habías empezado): el reloj se atenúa para notarlo de lejos.
  const pausado = enPausa && !sinEmpezar;
  // Salir sin haber empezado es inocuo; con la sesión en curso se pide confirmar para no perderla de un toque.
  const pedirSalida = () => (sinEmpezar ? router.push('/') : setConfirmandoSalida(true));

  // Lo que viene es el próximo paso de TRABAJO: si hubiera otra transición entre medio, se salta.
  const proximoTrabajo = pasos.slice(r.indice + 1).find((p) => p.tipo === 'trabajo');
  const mostrados = enDescanso ? (proximoTrabajo?.movimientos ?? []) : paso.movimientos;
  const unico = esTrabajo && mostrados.length === 1 ? mostrados[0] : null;
  const demoIdx = demoResuelta(mostrados, tecnica ?? 0);

  // En descanso se sigue diciendo el minuto o la ronda que acaba de pasar
  const ubicado = esTrabajo ? paso : (pasos.slice(0, r.indice).findLast((p) => p.tipo === 'trabajo') ?? null);
  const [posicion, posicionDe] = ubicado ? ubicado.contexto.split(' · ')[0].split(/ (?=de \d)/) : [titulo, ''];

  const segundos = Math.ceil(r.restanteSeg);
  // Últimos 3 segundos de cualquier cuenta: el número late para avisar el cambio desde lejos.
  const porTerminar = r.estado === 'corriendo' && segundos >= 1 && segundos <= 3;
  const duracion = cronometrado ? (paso.duracionSeg ?? 0) : segundosAutoguiado(paso);
  const fraccion = duracion ? Math.min(1, r.restanteSeg / duracion) : 1;
  const enSegundos = segundos <= 60;

  // Tiempo que falta de toda la sesión (los pasos que avanzas tú se estiman).
  const restanteTotal =
    r.restanteSeg +
    pasos.slice(r.indice + 1).reduce(
      (t, p) => t + (p.modo === 'cronometrado' ? (p.duracionSeg ?? 0) : segundosAutoguiado(p)),
      0,
    );
  const aproximado = pasos.some((p) => p.modo === 'autoguiado');

  const emomCompleto =
    esTrabajo && cronometrado && paso.duracionSeg === 60 && /^minuto/i.test(paso.contexto) && mostrados.every((m) => m.reps);

  const intenso = /hipertrofia/i.test(paso.etiquetaBloque);

  const aviso = paso.registroVolumen
    ? 'Anota el peso y las repeticiones al terminar.'
    : emomCompleto
      ? 'Al terminar, descansa hasta el próximo minuto.'
      : '';
  // Las indicaciones cortas van junto al reloj: así no le quitan alto.
  const indicacion = [enDescanso ? undefined : paso.nota, aviso].filter(Boolean).join(' ');
  const alLado = !!unico && !paso.cadencia && indicacion.length <= 90;

  const avisoSonido = sinAudio ? (
    <p role="status" className="animate-aparecer bg-alerta px-3 py-2 text-lg leading-snug font-bold text-[#12263f]">
      Presiona cualquier tecla para activar el sonido
    </p>
  ) : null;

  const reloj = (
    <Reloj
      elemento={elementoDe(sesion)}
      fraccion={fraccion}
      descanso={enDescanso}
      enMarcha={r.estado === 'corriendo'}
      pausado={pausado}
    >
      <span
        key={porTerminar ? segundos : 'reloj'}
        className={`cifras leading-[0.85] ${enSegundos ? 'text-[46cqw]' : 'text-[31cqw]'} ${
          pausado ? 'opacity-50' : porTerminar ? 'animate-latido' : ''
        }`}
      >
        {enSegundos ? Math.max(0, segundos) : mmss(r.restanteSeg)}
      </span>
      <span className="mt-[2cqw] text-[8cqw] leading-tight">
        {pausado ? 'en pausa' : cronometrado ? (enSegundos ? 'segundos' : 'minutos') : 'y avanza sola'}
      </span>
    </Reloj>
  );

  return (
    <main
      data-intenso={intenso || undefined}
      className="entrenando bg-fondo text-tinta lg:grid lg:h-dvh lg:grid-cols-[minmax(35rem,1fr)_1fr]"
    >
      {/* Se monta al entrar al bloque y no se repite en cada paso */}
      {intenso ? <Estallido key={paso.bloqueIdx} sonido={sonido} /> : null}
      {/* Ola del color del nuevo paso: confirma "cambió" (o "te escuché") sin mirar el texto */}
      {r.indice > 0 ? (
        <div
          key={r.indice}
          aria-hidden
          className="animate-ola pointer-events-none fixed inset-0 z-[45] opacity-0"
          style={{ background: enDescanso ? 'var(--color-tinta)' : 'var(--color-brasa)' }}
        />
      ) : null}

      <div className="flex min-w-0 flex-col gap-5 px-5 pt-[calc(var(--barra-titulo)+1.25rem)] pb-32 lg:h-dvh lg:px-10 lg:pb-7 xl:px-14 bajo:gap-3 bajo:pb-4">
        <header>
          <div className="flex items-center justify-between gap-4">
            <p className="min-w-0 truncate text-2xl">
              <b className="font-bold">{posicion}</b> {posicionDe}
            </p>
            <div className="flex shrink-0 items-center gap-3">
              <p className="mr-2 text-2xl whitespace-nowrap max-sm:hidden">
                Quedan{' '}
                <b className="tabular font-bold">
                  {aproximado ? '≈ ' : ''}
                  {mmss(restanteTotal)}
                </b>
              </p>
              <BotonBorde onClick={() => onSonido(!sonido)} className="max-sm:hidden">Sonido: {sonido ? 'sí' : 'no'}</BotonBorde>
              <BotonBorde onClick={pedirSalida} variante="salida">Salir</BotonBorde>
            </div>
          </div>
          <Avance pasos={pasos} indice={r.indice} />
          {sesion.bloques.length > 1 && paso.etiquetaBloque ? (
            <p className="mt-2 flex items-center gap-2 text-lg text-tenue bajo:mt-1">
              {/hipertrofia/i.test(paso.etiquetaBloque) ? <Llama className="h-5 w-5" /> : null}
              {paso.etiquetaBloque}
            </p>
          ) : null}
        </header>

        {paso.cadencia ? avisoSonido : null}

        <Ahora
          key={r.indice}
          titulo={enDescanso ? 'Descanso' : esPrep ? 'Prepárate' : ''}
          movimientos={mostrados}
          unico={unico}
          viendo={esPrep ? null : viendo}
          sinCantidad={!!paso.cadencia}
          nota={alLado || enDescanso ? undefined : paso.nota}
          aviso={alLado ? '' : aviso}
        />

        {esPrep ? (
          // Al prepararse el reloj va al centro de la escena; acá queda solo lo que se toca.
          <div className="flex min-h-0 flex-1 flex-col items-start justify-end gap-4">
            {avisoSonido}
            <BotonBorde onClick={() => r.extender(15)}>+15 segundos</BotonBorde>
          </div>
        ) : paso.cadencia && esTrabajo ? (
          <Cadencia
            cadencia={paso.cadencia}
            duracionSeg={paso.duracionSeg ?? 0}
            restanteSeg={r.restanteSeg}
            sonido={sonido}
            enMarcha={r.estado === 'corriendo'}
            pausado={pausado}
            sinEmpezar={sinEmpezar}
          />
        ) : (
          <div className="flex min-h-0 flex-1 items-center gap-6 lg:min-h-44">
            {/* El reloj crece hasta donde lo dejan el alto libre y la tarjeta de al lado */}
            <div className="grid min-w-0 flex-1 items-center self-stretch [container-type:size] max-lg:h-[60vw]">
              <div className="w-[min(100cqw,100cqh)]">{reloj}</div>
            </div>

            <div className="flex w-36 shrink-0 flex-col gap-4 sm:w-44">
              {esTrabajo ? <Sigue paso={proximoTrabajo} onAbrir={() => setVerSesion(true)} /> : null}
              <BotonBorde onClick={() => r.extender(15)}>+15 segundos</BotonBorde>
              {avisoSonido ?? (alLado && indicacion ? <p className="text-lg leading-snug text-brasa">{indicacion}</p> : null)}
            </div>
          </div>
        )}

        <div className="grid grid-cols-[1fr_2fr_1fr] gap-3 max-sm:grid-cols-[1fr_1.4fr_1fr] max-lg:fixed max-lg:inset-x-0 max-lg:bottom-0 max-lg:z-30 max-lg:border-t max-lg:border-borde max-lg:bg-fondo max-lg:px-4 max-lg:pt-3 max-lg:pb-[max(1rem,env(safe-area-inset-bottom))]">
          <BotonPaso onClick={r.retroceder}>Anterior</BotonPaso>
          {enPausa || cronometrado ? (
            <BotonPaso variante={pausado ? 'seguir' : 'principal'} onClick={enPausa ? r.reanudar : r.pausar}>
              <Icono nombre={enPausa ? 'play' : 'pausa'} className="h-6 w-6" />
              {sinEmpezar ? 'Empezar' : enPausa ? 'Seguir' : 'Pausa'}
              <Tecla>Espacio</Tecla>
            </BotonPaso>
          ) : (
            <BotonPaso variante="principal" onClick={() => r.avanzar(false)}>
              <Icono nombre="check" className="h-6 w-6" />
              Listo
              <Tecla>Espacio</Tecla>
            </BotonPaso>
          )}
          {enPausa || cronometrado ? (
            <BotonPaso onClick={() => r.avanzar(false)}>Siguiente</BotonPaso>
          ) : (
            <BotonPaso onClick={r.pausar}>Pausa</BotonPaso>
          )}
        </div>
      </div>

      <Escena
        elemento={elementoDe(sesion)}
        className="max-lg:mb-24 max-lg:aspect-square lg:h-dvh"
        centro={esPrep ? <div className="w-[min(72cqw,68cqh)]">{reloj}</div> : null}
      >
        {esPrep ? null : (
          <Figura
            key={r.indice}
            actores={mostrados.map((m) => ({ id: m.ejercicio.id, nombre: m.ejercicio.nombre, lado: m.lado, reps: m.reps, segundos: m.segundos }))}
            contar={esTrabajo && !paso.cadencia}
            enMarcha={r.estado === 'corriendo'}
            onTecnica={demoIdx >= 0 ? () => setTecnica(demoIdx) : undefined}
            onViendo={setViendo}
          />
        )}
      </Escena>

      <Hoja abierta={tecnica !== null && demoIdx >= 0} onCerrar={cerrarTecnica} titulo="Técnica" ancho="max-w-2xl">
        <Demo movimientos={mostrados} activo={demoIdx} onCambiar={setTecnica} className="mx-auto w-full max-w-[70dvh]" />
        <Boton onClick={cerrarTecnica} className="mt-4 w-full text-lg">
          Cerrar
        </Boton>
      </Hoja>

      <Hoja abierta={verSesion} onCerrar={cerrarSesion} titulo="Sesión completa">
        <SesionCompleta pasos={pasos} actual={r.indice} />
        <p className="mt-5 text-tenue max-lg:hidden">
          Teclas: <kbd>P</kbd> pausa, <kbd>←</kbd> <kbd>→</kbd> cambian de paso, <kbd>+</kbd> suma 15 segundos,{' '}
          <kbd>F</kbd> pantalla completa.
        </p>
      </Hoja>

      <Hoja abierta={confirmandoSalida} onCerrar={cerrarSalida} titulo="¿Salir del entrenamiento?">
        <div className="space-y-5">
          <div>
            <h2 className="lejos text-4xl">¿Salir del entrenamiento?</h2>
            <p className="mt-2 text-tenue">
              Si sales sin guardar, este entrenamiento no quedará en tu historial.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <Boton variante="principal" onClick={cerrarSalida} foco>
              Seguir entrenando
            </Boton>
            <Boton
              variante="contorno"
              onClick={() => {
                cerrarSalida();
                r.terminar();
              }}
            >
              Terminar y guardar
            </Boton>
            <Boton variante="salida" onClick={() => router.push('/')}>
              Salir sin guardar
            </Boton>
          </div>
        </div>
      </Hoja>
    </main>
  );
}

/** La entrada a la hipertrofia: se ve y suena una vez, al montarse. */
function Estallido({ sonido }: { sonido: boolean }) {
  const sonar = useEffectEvent(() => {
    if (sonido) sonarHipertrofia();
  });
  useEffect(() => sonar(), []);
  return (
    <div aria-hidden className="estallido pointer-events-none fixed inset-0 z-[46] flex items-center bg-[#d9230f] text-[#fff4ec]">
      <div className="flex w-full flex-col items-center gap-4 lg:w-1/2">
        <Llama className="h-40 w-40" />
        <p className="lejos text-[min(13vw,8rem)] leading-none lg:text-[min(7vw,8rem)]">¡Hipertrofia!</p>
      </div>
    </div>
  );
}

const mayus = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);

/** Parte la secuencia en tramos seguidos con la misma mano ("Mano derecha", "Mano
 *  izquierda", y "Sin kettlebell"/"Luego" para lo demás). Si no hay manos, un solo tramo sin título. */
function agrupar(movs: MovimientoResuelto[]) {
  const clave = (m: MovimientoResuelto) => (m.lado === 'derecha' || m.lado === 'izquierda' ? m.lado : '');
  const grupos: { clave: string; items: { m: MovimientoResuelto; i: number }[] }[] = [];
  movs.forEach((m, i) => {
    const k = clave(m);
    const ultimo = grupos[grupos.length - 1];
    if (ultimo && ultimo.clave === k) ultimo.items.push({ m, i });
    else grupos.push({ clave: k, items: [{ m, i }] });
  });
  const hayManos = grupos.some((g) => g.clave !== '');
  return grupos.map((g) => ({
    items: g.items,
    titulo: !hayManos ? '' : g.clave ? mayus(ETIQUETA_LADO[g.clave as 'derecha']) : 'Luego',
  }));
}


/** Una barra por paso de trabajo, juntas las de la misma vuelta: hechas, la de ahora y las que faltan. */
const Avance = memo(function Avance({ pasos, indice }: { pasos: Paso[]; indice: number }) {
  const grupos: { clave: string; idx: number[] }[] = [];
  pasos.forEach((p, i) => {
    if (p.tipo !== 'trabajo') return;
    const clave = `${p.bloqueIdx} ${p.contexto.match(/vuelta \d+/i)?.[0] ?? ''}`;
    const ultimo = grupos.at(-1);
    if (ultimo?.clave === clave) ultimo.idx.push(i);
    else grupos.push({ clave, idx: [i] });
  });
  return (
    <div className="mt-4 flex gap-3 bajo:mt-3" aria-hidden>
      {grupos.map((g, n) => (
        <div key={n} className="flex min-w-0 gap-1" style={{ flex: g.idx.length }}>
          {g.idx.map((i) => (
            <span
              key={i}
              className={`h-2.5 min-w-0 flex-1 transition-colors duration-300 ${
                i < indice ? 'bg-brasa' : i === indice ? 'bg-tinta' : 'bg-borde'
              }`}
            />
          ))}
        </div>
      ))}
    </div>
  );
});

/** Qué hacer: un ejercicio en grande, o la lista si son varios (una ronda, o lo que viene en un descanso).
 *  Memoizado: no depende del reloj, así que no se rehace en cada tick. */
const Ahora = memo(function Ahora({
  titulo,
  movimientos,
  unico,
  viendo,
  sinCantidad,
  nota,
  aviso,
}: {
  titulo: string;
  movimientos: MovimientoResuelto[];
  unico: MovimientoResuelto | null;
  /** En una lista, se marca el ejercicio que muestra el video. */
  viendo: Viendo | null;
  /** La cuenta guiada ya dice en qué repetición vas. */
  sinCantidad: boolean;
  nota?: string;
  aviso: string;
}) {
  const extra = [nota, aviso].filter(Boolean).join(' ');
  if (unico) {
    const { principal, unidad, detalle, esNumero } = leerCantidad(unico);
    const lado = unico.lado && unico.lado !== 'ambos' ? ETIQUETA_LADO[unico.lado] : '';
    const letras = Math.max(...unico.ejercicio.nombre.split(' ').map((p) => p.length));
    return (
      <section className="animate-entrar shrink-0">
        {/* Nombre a la izquierda y cuánto a la derecha: en una sola franja, así el reloj tiene más alto */}
        <div className="flex items-center justify-between gap-6">
          <div className="@container min-w-0 flex-1">
            <h1
              className="lejos leading-[0.95] text-balance"
              style={{ fontSize: `clamp(2.5rem, min(${(100 / (letras * 0.62)).toFixed(1)}cqw, 20cqw, 11dvh), 6rem)` }}
            >
              {unico.ejercicio.nombre}
            </h1>
          </div>
          {!sinCantidad && (principal || lado) ? (
            <p className="max-w-[45%] shrink-0 text-right leading-tight">
              {principal ? (
                <span className={`block ${esNumero ? 'cifras text-[min(13dvh,7.5rem)] leading-[0.9]' : 'text-4xl font-bold'}`}>
                  {principal}
                </span>
              ) : null}
              <span className="block text-3xl bajo:text-2xl">{principal ? [unidad, lado].filter(Boolean).join(', ') : mayus(lado)}</span>
              {detalle ? <span className="block text-xl text-tenue">{detalle}</span> : null}
            </p>
          ) : null}
        </div>
        {!unico.lado && viendo?.lado && viendo.lado !== 'ambos' ? (
          <p className="mt-1 text-2xl font-bold text-brasa">Ahora: {ETIQUETA_LADO[viendo.lado]}</p>
        ) : null}
        {unico.nota ? <p className="mt-2 text-2xl leading-snug bajo:text-xl">{unico.nota}</p> : null}
        {extra ? <p className="mt-2 text-2xl leading-snug text-brasa bajo:text-xl">{extra}</p> : null}
      </section>
    );
  }

  const n = movimientos.length;
  // El primero que coincide con el video: si el ejercicio se repite en la lista, se marca uno solo.
  const enVideo =
    n > 1 && viendo
      ? movimientos.findIndex((m) => m.ejercicio.id === viendo.id && (!m.lado || !viendo.lado || m.lado === viendo.lado))
      : -1;
  const chica = n <= 4 ? 'text-2xl bajo:text-xl' : 'text-xl bajo:text-lg';
  const grande = n <= 4 ? 'text-5xl bajo:text-4xl' : 'text-4xl bajo:text-3xl';
  const talla = n <= 2 ? 'text-4xl bajo:text-3xl' : n <= 4 ? 'text-3xl bajo:text-2xl' : 'text-2xl bajo:text-xl';
  return (
    <section className="animate-entrar min-h-0 lg:overflow-y-auto lg:[scrollbar-width:thin]">
      {titulo ? <h1 className="lejos text-[clamp(2.75rem,10dvh,5.5rem)] leading-[0.95]">{titulo}</h1> : null}
      {agrupar(movimientos).map((g, gi) => (
        <div key={gi}>
          {g.titulo ? <h2 className="mt-2 text-xl font-bold text-brasa">{g.titulo}</h2> : null}
          <ol>
            {g.items.map(({ m, i }) => {
              const { principal, unidad, detalle, esNumero } = leerCantidad(m);
              const lado = !g.titulo && m.lado && m.lado !== 'ambos' ? ETIQUETA_LADO[m.lado] : '';
              const este = i === enVideo;
              const tam = enVideo < 0 ? talla : este ? grande : chica;
              return (
                <li
                  key={i}
                  aria-current={este ? 'true' : undefined}
                  className={`-mx-3 flex items-baseline justify-between gap-4 border-b border-borde px-3 transition-colors duration-200 ${n <= 4 ? 'py-2' : 'py-1'} ${este ? 'bg-seleccion' : enVideo >= 0 ? 'text-tenue' : ''}`}
                >
                  <span className="min-w-0">
                    <span className={`lejos leading-tight ${tam}`}>{m.ejercicio.nombre}</span>
                    {lado || m.nota ? (
                      <span className="block text-xl leading-snug text-tenue">{[lado, m.nota].filter(Boolean).join('. ')}</span>
                    ) : null}
                  </span>
                  <span className={`max-w-[50%] shrink-0 text-right leading-tight ${tam}`}>
                    <b className={esNumero ? 'cifras' : 'text-2xl font-bold'}>
                      {este && viendo?.de ? `${viendo.rep} de ${viendo.de}` : principal}
                    </b>
                    {unidad && !(este && viendo?.de) ? <span className="text-xl"> {unidad}</span> : null}
                    {detalle && n <= 4 ? <span className="block text-base text-tenue">{detalle}</span> : null}
                  </span>
                </li>
              );
            })}
          </ol>
        </div>
      ))}
      {extra ? (
        <p className={`mt-2 leading-snug text-brasa ${extra.length > 90 || n > 4 ? 'text-lg' : 'text-2xl bajo:text-xl'}`}>{extra}</p>
      ) : null}
    </section>
  );
});

/** Lo que viene después de este paso. Al tocarla se abre la sesión completa. */
const Sigue = memo(function Sigue({ paso, onAbrir }: { paso?: Paso; onAbrir: () => void }) {
  const m = paso?.movimientos[0];
  const varios = (paso?.movimientos.length ?? 0) > 1;
  const { principal, unidad } = m ? leerCantidad(m) : { principal: '', unidad: '' };
  const lado = m?.lado && m.lado !== 'ambos' ? ETIQUETA_LADO[m.lado] : '';
  return (
    <button
      onClick={onAbrir}
      className="cursor-pointer bg-superficie-alta p-4 text-left transition-colors hover:bg-borde"
      aria-label="Ver la sesión completa"
    >
      <span className="block text-lg text-tenue">Sigue</span>
      <span className="lejos block text-3xl leading-tight bajo:text-2xl">
        {!paso ? 'Fin' : varios ? paso.contexto.split(' · ')[0].replace(/ de \d+$/, '') : m?.ejercicio.nombre}
      </span>
      {paso ? (
        <span className="mt-1 block text-xl leading-tight">
          {varios ? `${paso.movimientos.length} ejercicios` : [[principal, unidad].filter(Boolean).join(' '), lado].filter(Boolean).join(', ')}
        </span>
      ) : null}
    </button>
  );
});

/** Cómo se lee un paso en la lista de la sesión: qué, con qué mano y cuánto dura. */
function describirPaso(p: Paso) {
  const tiempo = p.modo === 'cronometrado' && p.duracionSeg ? mmss(p.duracionSeg) : '';
  const partes = p.contexto.split(' · ');
  if (p.tipo === 'descanso') {
    const det = partes.slice(1).join(' · ');
    return { titulo: 'Descanso', detalle: det.charAt(0).toUpperCase() + det.slice(1), tiempo };
  }
  if (p.movimientos.length > 1) {
    const lados = [...new Set(p.movimientos.map((m) => m.lado).filter((l) => l && l !== 'ambos'))];
    const lado = lados.length === 1 ? ETIQUETA_LADO[lados[0]!] : '';
    const nombres = p.movimientos.map((m) => m.ejercicio.nombre).join(', ');
    return {
      titulo: partes[0].replace(/ de \d+$/, ''),
      detalle: [lado ? lado.charAt(0).toUpperCase() + lado.slice(1) : '', nombres].filter(Boolean).join(' · '),
      tiempo,
    };
  }
  const m = p.movimientos[0];
  const lado = m?.lado && m.lado !== 'ambos' ? ETIQUETA_LADO[m.lado] : '';
  return {
    titulo:
      m && leerCantidad(m).unidad === 'por lado'
        ? `${m.ejercicio.nombre} · ${textoCantidad(m)}`
        : [textoCantidad(m), m?.ejercicio.nombre].filter(Boolean).join(' '),
    detalle: [partes[0], lado].filter(Boolean).join(' · '),
    tiempo,
  };
}

function ListaPasos({ items, actual }: { items: { p: Paso; i: number }[]; actual: number }) {
  return (
    <ol className="space-y-1.5">
      {items.map(({ p, i }) => {
        const m = p.movimientos[0];
        const esActual = i === actual;
        const hecho = i < actual;
        const d = describirPaso(p);
        return (
          <li
            key={p.id}
            data-actual={esActual || undefined}
            className={`flex items-center gap-3 border-2 p-2 pr-3 text-lg ${
              esActual ? 'border-brasa bg-brasa/10' : 'border-transparent'
            } ${hecho ? 'opacity-45' : ''}`}
          >
            {hecho ? (
              <span className="grid h-9 w-9 shrink-0 place-items-center bg-listo/15 text-listo">
                <Icono nombre="check" className="h-4 w-4" />
              </span>
            ) : p.tipo === 'trabajo' && m ? (
              <Miniatura patron={patronDe(m.ejercicio.id)} tamano="sm" />
            ) : (
              <span
                className="grid h-9 w-9 shrink-0 place-items-center"
                style={{
                  color: 'var(--color-descanso)',
                  background: 'color-mix(in srgb, var(--color-descanso) 14%, transparent)',
                }}
              >
                <Icono nombre="reloj" className="h-4 w-4" />
              </span>
            )}
            <div className="min-w-0 flex-1">
              <p className="truncate font-bold">{d.titulo}</p>
              {d.detalle ? <p className="truncate text-base text-tenue">{d.detalle}</p> : null}
            </div>
            {d.tiempo ? <span className="tabular shrink-0 text-lg text-tenue">{d.tiempo}</span> : null}
          </li>
        );
      })}
    </ol>
  );
}

function SesionCompleta({
  pasos,
  actual,
  titulo = 'Sesión completa',
}: {
  pasos: Paso[];
  actual: number;
  titulo?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    ref.current?.querySelector('[data-actual]')?.scrollIntoView({ block: 'nearest' });
  }, [actual]);
  const bloques = [...new Set(pasos.map((p) => p.bloqueIdx))];
  return (
    <div ref={ref}>
      <h2 className="lejos mb-4 text-3xl">{titulo}</h2>
      <div className="space-y-5">
        {bloques.map((b) => {
          const delBloque = pasos
            .map((p, i) => ({ p, i }))
            .filter(({ p }) => p.bloqueIdx === b && p.tipo !== 'preparacion');
          if (!delBloque.length) return null;
          return (
            <section key={b}>
              <p className="mb-2 flex items-center gap-1.5 text-lg font-bold text-tenue">
                {/hipertrofia/i.test(delBloque[0].p.etiquetaBloque) ? <Llama className="h-4 w-4" /> : null}
                {delBloque[0].p.etiquetaBloque}
              </p>
              <ListaPasos items={delBloque} actual={actual} />
            </section>
          );
        })}
      </div>
    </div>
  );
}

function BotonBorde({
  children,
  onClick,
  variante = 'contorno',
  className = '',
}: {
  children: ReactNode;
  onClick: () => void;
  variante?: 'contorno' | 'salida';
  className?: string;
}) {
  return (
    <button onClick={onClick} className={`btn btn--${variante} btn--chico whitespace-nowrap ${className}`}>
      {children}
    </button>
  );
}

/** Los tres botones de abajo: el del centro es el que se busca sin mirar. */
function BotonPaso({
  children,
  onClick,
  variante,
}: {
  children: ReactNode;
  onClick: () => void;
  variante?: 'principal' | 'seguir';
}) {
  return (
    <button
      onClick={onClick}
      className={`btn min-h-16 gap-3 px-2 bajo:min-h-14 max-sm:text-lg ${variante ? `btn--${variante} text-2xl font-extrabold` : ''}`}
    >
      {children}
    </button>
  );
}

function Tecla({ children }: { children: ReactNode }) {
  return <kbd className="border-current! text-sm! text-current! max-lg:hidden">{children}</kbd>;
}

// ---------- al terminar ----------

function Final({
  sesion,
  nivel,
  pasos,
  titulo,
  historial,
  duracionSeg,
  pideVolumen,
  onGuardar,
  onSalir,
}: {
  sesion: Sesion;
  nivel: Nivel;
  pasos: Paso[];
  titulo: string;
  historial: Registro[];
  duracionSeg: number;
  pideVolumen: boolean;
  onGuardar: (extra: { volumen?: { peso: number; reps: number }; nota?: string }) => void;
  onSalir: () => void;
}) {
  const [peso, setPeso] = useState('');
  const [reps, setReps] = useState('');
  const [nota, setNota] = useState('');
  const [ahora] = useState(() => new Date().toISOString());
  const volumen = Number(peso) > 0 && Number(reps) > 0 ? Number(peso) * Number(reps) : null;
  const { nEjercicios } = useMemo(() => analizar(pasos), [pasos]);

  const datos: [string, string][] = [
    ['Tiempo', mmss(duracionSeg)],
    ['Ejercicios', String(nEjercicios)],
    ['Bloques', String(sesion.bloques.length)],
    ['Peso', ETIQUETA_NIVEL[nivel]],
  ];
  const campo =
    'w-full border-2 border-linea bg-transparent px-3 py-3 text-xl placeholder:text-tenue focus:border-brasa';

  return (
    <main className="entrenando bg-fondo text-tinta lg:grid lg:min-h-dvh lg:grid-cols-[minmax(35rem,1fr)_1fr]">
      <div className="animate-ola pointer-events-none fixed inset-0 z-[45] bg-brasa opacity-0" aria-hidden />

      <div className="en-cascada flex min-w-0 flex-col justify-center gap-6 px-5 pt-[calc(var(--barra-titulo)+1.5rem)] pb-10 lg:px-10 xl:px-14 bajo:gap-4">
        <div className="flex items-center gap-5">
          <span className="relative grid h-28 w-28 shrink-0 place-items-center bajo:h-24 bajo:w-24">
            <AnilloElementos animado grosor={7} className="absolute inset-0 h-full w-full" />
            <span className="animate-arco grid h-16 w-16 place-items-center rounded-full bg-listo text-black [animation-delay:280ms] bajo:h-14 bajo:w-14">
              <Icono nombre="check" className="h-9 w-9" />
            </span>
          </span>
          <div className="min-w-0">
            <h1 className="lejos text-7xl leading-none bajo:text-6xl">¡Listo!</h1>
            <p className="mt-2 text-xl text-brasa">
              {titulo} · semana {sesion.semana} rutina {sesion.letra}
            </p>
          </div>
        </div>

        <dl className="grid grid-cols-2 gap-x-6 gap-y-4 border-y border-borde py-4 sm:grid-cols-4 bajo:py-3">
          {datos.map(([etiqueta, valor]) => (
            <div key={etiqueta}>
              <dt className="text-lg text-tenue">{etiqueta}</dt>
              <dd className="cifras text-4xl">{valor}</dd>
            </div>
          ))}
        </dl>

        <section aria-labelledby="esta-semana">
          <h2 id="esta-semana" className="mb-2 text-xl font-bold">Esta semana</h2>
          <TiraSemana fechas={[...historial.map((r) => r.fecha), ahora]} />
        </section>

        {pideVolumen ? (
          <div>
            <p className="mb-2 text-xl font-bold">Volumen total</p>
            <div className="flex items-center gap-3">
              <input inputMode="decimal" value={peso} onChange={(e) => setPeso(e.target.value)} placeholder="peso kg" aria-label="Peso en kilos" className={campo} />
              <span className="text-2xl text-tenue">×</span>
              <input inputMode="numeric" value={reps} onChange={(e) => setReps(e.target.value)} placeholder="reps" aria-label="Repeticiones" className={campo} />
            </div>
            {volumen ? (
              <p className="tabular mt-2 text-2xl font-bold text-brasa">= {volumen.toLocaleString('es-CL')} kg</p>
            ) : null}
          </div>
        ) : null}

        <label className="block">
          <span className="mb-2 block text-xl font-bold">¿Cómo te fue?</span>
          <textarea
            value={nota}
            onChange={(e) => setNota(e.target.value)}
            placeholder="Nota (peso usado, cómo se sintió…)"
            rows={2}
            className={`${campo} resize-none`}
          />
        </label>

        <div className="space-y-3">
          <Boton
            variante="principal"
            className="btn--grande w-full"
            onClick={() =>
              onGuardar({
                volumen:
                  Number(peso) > 0 && Number(reps) > 0 ? { peso: Number(peso), reps: Number(reps) } : undefined,
                nota: nota.trim() || undefined,
              })
            }
          >
            Guardar entrenamiento
          </Boton>
          <button onClick={onSalir} className="btn btn--salida btn--chico w-full">
            Salir sin guardar
          </button>
        </div>
      </div>

      <Escena elemento={elementoDe(sesion)} className="max-lg:aspect-square lg:sticky lg:top-0 lg:h-dvh" />
    </main>
  );
}
