import type { Metadata, Viewport } from 'next';
import './globals.css';
import Escritorio from '@/components/Escritorio';

export const metadata: Metadata = {
  title: 'Kettlazo',
  description: 'Rutinas de kettlebell con temporizador, una distinta cada día.',
  manifest: '/manifest.webmanifest',
  appleWebApp: { capable: true, statusBarStyle: 'black-translucent', title: 'Kettlazo' },
};

export const viewport: Viewport = {
  themeColor: '#0a0e13',
  viewportFit: 'cover',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      {/* suppressHydrationWarning: algunas extensiones del navegador (p.ej. ColorZilla)
          inyectan atributos en <body> (cz-shortcut-listen) antes de que React hidrate,
          lo que dispara una advertencia de mismatch que no tiene relación con la app. */}
      <body className="min-h-dvh antialiased" suppressHydrationWarning>
        <Escritorio />
        {children}
      </body>
    </html>
  );
}
