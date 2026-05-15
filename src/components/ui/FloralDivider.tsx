'use client'

export default function FloralDivider() {
  const G  = '#6ea570'  // green
  const T  = '#ee7c55'  // terracotta
  const C  = '#f6f8e9'  // cream
  const DG = '#3a6e3c'  // dark green for depth

  // Bold oval leaf — pointed both ends, horizontal, ~50x22px, centred at origin
  const LEAF    = 'M -25 0 C -18 -11, 2 -14, 25 0 C 2 14, -18 11, -25 0 Z'
  const LEAF_MD = 'M -17 0 C -12 -8, 2 -10, 17 0 C 2 10, -12 8, -17 0 Z'
  const LEAF_SM = 'M -10 0 C -7 -5, 1 -6, 10 0 C 1 6, -7 5, -10 0 Z'

  // Crescent / swoop shape — the cream curved forms in the bandana
  const SWOOP = 'M 0 0 C 6 -10, 28 -18, 48 -10 C 44 0, 22 4, 4 2 C 8 -2, 2 -1, 0 0 Z'

  // Berry dot cluster — 5 dots, rendered inline as circles relative to a group origin

  // A single repeating "module" — matches the bandana's core motif:
  //   pair of large leaves opening outward + swoop shapes above/below + berry cluster
  //   Centred at (0, 0), spans ~110px wide, ~110px tall
  const module = (op = 1) => (
    <g opacity={op}>
      {/* Upper swoop pair */}
      <path d={SWOOP} fill={C}  transform="translate(-30, -38) rotate(-20)" />
      <path d={SWOOP} fill={C}  transform="translate(8,  -42) rotate(15) scale(-1,1)" />

      {/* Left large leaf — terracotta, opens upper-left */}
      <path d={LEAF}  fill={T}  transform="translate(-22, -10) rotate(-55)" />
      {/* Right large leaf — green, opens upper-right */}
      <path d={LEAF}  fill={G}  transform="translate(22,  -10) rotate(55) scale(-1,1)" />

      {/* Centre upright green leaf */}
      <path d={LEAF}  fill={G}  transform="translate(0, -20) rotate(90)" />

      {/* Medium fill leaves */}
      <path d={LEAF_MD} fill={G}  transform="translate(-40, 4) rotate(-30)" />
      <path d={LEAF_MD} fill={G}  transform="translate(40,  4) rotate(30) scale(-1,1)" />
      <path d={LEAF_MD} fill={DG} transform="translate(-12, 10) rotate(-15)" />
      <path d={LEAF_MD} fill={DG} transform="translate(12,  10) rotate(15) scale(-1,1)" />

      {/* Lower swoop pair */}
      <path d={SWOOP} fill={C}  transform="translate(-30, 36) rotate(20) scale(1,-1)" />
      <path d={SWOOP} fill={C}  transform="translate(8,  40) rotate(-15) scale(-1,-1)" />

      {/* Berry cluster — centre */}
      <circle cx="-6"  cy="-42" r="4"   fill={T} />
      <circle cx="2"   cy="-48" r="4"   fill={T} />
      <circle cx="10"  cy="-42" r="4"   fill={T} />
      <circle cx="-2"  cy="-54" r="3.5" fill={T} />
      <circle cx="6"   cy="-54" r="3"   fill={G} />

      {/* Small accent leaves */}
      <path d={LEAF_SM} fill={C}  transform="translate(-48, -8) rotate(-50)" />
      <path d={LEAF_SM} fill={C}  transform="translate(48,  -8) rotate(50) scale(-1,1)" />
      <path d={LEAF_SM} fill={G}  transform="translate(0,  30) rotate(85)" />
    </g>
  )

  // Sparse trail — smaller elements fading toward centre
  const trail = (x: number, op: number) => (
    <g opacity={op} transform={`translate(${x}, 0)`}>
      <path d={LEAF_MD} fill={G} transform="translate(0, -18) rotate(80)" />
      <path d={LEAF_MD} fill={G} transform="translate(0,  18) rotate(-80)" />
      <path d={LEAF_SM} fill={T} transform="translate(18, -8) rotate(30)" />
      <path d={LEAF_SM} fill={C} transform="translate(-18, 8) rotate(-40)" />
      <circle cx="0" cy="-30" r="3.5" fill={T} />
      <circle cx="8" cy="-25" r="3"   fill={G} />
      <circle cx="-8" cy="-25" r="3"  fill={G} />
    </g>
  )

  return (
    <div className="relative w-full pointer-events-none" style={{ height: 0, zIndex: 20 }}>
      <svg
        viewBox="0 0 1400 140"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-x-0 w-full"
        style={{ top: '-70px', height: '140px', overflow: 'visible' }}
        aria-hidden="true"
        preserveAspectRatio="xMidYMid meet"
      >
        {/* ── LEFT SIDE ── */}
        <g transform="translate(60, 70)">
          {module(1)}
        </g>
        <g transform="translate(160, 70)">
          {module(0.75)}
        </g>
        {trail(250, 0.45)}
        {trail(310, 0.22)}

        {/* ── RIGHT SIDE — mirror ── */}
        <g transform="translate(1340, 70) scale(-1, 1)">
          {module(1)}
        </g>
        <g transform="translate(1240, 70) scale(-1, 1)">
          {module(0.75)}
        </g>
        <g transform="translate(1150, 70) scale(-1, 1)">
          {trail(250, 0.45)}
        </g>
        <g transform="translate(1090, 70) scale(-1, 1)">
          {trail(310, 0.22)}
        </g>
      </svg>
    </div>
  )
}
