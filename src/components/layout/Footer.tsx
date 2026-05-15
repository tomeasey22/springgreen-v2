'use client'

import Link from 'next/link'
import Image from 'next/image'

const serviceLinks = [
  { href: '#services', label: 'Garden Makeovers' },
  { href: '#services', label: 'Maintenance' },
  { href: '#services', label: 'Clearance' },
  { href: '#services', label: 'Patios' },
  { href: '#services', label: 'Turf & Lawns' },
]
const companyLinks = [
  { href: '#about',        label: 'About Us' },
  { href: '#gallery',      label: 'Our Work' },
  { href: '#testimonials', label: 'Reviews' },
  { href: '#contact',      label: 'Contact' },
]
const serviceTags = ['Makeovers','Maintenance','Clearance','Patios','Turf','Fencing','Hedges','Planting']

export default function Footer({ settings, services }: { settings: any; services: any[] }) {
  return (
    <footer className="bg-brand-black text-cream pt-14 pb-6 border-t-4 border-green">
      <div className="max-w-6xl mx-auto px-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">

          {/* Brand */}
          <div>
            <Image
              src="/images/SG_Logo25_White.png"
              alt="Spring Green — Gardens and Landscapes"
              width={200}
              height={67}
              className="h-12 w-auto mb-4"
            />
            <p className="text-white/40 text-sm leading-relaxed">
              Family-run garden design and maintenance specialists. Honest service, quality results, every time.
            </p>
          </div>

          {/* Services */}
          <div>
            <div className="font-condensed text-[0.65rem] tracking-[0.2em] uppercase text-green mb-4">Services</div>
            <ul className="flex flex-col gap-2">
              {serviceLinks.map(l => (
                <li key={l.label}>
                  <Link href={l.href} className="text-white/50 text-sm hover:text-white transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <div className="font-condensed text-[0.65rem] tracking-[0.2em] uppercase text-green mb-4">Company</div>
            <ul className="flex flex-col gap-2">
              {companyLinks.map(l => (
                <li key={l.label}>
                  <Link href={l.href} className="text-white/50 text-sm hover:text-white transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service tags */}
          <div>
            <div className="font-condensed text-[0.65rem] tracking-[0.2em] uppercase text-green mb-4">All Services</div>
            <div className="flex flex-wrap gap-1.5">
              {serviceTags.map(tag => (
                <span key={tag}
                  className="font-condensed font-semibold text-[0.62rem] tracking-[0.1em] uppercase
                             text-white/35 border border-white/15 px-2 py-1">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-5 flex flex-wrap gap-3 justify-between
                        text-white/25 font-condensed text-[0.72rem] tracking-wide">
          <span>© {new Date().getFullYear()} Spring Green Gardens and Landscapes. All rights reserved.</span>
          <span>Privacy Policy · Terms</span>
        </div>
      </div>
    </footer>
  )
}
