'use client';

import Link from 'next/link';
import { useCallback, useEffect, useRef } from 'react';
import { leerCantidad } from '@/lib/cantidad';
import { ETIQUETA_LADO, TEXTO_IMPLEMENTO, type MovimientoResuelto } from '@/lib/tipos';
import type { Elemento } from '@/lib/elementos';
import { PATRONES, patronDe, type Patron } from '@/lib/patrones';

export function Implemento({ simbolo }: { simbolo: string }) {
  if (!simbolo) return null;
  return (
    <span className="rounded border border-borde px-1.5 py-0.5 text-xs leading-none text-tenue">
      {simbolo}
    </span>
  );
}

export function Boton({
  children,
  onClick,
  variante = 'secundario',
  href,
  className = '',
  type = 'button',
  foco = false,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  variante?: 'principal' | 'seguir' | 'secundario' | 'contorno' | 'salida' | 'fantasma';
  href?: string;
  className?: string;
  type?: 'button' | 'submit';
  /** Recibe el foco al abrirse su pop up: la opción segura. */
  foco?: boolean;
}) {
  const clases = `btn ${variante === 'secundario' ? '' : `btn--${variante}`} ${className}`;

  if (href) {
    return (
      <Link href={href} className={clases}>
        {children}
      </Link>
    );
  }
  return (
    <button type={type} onClick={onClick} className={clases} data-foco={foco || undefined}>
      {children}
    </button>
  );
}

export function Etiqueta({
  children,
  tono = 'tenue',
}: {
  children: React.ReactNode;
  tono?: 'tenue' | 'brasa' | 'descanso' | 'listo';
}) {
  const color = {
    tenue: 'text-tenue border-borde',
    brasa: 'text-brasa border-brasa/40',
    descanso: 'text-descanso border-descanso/40',
    listo: 'text-listo border-listo/40',
  }[tono];
  return (
    <span
      className={`border px-3 py-1 text-base font-bold whitespace-nowrap ${color}`}
    >
      {children}
    </span>
  );
}

