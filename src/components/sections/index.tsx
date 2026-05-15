'use client'

import { useState, useEffect } from 'react'

// StatsBar
export function StatsBar({ years, projects }: { years: number; projects: number }) {
  const stats = [
    { value: `${years}+`, label: 'Years Trading' },
    { value: `${projects}+`, label: 'Gardens Done' },
    { value: '5★', label: 'Rated Service' },
    { value: 'Free', label: 'Consultation' },
  ]
  return (
    <section className="bg-brand-black py-6 border-t-[3px] border-green">
      <div className="max-w-6xl mx-auto px-5">
        <div className="flex flex-wrap justify-center gap-6 text-center" style={{gap: '1.5rem 3rem'}}>
          {stats.map(s => (
            <div key={s.label}>
              <strong className="block font-condensed font-black tracking-tight text-[2rem] text-green leading-none">{s.value}</strong>
              <span className="font-condensed text-[0.68rem] tracking-[0.14em] uppercase text-white/50">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Services
export function Services({ services }: { services: any[] }) {
  return (
    <section id="services" className="py-24 bg-green">
      <div className="max-w-6xl mx-auto px-5">

        {/* Header */}
        <div className="mb-0 reveal flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 border-b border-cream/20 pb-4">
          <div>
            <span className="font-condensed font-extrabold text-[0.85rem] tracking-[0.22em] uppercase text-rust block mb-3">
              Our Services
            </span>
          </div>
        </div>

        {/* Service list */}
        <div className="divide-y divide-cream/20">
          {services.map((svc, i) => (
            <div key={svc._id}
              className="reveal group grid grid-cols-[3rem_1fr] sm:grid-cols-[3rem_1fr_2fr] gap-x-8 gap-y-2
                         py-4 sm:py-5 items-start sm:items-center
                         hover:bg-cream/[0.06] -mx-5 px-5 transition-colors duration-300">

              {/* Number */}
              <span className="font-condensed font-bold text-[0.7rem] tracking-[0.18em] text-rust pt-1">
                {String(i + 1).padStart(2, '0')}
              </span>

              {/* Name */}
              <h3 className="font-condensed font-black tracking-tight text-[clamp(1.25rem,2.5vw,1.75rem)] text-cream
                             leading-tight group-hover:text-green-deep transition-colors duration-300">
                {svc.title}
              </h3>

              {/* Description — below on mobile, right column on sm+ */}
              <p className="col-start-2 sm:col-start-3 text-sm text-cream/70 leading-relaxed font-body">
                {svc.description}
              </p>
            </div>
          ))}
        </div>

        {/* Footer CTA */}
        <div className="mt-14 pt-10 border-t border-cream/20 flex flex-col sm:flex-row items-start sm:items-center
                        justify-between gap-6 reveal">
          <p className="text-cream/60 font-condensed text-[0.8rem] tracking-[0.1em] uppercase">
            Not sure what you need? We'll figure it out together.
          </p>
          <a href="#contact"
            className="inline-block px-8 py-3 border border-cream text-cream
                       hover:bg-cream hover:text-green font-condensed font-bold text-[0.8rem]
                       tracking-[0.14em] uppercase transition-colors duration-300 whitespace-nowrap">
            Get a Free Quote
          </a>
        </div>

      </div>
    </section>
  )
}

// About
export function About({ settings }: { settings: any }) {
  const features = [
    'Professional, friendly, tidy and reliable',
    'All work compliant with current British Standards',
    'Free, no-obligation quotes on request',
  ]
  return (
    <section id="about" className="py-20 bg-green-deep overflow-hidden">
      <div className="max-w-6xl mx-auto px-5">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="reveal relative">
            <img
              src="https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=800&q=80"
              alt="Spring Green team at work"
              className="w-full aspect-[4/3] object-cover"
              style={{filter: 'saturate(0.85)'}}
            />
            <div className="absolute bottom-[-1.25rem] right-4 bg-green text-cream p-5 text-center font-condensed">
              <strong className="block font-condensed font-black tracking-tight text-[2.5rem] leading-none text-cream">
                {settings.yearsTrading}
              </strong>
              <span className="text-[0.65rem] tracking-[0.15em] uppercase">Years in<br/>the Industry</span>
            </div>
          </div>
          {/* Text */}
          <div className="reveal pt-6 lg:pt-0">
            <span className="font-condensed font-bold text-[0.7rem] tracking-[0.22em] uppercase text-green block mb-2">
              About Spring Green
            </span>
            <p className="text-white/60 text-sm leading-[1.85] mt-5">
              We have been in the landscaping industry for around {settings.yearsTrading} years — six of those based in
              Sydney, Australia, working on some of the most prestigious properties on the north shore of Sydney Harbour.
            </p>
            <p className="text-white/60 text-sm leading-[1.85] mt-3">
              We have a genuine love for the landscape industry and hugely enjoy what we do. Nothing makes us more proud
              than creating spaces that the whole family can enjoy and keep enjoying for many years to come.
            </p>
            <p className="text-white/60 text-sm leading-[1.85] mt-3 italic">
              — Paul, owner/operator at Spring Green Gardens and Landscapes
            </p>
            <ul className="mt-6 flex flex-col gap-3">
              {features.map(f => (
                <li key={f} className="flex items-start gap-3 font-condensed font-semibold text-[0.9rem]
                                       tracking-[0.04em] text-white/80">
                  <span className="text-green mt-0.5">—</span>
                  {f}
                </li>
              ))}
            </ul>
            <a href="#contact"
              className="inline-block mt-8 px-7 py-3 bg-green hover:bg-green-dark border-2 border-green
                         hover:border-green-dark text-cream font-condensed font-bold text-[0.85rem]
                         tracking-[0.14em] uppercase transition-colors duration-300">
              Get in Touch
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

// Process
const STEPS = [
  { n: '1', title: 'Free Site Visit',  desc: 'We come to you, look at the space, listen to what you need, and get a feel for the project.' },
  { n: '2', title: 'Written Quote',    desc: 'You receive a clear, itemised quote with no hidden costs. We explain exactly what\'s included.' },
  { n: '3', title: 'We Get to Work',   desc: 'Our team arrives on time, works tidily, and keeps you updated throughout the job.' },
  { n: '4', title: 'You Enjoy It',     desc: 'We clear up and leave you with a garden you\'re proud of — and ongoing support if needed.' },
]

export function Process() {
  return (
    <section id="process" className="py-20 bg-stone">
      <div className="max-w-6xl mx-auto px-5">
        <div className="mb-14 reveal">
          <span className="font-condensed font-bold text-[0.7rem] tracking-[0.22em] uppercase text-green block mb-2">
            How It Works
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {STEPS.map(step => (
            <div key={step.n} className="reveal flex gap-5 items-start">
              <div className="font-condensed font-black tracking-tight text-[3.5rem] text-green/30 leading-none w-14 flex-shrink-0">
                {step.n}
              </div>
              <div>
                <h3 className="font-condensed font-extrabold text-[1rem] tracking-[0.1em] uppercase text-brand-black mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Testimonials
export function Testimonials({ testimonials }: { testimonials: any[] }) {
  return (
    <section id="testimonials" className="py-20 bg-sage">
      <div className="max-w-6xl mx-auto px-5">
        <div className="mb-12 reveal">
          <span className="font-condensed font-bold text-[0.7rem] tracking-[0.22em] uppercase text-green block mb-2">
            Reviews
          </span>
          <h2 className="font-condensed font-black tracking-tight text-[clamp(1.9rem,5vw,3rem)] text-brand-black leading-[1.1]">
            What our customers say
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map(t => (
            <div key={t._id} className="reveal bg-brand-white border-l-4 border-green p-7">
              <div className="text-green tracking-[3px] mb-4">
                {'★'.repeat(t.rating || 5)}
              </div>
              <p className="font-body italic text-[0.95rem] text-brand-black leading-[1.75] mb-5">
                "{t.quote}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-green flex items-center justify-center
                                font-condensed font-bold text-[0.85rem] text-cream flex-shrink-0">
                  {t.authorName?.split(' ').map((n: string) => n[0]).join('').slice(0,2)}
                </div>
                <div>
                  <div className="font-condensed font-bold text-[0.875rem] tracking-[0.05em] uppercase text-brand-black">
                    {t.authorName}
                  </div>
                  <div className="text-[0.78rem] text-gray-400">{t.authorLocation}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Gallery — uses Unsplash placeholders until real images uploaded to Sanity
const PLACEHOLDER_IMAGES = [
  { id: 'p1', src: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1200&q=80', alt: 'Garden project' },
  { id: 'p2', src: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=1200&q=80', alt: 'Garden project' },
  { id: 'p3', src: 'https://images.unsplash.com/photo-1444858291040-58f756a3bdd6?w=1200&q=80', alt: 'Garden project' },
  { id: 'p4', src: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=1200&q=80', alt: 'Garden project' },
  { id: 'p5', src: 'https://images.unsplash.com/photo-1589923188900-85dae523342b?w=1200&q=80', alt: 'Garden project' },
  { id: 'p6', src: 'https://images.unsplash.com/photo-1595351083757-f14e67873de3?w=1200&q=80', alt: 'Garden project' },
  { id: 'p7', src: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80', alt: 'Garden project' },
  { id: 'p8', src: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1200&q=80', alt: 'Garden project' },
]

export function Gallery({ images }: { images: any[] }) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const items = images.length > 0
    ? images.map((img) => ({
        id: img._id,
        src: img.image?.asset?.url,
        alt: img.alt || 'Garden project',
      }))
    : PLACEHOLDER_IMAGES

  const openLightbox = (index: number) => setLightboxIndex(index)
  const closeLightbox = () => setLightboxIndex(null)
  const prev = () => setLightboxIndex(i => i !== null ? (i - 1 + items.length) % items.length : 0)
  const next = () => setLightboxIndex(i => i !== null ? (i + 1) % items.length : 0)

  // Keyboard navigation
  useEffect(() => {
    if (lightboxIndex === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape')    closeLightbox()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lightboxIndex])

  return (
    <>
      <section id="gallery" className="py-20 bg-brand-black">
        <div className="max-w-6xl mx-auto px-5">
          <div className="mb-10 reveal">
            <span className="font-condensed font-bold text-[0.7rem] tracking-[0.22em] uppercase text-green block mb-2">
              Our Work
            </span>
            <h2 className="font-condensed font-black tracking-tight text-[clamp(1.9rem,5vw,3rem)] text-cream leading-[1.1]">
              Recent projects
            </h2>
          </div>
          {/* Uniform grid — works with any number of images */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-1">
            {items.map((img, i) => (
              <button
                key={img.id}
                onClick={() => openLightbox(i)}
                className="overflow-hidden bg-green-deep group aspect-square focus:outline-none focus:ring-2 focus:ring-green"
                aria-label={`View ${img.alt}`}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover transition-all duration-500 saturate-[0.8]
                             group-hover:scale-[1.07] group-hover:saturate-[1.1]"
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
          onClick={closeLightbox}
        >
          {/* Close */}
          <button
            onClick={closeLightbox}
            className="absolute top-5 right-5 text-white/70 hover:text-white font-condensed text-[0.75rem]
                       tracking-[0.2em] uppercase flex items-center gap-2 transition-colors"
            aria-label="Close"
          >
            Close <span className="text-xl leading-none">×</span>
          </button>

          {/* Counter */}
          <p className="absolute top-5 left-5 font-condensed text-[0.75rem] tracking-[0.2em] text-white/40 uppercase">
            {lightboxIndex + 1} / {items.length}
          </p>

          {/* Prev */}
          <button
            onClick={(e) => { e.stopPropagation(); prev() }}
            className="absolute left-4 text-white/60 hover:text-white transition-colors p-3"
            aria-label="Previous image"
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>

          {/* Image */}
          <img
            src={items[lightboxIndex].src}
            alt={items[lightboxIndex].alt}
            className="max-h-[85vh] max-w-[85vw] object-contain"
            onClick={(e) => e.stopPropagation()}
          />

          {/* Next */}
          <button
            onClick={(e) => { e.stopPropagation(); next() }}
            className="absolute right-4 text-white/60 hover:text-white transition-colors p-3"
            aria-label="Next image"
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>
      )}
    </>
  )
}

// CtaBanner
export function CtaBanner({ phone }: { phone: string }) {
  return (
    <section className="py-24 bg-green relative overflow-hidden text-center">
      <div className="absolute inset-0 pointer-events-none overflow-hidden flex items-center justify-center">
        <span className="font-condensed font-black tracking-tight text-[14rem] text-black/5 uppercase whitespace-nowrap tracking-tighter">
          Spring Green
        </span>
      </div>
      <div className="relative z-10 max-w-6xl mx-auto px-5">
        <p className="font-condensed font-bold text-[0.7rem] tracking-[0.22em] uppercase text-white/60 mb-3">
          Ready to start?
        </p>
        <h2 className="font-condensed font-black tracking-tight text-[clamp(2rem,6vw,3.75rem)] text-cream uppercase
                       tracking-tight leading-[1.05] mb-5">
          Get your garden sorted<br/>this season
        </h2>
        <p className="text-white/65 text-sm max-w-prose mx-auto mb-9">
          Free, no-obligation site visits available. We cover the local area and surrounding villages.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-stretch w-full max-w-xs sm:max-w-none mx-auto">
          <a href="#contact"
            className="w-full sm:w-auto text-center px-8 py-3.5 bg-brand-black hover:bg-green-dark text-cream border-2 border-brand-black
                       font-condensed font-bold text-[0.85rem] tracking-[0.14em] uppercase transition-colors duration-300">
            Book a Free Visit
          </a>
          {phone && (
            <a href={`tel:${phone.replace(/\s/g,'')}`}
              className="w-full sm:w-auto text-center px-8 py-3.5 bg-transparent hover:bg-cream border-2 border-cream
                         text-cream hover:text-brand-black font-condensed font-bold text-[0.85rem]
                         tracking-[0.14em] uppercase transition-colors duration-300">
              Call Us Now
            </a>
          )}
        </div>
      </div>
    </section>
  )
}
