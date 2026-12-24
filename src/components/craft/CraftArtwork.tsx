import type { ArtworkPatternKey } from '../../types/craft';

interface CraftArtworkProps {
  patternKey: ArtworkPatternKey;
  palette?: [string, string, string];
  variant?: 1 | 2 | 3;
  className?: string;
  label?: string;
}

const defaultPalettes: Record<ArtworkPatternKey, [string, string, string]> = {
  'block-print': ['#B45339', '#FAF2E6', '#2B3E5E'],
  kintsugi: ['#2F353B', '#D4A548', '#F2E7D3'],
  weaving: ['#B45339', '#2B3E5E', '#F4EBDC'],
  zellige: ['#2F6263', '#FAF2E3', '#B68334'],
  sashiko: ['#253652', '#FAF6EE', '#788AA5'],
  raku: ['#EDE6DA', '#3A342F', '#9E9284'],
  woodcut: ['#2B241E', '#F7F0E3', '#6E6356'],
  basketry: ['#C59E56', '#7A5F30', '#F5EAD5'],
};

export function CraftArtwork({
  patternKey,
  palette,
  variant = 1,
  className = '',
  label,
}: CraftArtworkProps) {
  const [c1, c2, c3] = palette ?? defaultPalettes[patternKey];

  return (
    <svg
      viewBox="0 0 400 260"
      className={`h-full w-full ${className}`}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      preserveAspectRatio="xMidYMid slice"
    >
      {patternKey === 'block-print' && (
        <>
          <rect width="400" height="260" fill={c2} />
          <rect x="12" y="12" width="376" height="236" fill="none" stroke={c3} strokeWidth="2" strokeDasharray="6 4" opacity="0.45" />
          {[0, 1, 2, 3].map((col) =>
            [0, 1, 2].map((row) => {
              const cx = 56 + col * 96 + (row % 2 === 1 && variant !== 2 ? 20 : 0);
              const cy = 48 + row * 82;
              return (
                <g key={`${col}-${row}`} transform={`translate(${cx}, ${cy})`}>
                  <circle r="22" fill={c1} opacity="0.16" />
                  <path
                    d="M0 -24 C9 -10, 9 0, 0 6 C-9 0, -9 -10, 0 -24 Z"
                    fill={c1}
                  />
                  <path
                    d="M0 -24 C9 -10, 9 0, 0 6 C-9 0, -9 -10, 0 -24 Z"
                    fill={c3}
                    transform="rotate(90)"
                    opacity="0.88"
                  />
                  <path
                    d="M0 -24 C9 -10, 9 0, 0 6 C-9 0, -9 -10, 0 -24 Z"
                    fill={c1}
                    transform="rotate(180)"
                  />
                  <path
                    d="M0 -24 C9 -10, 9 0, 0 6 C-9 0, -9 -10, 0 -24 Z"
                    fill={c3}
                    transform="rotate(270)"
                    opacity="0.88"
                  />
                  <circle r="6" fill={c2} />
                  <circle r="3" fill={variant === 3 ? c1 : c3} />
                </g>
              );
            })
          )}
        </>
      )}

      {patternKey === 'kintsugi' && (
        <>
          <rect width="400" height="260" fill={c1} />
          <ellipse cx="200" cy="136" rx="146" ry="96" fill={c3} opacity="0.1" />
          <circle cx="200" cy="130" r="102" fill="none" stroke={c3} strokeWidth="1.5" opacity="0.28" />
          <path
            d={
              variant === 2
                ? 'M0 110 Q95 92 162 126 T305 112 T400 142'
                : variant === 3
                ? 'M200 130 L48 24 M200 130 L358 34 M200 130 L34 222 M200 130 L372 228'
                : 'M18 42 Q125 88 188 134 T384 218'
            }
            fill="none"
            stroke={c2}
            strokeWidth="7"
            strokeLinecap="round"
            opacity="0.32"
          />
          <path
            d={
              variant === 2
                ? 'M0 110 Q95 92 162 126 T305 112 T400 142'
                : variant === 3
                ? 'M200 130 L48 24 M200 130 L358 34 M200 130 L34 222 M200 130 L372 228'
                : 'M18 42 Q125 88 188 134 T384 218'
            }
            fill="none"
            stroke={c2}
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d="M188 134 Q212 88 266 56 T372 22 M188 134 Q142 178 106 248"
            fill="none"
            stroke={c2}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <circle cx="188" cy="134" r="5" fill={c2} />
        </>
      )}

      {patternKey === 'weaving' && (
        <>
          <rect width="400" height="260" fill={c3} />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <rect
              key={`band-${i}`}
              x="0"
              y={i * 34}
              width="400"
              height={i % 2 === 0 ? 12 : 4}
              fill={i % 3 === 0 ? c1 : c2}
              opacity={i % 2 === 0 ? 0.2 : 0.35}
            />
          ))}
          {[0, 1, 2].map((idx) => {
            const x = 66 + idx * 134;
            const y = 130;
            return (
              <g key={idx} transform={`translate(${x}, ${y})`}>
                <polygon points="0,-68 52,0 0,68 -52,0" fill={c2} />
                <polygon points="0,-48 36,0 0,48 -36,0" fill={c3} />
                <polygon points="0,-30 22,0 0,30 -22,0" fill={c1} />
                <polygon points="0,-12 9,0 0,12 -9,0" fill={c3} />
                {variant === 2 && <line x1="-60" y1="0" x2="60" y2="0" stroke={c1} strokeWidth="3" opacity="0.7" />}
              </g>
            );
          })}
          <rect x="0" y="18" width="400" height="10" fill={c1} />
          <rect x="0" y="232" width="400" height="10" fill={c1} />
        </>
      )}

      {patternKey === 'zellige' && (
        <>
          <rect width="400" height="260" fill={c2} />
          {[0, 1, 2, 3].map((col) =>
            [0, 1, 2].map((row) => {
              const cx = 50 + col * 100;
              const cy = 44 + row * 86;
              return (
                <g key={`${col}-${row}`} transform={`translate(${cx}, ${cy})`}>
                  <rect x="-26" y="-26" width="52" height="52" fill={c1} rx="1" />
                  <rect x="-26" y="-26" width="52" height="52" fill={c1} transform="rotate(45)" rx="1" />
                  <rect x="-15" y="-15" width="30" height="30" fill={c2} transform="rotate(22.5)" />
                  <circle r="10" fill={variant === 3 ? c1 : c3} />
                  <circle r="4" fill={c2} />
                </g>
              );
            })
          )}
        </>
      )}

      {patternKey === 'sashiko' && (
        <>
          <rect width="400" height="260" fill={c1} />
          {variant === 2
            ? [0, 1, 2, 3].map((row) =>
                [0, 1, 2, 3, 4].map((col) => {
                  const cx = col * 92 + (row % 2 === 1 ? 46 : 0);
                  const cy = 44 + row * 64;
                  return (
                    <g key={`${row}-${col}`} fill="none" stroke={c2} strokeWidth="2.2" strokeDasharray="6 5">
                      <circle cx={cx} cy={cy} r="44" opacity="0.9" />
                      <circle cx={cx} cy={cy} r="28" opacity="0.7" />
                      <circle cx={cx} cy={cy} r="13" opacity="0.55" />
                    </g>
                  );
                })
              )
            : [0, 1, 2, 3].map((col) =>
                [0, 1, 2].map((row) => {
                  const cx = 56 + col * 96;
                  const cy = 46 + row * 84;
                  return (
                    <g key={`${col}-${row}`} transform={`translate(${cx}, ${cy})`} stroke={c2} strokeWidth="2.1" strokeDasharray="5 4" fill="none">
                      <circle r="32" opacity="0.88" />
                      <line x1="-32" y1="0" x2="32" y2="0" />
                      <line x1="0" y1="-32" x2="0" y2="32" />
                      <line x1="-22" y1="-22" x2="22" y2="22" opacity="0.75" />
                      <line x1="22" y1="-22" x2="-22" y2="22" opacity="0.75" />
                    </g>
                  );
                })
              )}
        </>
      )}

      {patternKey === 'raku' && (
        <>
          <rect width="400" height="260" fill={c1} />
          <path d="M0 190 Q110 155 210 185 T400 165 L400 260 L0 260 Z" fill={c2} opacity="0.88" />
          <path d="M90 138 Q115 62 200 62 Q285 62 310 138 Q295 210 200 212 Q105 210 90 138 Z" fill={c1} stroke={c2} strokeWidth="3.5" />
          <ellipse cx="200" cy="116" rx="92" ry="26" fill={c3} opacity="0.32" />
          <path d="M132 132 Q168 158 198 148 T268 164" fill="none" stroke={c2} strokeWidth="1.6" opacity="0.7" />
          <path d="M168 158 Q160 184 176 206 M228 148 Q242 174 232 202" fill="none" stroke={c2} strokeWidth="1.4" opacity="0.6" />
          <path d="M114 96 Q178 112 246 86 T304 128" fill="none" stroke={c3} strokeWidth="1.5" opacity="0.6" />
        </>
      )}

      {patternKey === 'woodcut' && (
        <>
          <rect width="400" height="260" fill={c2} />
          <rect x="18" y="18" width="364" height="224" fill="none" stroke={c1} strokeWidth="4" />
          <rect x="26" y="26" width="348" height="208" fill="none" stroke={c1} strokeWidth="1.2" />
          <circle cx="200" cy="112" r="46" fill={variant === 2 ? c3 : c1} opacity="0.92" />
          {[...Array(14)].map((_, i) => {
            const angle = (i * 360) / 14;
            return (
              <line
                key={i}
                x1="200"
                y1="112"
                x2="200"
                y2="24"
                stroke={c1}
                strokeWidth="2.4"
                strokeDasharray="10 6"
                transform={`rotate(${angle}, 200, 112)`}
                opacity="0.32"
              />
            );
          })}
          <path d="M26 196 Q104 134 198 176 T374 150 L374 234 L26 234 Z" fill={c1} />
          <path d="M26 210 Q120 170 218 202 T374 188" fill="none" stroke={c2} strokeWidth="2.5" opacity="0.7" />
        </>
      )}

      {patternKey === 'basketry' && (
        <>
          <rect width="400" height="260" fill={c3} />
          <g transform="translate(200, 130)">
            {[118, 98, 78, 58, 38, 20].map((r, idx) => (
              <g key={r}>
                <circle
                  r={r}
                  fill="none"
                  stroke={idx % 2 === 0 ? c1 : c2}
                  strokeWidth="12"
                  opacity={0.85 - idx * 0.04}
                />
                <circle
                  r={r}
                  fill="none"
                  stroke={c2}
                  strokeWidth="2"
                  strokeDasharray="4 10"
                  opacity="0.55"
                />
              </g>
            ))}
            <circle r="10" fill={c2} />
          </g>
        </>
      )}
    </svg>
  );
}