/** Pastilla de dato: ícono opcional + texto. */
export function Pastilla({
  children,
  icono,
  className = '',
}: {
  children: React.ReactNode;
  icono?: NombreIcono;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full bg-fondo/60 px-3 py-1.5 text-sm text-tinta ${className}`}
    >
      {icono ? <Icono nombre={icono} className="h-4 w-4 text-brasa" /> : null}
      {children}
    </span>
  );
}

// ---------- iconos ----------

export type NombreIcono =
  | 'hoy'
  | 'programa'
  | 'historial'
  | 'sonido'
  | 'silencio'
  | 'play'
  | 'pausa'
  | 'atras'
  | 'adelante'
  | 'cerrar'
  | 'reloj'
  | 'check'
  | 'kb'
  | 'lista'
  | 'capas'
  | 'agua'
  | 'tierra'
  | 'fuego'
  | 'aire'
  | 'trofeo'
  | 'potencia'
  | 'piernas'
  | 'hombros'
  | 'espalda'
  | 'core'
  | 'brazos';

const RUTAS: Record<NombreIcono, React.ReactNode> = {
  hoy: (
    <>
      <path d="M3 11 12 3l9 8" />
      <path d="M5 10v10h5v-6h4v6h5V10" />
    </>
  ),
  programa: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="3" />
      <path d="M8 3v4M16 3v4M3 10h18" />
    </>
  ),
  historial: <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />,
  sonido: (
    <>
      <path d="M4 9v6h4l5 4V5L8 9H4Z" />
      <path d="M16.5 8.5a5 5 0 0 1 0 7" />
    </>
  ),
  silencio: (
    <>
      <path d="M4 9v6h4l5 4V5L8 9H4Z" />
      <path d="m17 9 5 6M22 9l-5 6" />
    </>
  ),
  play: <path fill="currentColor" stroke="none" d="M7 4.5v15l13-7.5Z" />,
  pausa: (
    <>
      <rect x="6" y="4" width="4.5" height="16" rx="1.2" fill="currentColor" stroke="none" />
      <rect x="13.5" y="4" width="4.5" height="16" rx="1.2" fill="currentColor" stroke="none" />
    </>
  ),
  atras: <path d="M15 5l-7 7 7 7" />,
  adelante: <path d="M9 5l7 7-7 7" />,
  cerrar: <path d="M6 6l12 12M18 6 6 18" />,
  reloj: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  kb: (
    <>
      <circle cx="12" cy="8.6" r="3.9" strokeWidth="2.6" />
      <circle cx="12" cy="15.4" r="5.6" fill="currentColor" stroke="none" />
    </>
  ),
  lista: <path d="M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01" />,
  capas: (
    <>
      <path d="m12 3 9 5-9 5-9-5 9-5Z" />
      <path d="m3 13 9 5 9-5" />
    </>
  ),
  agua: <path d="M12 3c3.5 4.2 6 7.2 6 10.8a6 6 0 0 1-12 0C6 10.2 8.5 7.2 12 3ZM9.5 14.5a2.6 2.6 0 0 0 2.5 2.3" />,
  tierra: <path d="M2.5 19.5 9 6.5l4 7.5 2.5-4 6 9.5ZM6.8 11l2.2 1.8 1.8-1.7" />,
  aire: <path d="M3 9h10.5a2.8 2.8 0 1 0-2.7-3.6M3 13h15a2.9 2.9 0 1 1-2.8 3.7M3 17h7" />,
  fuego: <path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-6 1-9Z" />,
  trofeo: (
    <>
      <path d="M8 4h8v5a4 4 0 0 1-8 0V4Z" />
      <path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 21h8M9 17h6" />
    </>
  ),
  // patrones de movimiento
  potencia: <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" />,
  piernas: (
    <>
      <path d="M12 3v7" />
      <path d="M6 10h12" />
      <path d="M8 21l2-6-2-5M16 21l-2-6 2-5" />
    </>
  ),
  hombros: (
    <>
      <path d="M12 20V5" />
      <path d="m6 11 6-6 6 6" />
      <path d="M5 20h14" />
    </>
  ),
  espalda: (
    <>
      <path d="M20 12H6" />
      <path d="m11 6-6 6 6 6" />
      <path d="M20 5v14" />
    </>
  ),
  core: (
    <>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="3.5" />
    </>
  ),
  brazos: (
    <>
      <path d="M5 19c0-6 3-10 8-11" />
      <path d="M13 8a3 3 0 1 1 5 2l-3 2" />
    </>
  ),
};

export function Icono({ nombre, className = 'h-5 w-5' }: { nombre: NombreIcono; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {RUTAS[nombre]}
    </svg>
  );
}

// ---------- miniatura de ejercicio ----------

/** Cuadro de color con el ícono del patrón de movimiento (la "foto" del ejercicio). */
export function Miniatura({
  patron,
  tamano = 'md',
}: {
  patron: Patron;
  tamano?: 'sm' | 'md' | 'lg';
}) {
  const { color } = PATRONES[patron];
  const caja = { sm: 'h-9 w-9 rounded-lg', md: 'h-14 w-14 rounded-2xl', lg: 'h-20 w-20 rounded-3xl' }[tamano];
  const ico = { sm: 'h-4 w-4', md: 'h-6 w-6', lg: 'h-9 w-9' }[tamano];
  return (
    <span
      className={`grid shrink-0 place-items-center ${caja}`}
      style={{
        color,
        background: `color-mix(in srgb, ${color} 16%, transparent)`,
        boxShadow: `inset 0 0 0 1px color-mix(in srgb, ${color} 22%, transparent)`,
      }}
    >
      <Icono nombre={patron} className={ico} />
    </span>
  );
}

/** Zonas que trabaja una rutina, en palabras: el color queda reservado para el elemento. */
export function Zonas({ patrones }: { patrones: Patron[] }) {
  const texto = new Intl.ListFormat('es', { type: 'conjunction' }).format(
    patrones.map((p) => PATRONES[p].etiqueta.toLowerCase()),
  );
  return <span className="inline-block first-letter:uppercase">{texto}</span>;
}

// ---------- fila de ejercicio ----------

/** Miniatura · nombre y detalles · cantidad grande a la derecha. Si recibe onClick, abre la ficha. */
export function FilaEjercicio({
  m,
  etiqueta,
  onClick,
  compacta = false,
}: {
  m: MovimientoResuelto;
  etiqueta?: string;
  onClick?: () => void;
  compacta?: boolean;
}) {
  const { principal, unidad, detalle, esNumero } = leerCantidad(m);
  const patron = patronDe(m.ejercicio.id);
  const contenido = (
    <>
      <Miniatura patron={patron} tamano={compacta ? 'sm' : 'md'} />
      <div className="min-w-0 flex-1 text-left">
        {etiqueta ? (
          <p className="text-xs font-semibold tracking-wide text-tenue uppercase">{etiqueta}</p>
        ) : null}
        <p className="leading-tight font-semibold">{m.ejercicio.nombre}</p>
        <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-tenue">
          <span>{PATRONES[patron].etiqueta}</span>
          {detalle ? <span className="tabular">{detalle}</span> : null}
          {m.lado && m.lado !== 'ambos' ? <span>· {ETIQUETA_LADO[m.lado]}</span> : null}
          <Implemento simbolo={TEXTO_IMPLEMENTO[m.ejercicio.implemento]} />
        </p>
      </div>
      {principal ? (
        <div className="shrink-0 text-right">
          <p
            className={`tabular leading-none font-bold ${
              esNumero ? 'text-2xl text-tinta' : 'max-w-24 text-sm text-brasa-suave'
            }`}
          >
            {principal}
          </p>
          {esNumero ? (
            <p className="mt-1 text-xs font-semibold tracking-wide text-tenue uppercase">
              {unidad}
            </p>
          ) : null}
        </div>
      ) : null}
    </>
  );
  const clases = `flex w-full items-center gap-3 rounded-2xl bg-superficie-alta/60 ${
    compacta ? 'p-2 pr-3' : 'p-2.5 pr-4'
  }`;
  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className={`${clases} transition hover:bg-superficie-alta active:scale-[0.99]`}
      >
        {contenido}
      </button>
    );
  }
  return <div className={clases}>{contenido}</div>;
}

// ---------- hoja inferior ----------

/** Hoja que sube desde abajo en el celular y aparece centrada en escritorio. */
export function Hoja({
  abierta,
  onCerrar,
  titulo,
  children,
  ancho = 'max-w-lg',
  elemento,
}: {
  abierta: boolean;
  onCerrar: () => void;
  titulo: string;
  children: React.ReactNode;
  ancho?: string;
  /** Viste la hoja con el elemento de otra rutina. */
  elemento?: Elemento;
}) {
  const dialogo = useRef<HTMLDivElement>(null);

  // Salida: React quita el pop up al instante, así que se deja una copia inerte desvaneciéndose.
  // Sirve igual si quien lo abrió ya borró su contenido.
  const velo = useCallback((nodo: HTMLDivElement | null) => {
    if (!nodo) return;
    return () => {
      const copia = nodo.cloneNode(true) as HTMLDivElement;
      const desplazado = nodo.firstElementChild?.scrollTop ?? 0;
      queueMicrotask(() => {
        if (nodo.isConnected) return; // montaje doble de React en desarrollo
        copia.inert = true;
        copia.setAttribute('aria-hidden', 'true');
        copia.classList.remove('animate-aparecer');
        copia.classList.add('velo--saliendo');
        const hoja = copia.firstElementChild;
        hoja?.removeAttribute('role'); // el temporizador ignora teclas si ve un diálogo
        hoja?.classList.remove('animate-subir');
        document.body.appendChild(copia);
        if (hoja) hoja.scrollTop = desplazado;
        window.setTimeout(() => copia.remove(), 160);
      });
    };
  }, []);

  useEffect(() => {
    if (!abierta) return;
    // Foco: entra al diálogo, queda atrapado mientras está abierto y vuelve a donde estaba.
    const origen = document.activeElement as HTMLElement | null;
    (dialogo.current?.querySelector<HTMLElement>('[data-foco]') ?? dialogo.current)?.focus();
    const alTeclear = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCerrar();
        return;
      }
      if (e.key !== 'Tab' || !dialogo.current) return;
      const focales = dialogo.current.querySelectorAll<HTMLElement>(
        'a[href],button:not([disabled]),input,select,textarea,[tabindex]:not([tabindex="-1"])',
      );
      if (focales.length === 0) {
        e.preventDefault();
        return;
      }
      const primero = focales[0];
      const ultimo = focales[focales.length - 1];
      const activo = document.activeElement;
      if (e.shiftKey && (activo === primero || activo === dialogo.current)) {
        e.preventDefault();
        ultimo.focus();
      } else if (!e.shiftKey && activo === ultimo) {
        e.preventDefault();
        primero.focus();
      }
    };
    window.addEventListener('keydown', alTeclear);
    const previo = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', alTeclear);
      document.body.style.overflow = previo;
      origen?.focus?.();
    };
  }, [abierta, onCerrar]);

  if (!abierta) return null;
  return (
    <div
      ref={velo}
      className="animate-aparecer fixed inset-0 z-50 flex items-end justify-center bg-velo sm:items-center sm:p-6"
      onClick={onCerrar}
    >
      <div
        ref={dialogo}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        data-elemento={elemento}
        aria-label={titulo}
        onClick={(e) => e.stopPropagation()}
        className={`popup animate-subir outline-none max-h-[88dvh] w-full ${ancho} overflow-y-auto p-5 pt-10 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:max-h-[92dvh] lg:p-8 lg:pt-12`}
      >
        <div className="mx-auto mb-4 h-1.5 w-11 rounded-full bg-borde sm:hidden" />
        {children}
      </div>
    </div>
  );
}

// ---------- semana ----------

const INICIALES = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];

/** Tira de la semana actual (lunes a domingo) marcando los días entrenados. */
export function TiraSemana({ fechas }: { fechas: string[] }) {
  const hoy = new Date();
  const lunes = new Date(hoy);
  lunes.setDate(hoy.getDate() - ((hoy.getDay() + 6) % 7));
  const clave = (d: Date) =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const hechos = new Set(fechas.map((f) => clave(new Date(f))));

  return (
    <ol className="grid grid-cols-7 gap-1.5">
      {INICIALES.map((l, i) => {
        const d = new Date(lunes);
        d.setDate(lunes.getDate() + i);
        const hecho = hechos.has(clave(d));
        const esHoy = clave(d) === clave(hoy);
        return (
          <li
            key={l}
            className={`flex flex-col items-center gap-1.5 py-2 text-lg font-bold ${
              esHoy ? 'bg-seleccion text-tinta' : 'bg-superficie text-tenue'
            }`}
          >
            <span>{l}</span>
            <span
              className={`tabular grid h-9 w-9 place-items-center rounded-full text-lg ${
                hecho ? 'bg-listo text-black' : 'bg-superficie-alta'
              }`}
            >
              {hecho ? <Icono nombre="check" className="h-3.5 w-3.5" /> : d.getDate()}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

/** Anillo de progreso pequeño (0..1). */
export function Anillo({
  valor,
  tamano = 44,
  grosor = 5,
  color = 'var(--color-brasa)',
  children,
}: {
  valor: number;
  tamano?: number;
  grosor?: number;
  color?: string;
  children?: React.ReactNode;
}) {
  const r = (tamano - grosor) / 2;
  const c = 2 * Math.PI * r;
  return (
    <span className="relative inline-grid shrink-0 place-items-center" style={{ width: tamano, height: tamano }}>
      <svg width={tamano} height={tamano} className="-rotate-90" aria-hidden>
        <circle cx={tamano / 2} cy={tamano / 2} r={r} fill="none" strokeWidth={grosor} className="stroke-superficie-alta" />
        <circle
          cx={tamano / 2}
          cy={tamano / 2}
          r={r}
          fill="none"
          strokeWidth={grosor}
          strokeLinecap="round"
          stroke={color}
          strokeDasharray={c}
          strokeDashoffset={c * (1 - Math.max(0, Math.min(1, valor)))}
        />
      </svg>
      <span className="absolute inset-0 grid place-items-center text-xs font-bold">{children}</span>
    </span>
  );
}

/** Llama animada de dos capas (naranja y amarilla), para marcar la hipertrofia. */
export function Llama({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`llama shrink-0 ${className}`} aria-hidden>
      <path
        d="M12 2c.8 3.2 5.5 5.6 5.5 11a5.5 5.5 0 0 1-11 0c0-2.2 1-3.6 2.2-4.8.1 1.8 1 2.9 2 3.2C10.1 8.3 10.6 4.6 12 2Z"
        fill="var(--color-fuego)"
      />
      <path
        className="llama-nucleo"
        d="M12 12.2c.4 1.4 2.3 2.2 2.3 4.1a2.3 2.3 0 0 1-4.6 0c0-1.2.6-1.9 1.3-2.5.2.7.5 1 .9 1.2-.2-1 0-2 .1-2.8Z"
        fill="var(--color-alerta)"
      />
    </svg>
  );
}
