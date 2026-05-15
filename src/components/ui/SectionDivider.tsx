'use client'

interface SectionDividerProps {
  flip?: boolean
}

export default function SectionDivider({ flip = false }: SectionDividerProps) {
  return (
    <div
      className="relative w-full overflow-hidden"
      style={{ height: 'clamp(140px, 18vw, 260px)' }}
      aria-hidden="true"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/floral_banner.svg"
        alt=""
        style={{
          position: 'absolute',
          left: 0,
          width: '100%',
          height: 'auto',
          // The SVG is 2140×1426. The white-to-black border with corner florals
          // sits in roughly the top 28% (y≈0–400). We show that strip by
          // anchoring the top of the image to the top of the container.
          top: flip ? 'auto' : 0,
          bottom: flip ? 0 : 'auto',
          transform: flip ? 'scaleY(-1)' : 'none',
        }}
      />
    </div>
  )
}
