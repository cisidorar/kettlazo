'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Icono, type NombreIcono } from './Piezas';
import { useElementoDeHoy, useTema } from '@/lib/useTema';

const ITEMS: { href: string; etiqueta: string; icono: NombreIcono }[] = [
  { href: '/', etiqueta: 'Hoy', icono: 'hoy' },
  { href: '/programa', etiqueta: 'Programa', icono: 'programa' },
  { href: '/historial', etiqueta: 'Historial', icono: 'historial' },
];

function activo(pathname: string, href: string) {
  return href === '/' ? pathname === '/' : pathname.startsWith(href);
}

/** Barra superior: en el celular lleva la marca; en escritorio solo la ranura de la derecha. */
export function Cabecera({
  derecha,
  subtitulo,
}: {
  derecha?: React.ReactNode;
  subtitulo?: string;
}) {
  return (
    <header className="safe-t flex items-center justify-between gap-4 py-4 lg:justify-end lg:py-6">
      <Link href="/" className="flex items-center gap-3 lg:hidden">
        <Marca />
        <span className="logotipo text-2xl">Kettlazo</span>
        {subtitulo ? <span className="hidden text-sm text-tenue md:inline">{subtitulo}</span> : null}
      </Link>
      <div className="flex items-center gap-2">{derecha}</div>
    </header>
  );
}

function Marca() {
  return (
    <span className="grid h-10 w-10 place-items-center rounded-full bg-tinta text-fondo">
      <Icono nombre="kb" className="h-6 w-6" />
    </span>
  );
}

/** Navegación de escritorio: marca a la izquierda, secciones a la derecha. */
export function NavSuperior({ derecha }: { derecha?: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <header className="hidden items-center justify-between gap-6 pt-[calc(var(--barra-titulo)+1.5rem)] lg:flex">
      <Link href="/" className="flex items-center gap-3">
        <Marca />
        <span className="logotipo text-3xl">Kettlazo</span>
      </Link>
      <div className="flex items-center gap-6">
        <nav aria-label="Principal" className="flex gap-6">
          {ITEMS.map((it) => {
            const on = activo(pathname, it.href);
            return (
              <Link
                key={it.href}
                href={it.href}
                aria-current={on ? 'page' : undefined}
                className={`grid min-h-11 content-center border-b-[3px] text-lg transition-colors ${
                  on ? 'border-brasa font-bold text-tinta' : 'border-transparent text-tenue hover:text-tinta'
                }`}
              >
                {it.etiqueta}
              </Link>
            );
          })}
        </nav>
        {derecha}
      </div>
    </header>
  );
}

/** Marco de las pantallas con navegación, vestido con el elemento de hoy: arriba en escritorio, pestañas abajo en celular. */
export function Marco({
  children,
  ancho = 'max-w-6xl',
  abajo = 'pb-28',
  aSangre = false,
}: {
  children: React.ReactNode;
  ancho?: string;
  abajo?: string;
  /** En escritorio el contenido llega a los bordes (la portada). */
  aSangre?: boolean;
}) {
  useTema(useElementoDeHoy());
  return (
    <div>
      <div className={`mx-auto w-full ${ancho} px-5 ${abajo} ${aSangre ? 'lg:px-0 lg:pb-0' : 'lg:px-10 lg:pb-16'}`}>
        {aSangre ? null : <NavSuperior />}
        {children}
      </div>
      <BarraInferior />
    </div>
  );
}

/** Barra de pestañas fija abajo en el celular y la tablet. */
export function BarraInferior() {
  const pathname = usePathname();
  return (
    <nav
      aria-label="Secciones"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-borde bg-fondo lg:hidden"
    >
      <ul className="mx-auto grid max-w-md grid-cols-3 px-2 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
        {ITEMS.map((it) => {
          const on = activo(pathname, it.href);
          return (
            <li key={it.href}>
              <Link
                href={it.href}
                aria-current={on ? 'page' : undefined}
                className={`flex flex-col items-center gap-0.5 rounded-xl py-1 text-xs font-semibold transition ${
                  on ? 'text-brasa' : 'text-tenue'
                }`}
              >
                <span
                  className={`grid h-8 w-14 place-items-center rounded-full transition ${
                    on ? 'bg-brasa/15' : ''
                  }`}
                >
                  <Icono nombre={it.icono} className="h-[1.35rem] w-[1.35rem]" />
                </span>
                {it.etiqueta}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
