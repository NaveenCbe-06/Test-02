import { Link } from 'react-router-dom';

interface BrandLogoProps {
  size?: 'sm' | 'md';
  showTagline?: boolean;
  onClick?: () => void;
}

export function BrandLogo({ size = 'md', showTagline = false, onClick }: BrandLogoProps) {
  const iconBox = size === 'sm' ? 'h-8 w-8 rounded-[10px]' : 'h-10 w-10 rounded-xl';
  const wordSize = size === 'sm' ? 'text-lg' : 'text-[22px]';

  return (
    <Link
      to="/"
      onClick={onClick}
      className="group inline-flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-terracotta rounded-xl"
      aria-label="Craftora home"
    >
      <span
        className={`flex shrink-0 items-center justify-center bg-terracotta text-cream shadow-xs transition-transform duration-200 group-hover:-rotate-3 group-hover:scale-[1.03] ${iconBox}`}
        aria-hidden="true"
      >
        {/* Woven diamond & kiln-arch heritage emblem */}
        <svg viewBox="0 0 28 28" className="h-[68%] w-[68%]" fill="none">
          <path
            d="M14 3.5L24.5 14L14 24.5L3.5 14L14 3.5Z"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <path
            d="M14 8.2L19.8 14L14 19.8L8.2 14L14 8.2Z"
            fill="currentColor"
            fillOpacity="0.26"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <circle cx="14" cy="14" r="2.2" fill="currentColor" />
        </svg>
      </span>

      <span className="flex flex-col leading-none">
        <span className={`font-serif font-semibold tracking-[-0.025em] text-ink ${wordSize}`}>
          Craftora
        </span>
        {showTagline && (
          <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-taupe">
            Living Heritage
          </span>
        )}
      </span>
    </Link>
  );
}
