// Full-width bandana strip used as a section divider
export default function BandanaDivider({ height = 'h-[135px]' }: { height?: string }) {
  return (
    <div
      className={`w-full ${height}`}
      style={{
        backgroundImage: `url('/images/bandana_divider.png')`,
        backgroundRepeat: 'repeat-x',
        backgroundSize: 'auto 100%',
        backgroundPosition: 'center',
      }}
    />
  )
}
