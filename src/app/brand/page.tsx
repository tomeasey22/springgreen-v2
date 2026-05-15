export default function BrandPage() {
  const colours = [
    // Primary palette
    { token: 'green',       hex: '#6ea570', label: 'Brand Green',    pantone: 'Pantone 7730c', text: 'white' },
    { token: 'green-dark',  hex: '#4a7a4c', label: 'Green Dark',     pantone: 'Hover / active', text: 'white' },
    { token: 'green-deep',  hex: '#1E3A1E', label: 'Green Deep',     pantone: 'Dark sections',  text: 'white' },
    { token: 'cream',       hex: '#f6f8e9', label: 'Cream',          pantone: 'Pantone 621c',   text: 'black' },
    { token: 'cream-dark',  hex: '#e8ead8', label: 'Cream Dark',     pantone: 'Subtle cream',   text: 'black' },
    { token: 'terracotta',  hex: '#ee7c55', label: 'Terracotta',     pantone: 'Pantone 1635c',  text: 'white' },
    // Extended palette
    { token: 'rust',        hex: '#c4603a', label: 'Rust',           pantone: 'Deep accent',    text: 'white' },
    { token: 'sage',        hex: '#b8d4ba', label: 'Sage',           pantone: 'Light sections', text: 'black' },
    { token: 'stone',       hex: '#e8ddd0', label: 'Stone',          pantone: 'Warm neutral',   text: 'black' },
    { token: 'brand-black', hex: '#0D0D0D', label: 'Brand Black',    pantone: 'Backgrounds',    text: 'white' },
    { token: 'brand-white', hex: '#FAFAF8', label: 'Brand White',    pantone: 'Near white',     text: 'black' },
  ]

  const schemes = [
    {
      label: 'Primary',
      desc: 'Use for key sections — Services, CTA Banner',
      bg: '#6ea570', text: '#f6f8e9', accent: '#c4603a',
      bgLabel: 'green', textLabel: 'cream', accentLabel: 'rust',
    },
    {
      label: 'Secondary',
      desc: 'Use for supporting sections — Process, About',
      bg: '#e8ddd0', text: '#1E3A1E', accent: '#c4603a',
      bgLabel: 'stone', textLabel: 'green-deep', accentLabel: 'rust',
    },
    {
      label: 'Dark',
      desc: 'Use for high-impact sections — Hero, Gallery, Footer',
      bg: '#0D0D0D', text: '#f6f8e9', accent: '#6ea570',
      bgLabel: 'brand-black', textLabel: 'cream', accentLabel: 'green',
    },
    {
      label: 'Light',
      desc: 'Use for calm sections — Testimonials, Contact',
      bg: '#b8d4ba', text: '#1E3A1E', accent: '#ee7c55',
      bgLabel: 'sage', textLabel: 'green-deep', accentLabel: 'terracotta',
    },
  ]

  return (
    <div className="min-h-screen bg-brand-white font-condensed">

      {/* Header */}
      <div className="bg-brand-black px-10 py-16">
        <p className="text-green text-[0.75rem] tracking-[0.22em] uppercase font-bold mb-3">Brand Kit</p>
        <h1 className="text-cream text-[3rem] font-black tracking-tight leading-none">Spring Green</h1>
        <p className="text-white/40 text-sm mt-2 font-body italic">Gardens and Landscapes</p>
      </div>

      <div className="max-w-5xl mx-auto px-10 py-16 flex flex-col gap-20">

        {/* Colour Palette */}
        <section>
          <h2 className="text-[0.75rem] tracking-[0.22em] uppercase font-bold text-green-deep mb-8">Colour Palette</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {colours.map(c => (
              <div key={c.token} className="overflow-hidden border border-black/8">
                <div
                  className="h-24 w-full"
                  style={{ backgroundColor: c.hex }}
                />
                <div className="p-4 bg-white">
                  <p className="font-black text-[0.9rem] text-brand-black">{c.label}</p>
                  <p className="text-[0.75rem] text-brand-black/50 mt-0.5 font-mono">{c.hex}</p>
                  <p className="text-[0.7rem] text-brand-black/40 mt-1 tracking-wide">{c.pantone}</p>
                  <p className="text-[0.7rem] text-green mt-1 tracking-wide font-bold">{c.token}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Colour Schemes */}
        <section>
          <h2 className="text-[0.75rem] tracking-[0.22em] uppercase font-bold text-green-deep mb-8">Colour Schemes</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {schemes.map(s => (
              <div key={s.label} className="overflow-hidden border border-black/8">
                <div className="p-8" style={{ backgroundColor: s.bg }}>
                  <p className="text-[0.7rem] tracking-[0.2em] uppercase font-bold mb-2" style={{ color: s.accent }}>
                    {s.label} Scheme
                  </p>
                  <h3 className="text-[1.75rem] font-black tracking-tight leading-tight" style={{ color: s.text }}>
                    Spring Green<br />Gardens
                  </h3>
                  <p className="text-[0.85rem] mt-3 font-body italic" style={{ color: s.text, opacity: 0.6 }}>
                    Expert garden design, maintenance and landscaping.
                  </p>
                  <div className="mt-5 inline-block px-5 py-2 text-[0.75rem] tracking-[0.14em] uppercase font-bold border"
                    style={{ borderColor: s.text, color: s.text }}>
                    Get a Free Quote
                  </div>
                </div>
                <div className="px-6 py-4 bg-white flex gap-6 text-[0.72rem] text-brand-black/50">
                  <span>BG <strong className="text-brand-black">{s.bgLabel}</strong></span>
                  <span>Text <strong className="text-brand-black">{s.textLabel}</strong></span>
                  <span>Accent <strong className="text-brand-black">{s.accentLabel}</strong></span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Typography */}
        <section>
          <h2 className="text-[0.75rem] tracking-[0.22em] uppercase font-bold text-green-deep mb-8">Typography</h2>
          <div className="flex flex-col gap-6">
            <div className="p-8 bg-white border border-black/8">
              <p className="text-[0.7rem] tracking-[0.2em] uppercase text-green-deep/50 mb-3">Display — Cabin Bold</p>
              <p className="font-condensed font-black tracking-tight text-[3rem] text-brand-black leading-none">
                Gardens & Landscapes
              </p>
            </div>
            <div className="p-8 bg-white border border-black/8">
              <p className="text-[0.7rem] tracking-[0.2em] uppercase text-green-deep/50 mb-3">UI / Labels — Cabin SemiBold</p>
              <p className="font-condensed font-bold tracking-[0.22em] uppercase text-[0.85rem] text-terracotta">
                What We Do
              </p>
            </div>
            {/* Eyebrow label comparison on green */}
            <div className="border border-black/8 overflow-hidden">
              <p className="text-[0.7rem] tracking-[0.2em] uppercase text-green-deep/50 px-8 pt-8 pb-4">Eyebrow label on green — comparison</p>
              <div className="grid grid-cols-3">
                <div className="p-8 flex flex-col gap-2" style={{ backgroundColor: '#6ea570' }}>
                  <p className="font-condensed font-extrabold tracking-[0.22em] uppercase text-[0.85rem]" style={{ color: '#ee7c55' }}>What We Do</p>
                  <p className="text-cream/60 text-[0.7rem]">Current — terracotta #ee7c55</p>
                </div>
                <div className="p-8 flex flex-col gap-2" style={{ backgroundColor: '#6ea570' }}>
                  <p className="font-condensed font-extrabold tracking-[0.22em] uppercase text-[0.85rem]" style={{ color: '#f4a07a' }}>What We Do</p>
                  <p className="text-cream/60 text-[0.7rem]">Option B — lighter #f4a07a</p>
                </div>
                <div className="p-8 flex flex-col gap-2" style={{ backgroundColor: '#6ea570' }}>
                  <p className="font-condensed font-extrabold tracking-[0.22em] uppercase text-[0.85rem]" style={{ color: '#c4603a' }}>What We Do</p>
                  <p className="text-cream/60 text-[0.7rem]">Rust — darker #c4603a</p>
                </div>
              </div>
            </div>

            <div className="p-8 bg-white border border-black/8">
              <p className="text-[0.7rem] tracking-[0.2em] uppercase text-green-deep/50 mb-3">Body — Cabin Regular</p>
              <p className="font-body text-[0.95rem] text-brand-black/70 leading-[1.8]">
                We have been in the landscaping industry for 13 years — six of those spent in Sydney,
                Australia, working on some of the most prestigious properties on the north shore of Sydney Harbour.
              </p>
            </div>
          </div>
        </section>

        {/* CSS / Token Reference */}
        <section>
          <h2 className="text-[0.75rem] tracking-[0.22em] uppercase font-bold text-green-deep mb-8">CSS & Token Reference</h2>
          <div className="flex flex-col gap-4">

            <div className="p-6 bg-white border border-black/8">
              <p className="text-[0.7rem] tracking-[0.2em] uppercase text-green-deep/50 mb-4">Google Fonts Import</p>
              <code className="block text-[0.78rem] text-brand-black/80 leading-relaxed font-mono bg-brand-black/5 p-4 rounded">
                {`@import url('https://fonts.googleapis.com/css2?family=Cabin:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap');`}
              </code>
            </div>

            <div className="p-6 bg-white border border-black/8">
              <p className="text-[0.7rem] tracking-[0.2em] uppercase text-green-deep/50 mb-4">CSS Variables</p>
              <code className="block text-[0.78rem] text-brand-black/80 leading-relaxed font-mono bg-brand-black/5 p-4 rounded whitespace-pre">{`:root {
  --font-cabin: 'Cabin', sans-serif;
}`}</code>
            </div>

            <div className="p-6 bg-white border border-black/8">
              <p className="text-[0.7rem] tracking-[0.2em] uppercase text-green-deep/50 mb-4">Tailwind Font Tokens</p>
              <div className="bg-brand-black/5 p-4 rounded">
                <table className="w-full text-[0.78rem] font-mono">
                  <thead>
                    <tr className="text-left text-brand-black/40 border-b border-black/10">
                      <th className="pb-2 font-normal">Class</th>
                      <th className="pb-2 font-normal">Font</th>
                      <th className="pb-2 font-normal">Use</th>
                    </tr>
                  </thead>
                  <tbody className="text-brand-black/80">
                    <tr className="border-b border-black/5">
                      <td className="py-2 pr-8">font-condensed</td>
                      <td className="py-2 pr-8">Cabin</td>
                      <td className="py-2 text-brand-black/40">Headings, UI labels, buttons, nav</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-8">font-body</td>
                      <td className="py-2 pr-8">Cabin</td>
                      <td className="py-2 text-brand-black/40">Body copy, descriptions, quotes</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="p-6 bg-white border border-black/8">
              <p className="text-[0.7rem] tracking-[0.2em] uppercase text-green-deep/50 mb-4">Recommended Font Pairings</p>
              <div className="bg-brand-black/5 p-4 rounded">
                <table className="w-full text-[0.78rem] font-mono">
                  <thead>
                    <tr className="text-left text-brand-black/40 border-b border-black/10">
                      <th className="pb-2 font-normal">Element</th>
                      <th className="pb-2 font-normal">Classes</th>
                    </tr>
                  </thead>
                  <tbody className="text-brand-black/80">
                    {[
                      ['Section heading',  'font-condensed font-black tracking-tight text-[clamp(2rem,5vw,3.5rem)]'],
                      ['Eyebrow label',    'font-condensed font-extrabold tracking-[0.22em] uppercase text-[0.85rem]'],
                      ['Service name',     'font-condensed font-black tracking-tight text-[1.5rem]'],
                      ['Body paragraph',   'font-body text-[0.95rem] leading-[1.8]'],
                      ['Button',          'font-condensed font-bold tracking-[0.14em] uppercase text-[0.85rem]'],
                      ['Nav link',         'font-condensed font-semibold tracking-[0.12em] uppercase text-[0.8rem]'],
                    ].map(([el, cls]) => (
                      <tr key={el} className="border-b border-black/5">
                        <td className="py-2 pr-8 text-brand-black/50">{el}</td>
                        <td className="py-2 text-[0.72rem]">{cls}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        </section>

      </div>
    </div>
  )
}
