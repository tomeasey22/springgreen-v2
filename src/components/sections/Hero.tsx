"use client"

import Link from 'next/link'
import Image from 'next/image'

interface HeroProps {
  heading:    string
  subheading: string
  phone:      string
}

export default function Hero({ heading, subheading, phone }: HeroProps) {
  return (
    <section id="home" className="relative min-h-dvh flex items-center overflow-hidden">

      {/* Bandana background — full image, no tiling */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `url('/images/bandana_divider.png')`,
          backgroundRepeat: 'no-repeat',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      {/* Dark green overlay — keeps text readable, lets pattern show through */}
      <div className="absolute inset-0 bg-green-deep/80" />

      {/* Bottom fade to blend into next section */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-green-deep to-transparent" />

      <div className="relative z-10 w-full px-5 pb-20 pt-32 flex flex-col items-center text-center
                      animate-[fadeUp_1s_0.3s_both]">

        {/* Logo */}
        <h1 className="w-full max-w-xl md:max-w-2xl lg:max-w-4xl xl:max-w-5xl mx-auto">
          <Image
            src="/images/SG_Logo25_White.png"
            alt="Spring Green — Gardens and Landscapes"
            width={1200}
            height={400}
            className="w-full h-auto"
            priority
          />
        </h1>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row flex-wrap gap-3 justify-center items-stretch mt-10 lg:mt-12 w-full max-w-xs sm:max-w-none">
          <Link href="#contact"
            className="w-full sm:w-auto text-center px-8 py-3.5 lg:px-10 lg:py-4 bg-terracotta hover:bg-rust border-2 border-terracotta hover:border-rust
                       text-cream font-condensed font-bold text-sm lg:text-base tracking-[0.14em] uppercase
                       transition-colors duration-300">
            Get a Free Quote
          </Link>
          <Link href="#services"
            className="w-full sm:w-auto text-center px-8 py-3.5 lg:px-10 lg:py-4 bg-transparent hover:bg-cream border-2 border-cream hover:border-cream
                       text-cream hover:text-brand-black font-condensed font-bold text-sm lg:text-base
                       tracking-[0.14em] uppercase transition-colors duration-300">
            Our Services
          </Link>
          {phone && (
            <a href={`tel:${phone.replace(/\s/g, '')}`}
              className="w-full sm:w-auto text-center px-8 py-3.5 lg:px-10 lg:py-4 bg-transparent border-2 border-white/30 hover:border-cream
                         text-white/70 hover:text-cream font-condensed font-bold text-sm lg:text-base
                         tracking-[0.14em] uppercase transition-colors duration-300">
              📞 {phone}
            </a>
          )}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-5 left-0 right-0 z-10 flex flex-col items-center gap-1.5
                      font-condensed text-[0.65rem] tracking-[0.18em] uppercase text-white/35
                      animate-[bounce_2.5s_infinite]">
        <svg width="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.4">
          <path d="M12 5v14M5 12l7 7 7-7"/>
        </svg>
        Scroll
      </div>

      <style jsx>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(28px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  )
}
