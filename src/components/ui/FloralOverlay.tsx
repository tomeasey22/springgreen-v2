'use client'

// SVG canvas: 2140×1426. Floral elements start at y≈322 (22.6% from top).
// At 100vw width, SVG renders (1426/2140)×100vw ≈ 66.6vw tall.
// Top of florals: (322/1426)×66.6vw ≈ 15vw. Setting top:−15vw anchors the
// very top of the cluster flush with the section boundary.
export default function FloralOverlay() {
  return (
    <div
      className="relative w-full pointer-events-none"
      style={{ height: 0, zIndex: 10 }}
      aria-hidden="true"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/floral_corners.svg"
        alt=""
        style={{
          position: 'absolute',
          left: 0,
          width: '100%',
          top: '-15vw',
          // Fade florals out toward the bottom so they dissolve into the section
          WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 45%, transparent 80%)',
          maskImage: 'linear-gradient(to bottom, black 0%, black 45%, transparent 80%)',
        }}
      />
    </div>
  )
}
