'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'

const navLinks = [
  { href: '#services',     label: 'Services' },
  { href: '#about',        label: 'About' },
  { href: '#process',      label: 'Process' },
  { href: '#gallery',      label: 'Gallery' },
  { href: '#contact',      label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300
        ${scrolled ? 'bg-brand-black py-2 shadow-2xl' : 'bg-transparent py-4'}`}>
        <div className="max-w-6xl mx-auto px-3 sm:px-5 flex items-center justify-between gap-4">

          {/* Logo image */}
          <Link href="#home" className="flex-shrink-0">
            <Image
              src="/images/SG_Logo25_White_navbar.png"
              alt="Spring Green — Gardens and Landscapes"
              width={200}
              height={67}
              className="h-10 w-auto"
              priority
            />
          </Link>

          {/* Desktop links */}
          <ul className="hidden lg:flex list-none gap-7">
            {navLinks.map(l => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="font-condensed font-semibold text-[0.8rem] tracking-[0.12em] uppercase
                             text-white/70 hover:text-green transition-colors duration-300"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Desktop CTA */}
          <Link
            href="#contact"
            className="hidden lg:inline-block px-6 py-2.5 bg-green hover:bg-green-dark
                       text-cream font-condensed font-bold text-[0.8rem] tracking-[0.14em]
                       uppercase transition-colors duration-300 border-2 border-green hover:border-green-dark"
          >
            Free Quote
          </Link>

          {/* Burger */}
          <button
            onClick={() => setMenuOpen(o => !o)}
            aria-label="Toggle menu"
            className="lg:hidden flex flex-col gap-[5px]"
          >
            <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? 'translate-y-[7px] rotate-45' : ''}`} />
            <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? '-translate-y-[7px] -rotate-45' : ''}`} />
          </button>
        </div>
      </nav>

      {/* Mobile full-screen menu */}
      <div className={`fixed inset-0 bg-brand-black z-40 flex flex-col items-center
                       justify-center gap-8 transition-all duration-300
                       ${menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        <Image
          src="/images/SG_Logo25_White.png"
          alt="Spring Green"
          width={260}
          height={87}
          className="h-14 w-auto mb-4"
        />
        {navLinks.map(l => (
          <Link
            key={l.href}
            href={l.href}
            onClick={closeMenu}
            className="font-condensed font-bold text-3xl tracking-[0.1em] uppercase text-cream hover:text-green transition-colors duration-300"
          >
            {l.label}
          </Link>
        ))}
        <Link
          href="#contact"
          onClick={closeMenu}
          className="mt-4 px-8 py-3 bg-green text-cream font-condensed font-bold
                     text-sm tracking-[0.14em] uppercase"
        >
          Get a Free Quote
        </Link>
      </div>
    </>
  )
}
