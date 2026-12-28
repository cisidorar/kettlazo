import { ELEMENTOS } from '@/lib/elementos';

const R = 44;
const ARCO = (2 * Math.PI * R) / 4;

/** Los cuatro elementos (agua, tierra, fuego, aire) como arcos de un mismo anillo.
 *  Geometría propia; es el guiño a Korra sin usar material de la serie. */
export default function AnilloElementos({
  className = '',
  grosor = 8,
  animado = false,
}: {
  className?: string;
  grosor?: number;
  animado?: boolean;
}) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      {Object.values(ELEMENTOS).map(({ nombre, color }, i) => (
        <g key={nombre} className={animado ? 'animate-arco' : undefined} style={animado ? { animationDelay: `${i * 70}ms` } : undefined}>
          <circle
            cx="50"
            cy="50"
            r={R}
            fill="none"
            stroke={color}
            strokeWidth={grosor}
            strokeLinecap="round"
            strokeDasharray={`${ARCO - grosor * 1.8} ${2 * Math.PI * R}`}
            transform={`rotate(${i * 90 - 90 + 10} 50 50)`}
          />
        </g>
      ))}
    </svg>
  );
}
