interface WoodGrainPatternProps {
  className?: string;
}

export function WoodGrainPattern({ className }: WoodGrainPatternProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 600"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
      className={className}
    >
      <g stroke="currentColor" strokeWidth="1.25" strokeLinecap="round">
        {/* Veines supérieures et centrales — fil fluide et calme derrière le texte */}
        <path d="M-40 44 C 240 20, 500 68, 780 38 C 980 18, 1100 50, 1240 34" />
        <path d="M-40 94 C 230 68, 490 118, 770 86 C 975 62, 1100 98, 1240 80" />
        <path d="M-40 148 C 225 122, 485 170, 765 138 C 970 114, 1095 152, 1240 132" />
        <path d="M-40 204 C 220 180, 480 226, 760 194 C 965 170, 1095 206, 1240 188" />
        <path d="M-40 262 C 215 240, 475 284, 755 252 C 960 228, 1095 264, 1240 246" />
        <path d="M-40 322 C 210 302, 470 344, 750 314 C 960 290, 1095 324, 1240 308" />
        <path d="M-40 384 C 195 366, 445 406, 735 376 C 950 354, 1090 386, 1240 370" />

        {/* Veines qui contournent doucement le nœud en bas à gauche */}
        <path d="M-40 448 C 95 436, 165 426, 260 444 C 385 468, 520 458, 745 438 C 955 420, 1090 448, 1240 434" />
        <path d="M-40 506 C 65 496, 115 470, 220 468 C 335 466, 405 516, 610 508 C 845 498, 1045 516, 1240 498" />

        {/* Cernes concentriques du nœud — zone basse dégagée */}
        <path d="M 110 526 C 168 492, 276 494, 326 528 C 274 562, 166 560, 110 526 Z" />
        <path d="M 148 526 C 186 506, 254 508, 288 527 C 252 546, 184 544, 148 526 Z" />
        <path d="M 186 526 C 206 518, 236 519, 252 526 C 234 534, 205 533, 186 526 Z" />

        {/* Veine inférieure sous le nœud */}
        <path d="M-40 572 C 90 562, 155 586, 265 582 C 405 576, 540 560, 760 564 C 965 568, 1095 582, 1240 566" />
      </g>
    </svg>
  );
}
