import { notFound } from 'next/navigation';
import Runner from '@/components/Runner';
import { PROGRAMA_ACTUAL } from '@/data/programas/la-forja-iniciacion';

export function generateStaticParams() {
  return PROGRAMA_ACTUAL.sesiones.map((s) => ({ sesionId: s.id }));
}

export default async function PaginaEntrenar({
  params,
}: {
  params: Promise<{ sesionId: string }>;
}) {
  const { sesionId } = await params;
  const sesion = PROGRAMA_ACTUAL.sesiones.find((s) => s.id === sesionId);
  if (!sesion) notFound();
  return <Runner sesion={sesion} />;
}
