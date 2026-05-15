import { getSiteSettings, getServices, getTestimonials, getGalleryImages } from '@/lib/sanity'
import Navbar        from '@/components/layout/Navbar'
import Footer        from '@/components/layout/Footer'
import Hero          from '@/components/sections/Hero'
import StatsBar      from '@/components/sections/StatsBar'
import Services      from '@/components/sections/Services'
import About         from '@/components/sections/About'
import Process       from '@/components/sections/Process'
import Testimonials  from '@/components/sections/Testimonials'
import Gallery       from '@/components/sections/Gallery'
import CtaBanner     from '@/components/sections/CtaBanner'
import Contact       from '@/components/sections/Contact'
import ScrollReveal    from '@/components/ui/ScrollReveal'
import BandanaDivider  from '@/components/ui/BandanaDivider'

// Revalidate every 60 seconds — so CMS changes go live quickly
export const revalidate = 60

export default async function Home() {
  // Fetch all content from Sanity in parallel
  const [settings, services, testimonials, gallery] = await Promise.all([
    getSiteSettings(),
    getServices(),
    getTestimonials(),
    getGalleryImages(),
  ])

  // Fallback data if Sanity isn't connected yet
  // — the site works out of the box without CMS setup
  const s = settings || {
    businessName: 'Spring Green',
    tagline: 'Gardens and Landscapes',
    heroHeading: 'Spring Green',
    heroSubheading: 'Expert garden design, maintenance, and landscaping.',
    phone: '07511 929 521',
    email: 'springgreengardens@gmail.com',
    address: 'Your Town, County',
    hours: 'Mon–Fri 7:30am–5:30pm · Sat 8am–1pm',
    yearsTrading: 13,
    projectsCompleted: 500,
  }

  const svcs = services?.length ? services : [
    { _id: '1', title: 'Landscaping',           description: 'All aspects of landscaping undertaken — and much more.' },
    { _id: '2', title: 'Paving & Patios',       description: 'Patio installation and restoration in natural stone, porcelain and block paving.' },
    { _id: '3', title: 'Fencing',               description: 'Fencing designed, supplied and installed to a high standard.' },
    { _id: '4', title: 'Pergolas & Structures', description: 'Bespoke pergolas and garden structures built to complement your outdoor space.' },
    { _id: '5', title: 'Raised Beds',           description: 'Raised bed construction for vegetables, flowers and planting schemes.' },
    { _id: '6', title: 'Garden Maintenance',    description: 'All aspects of garden maintenance including hedge trimming, lawn care and small tree work.' },
  ]

  const tms = testimonials?.length ? testimonials : [
    { _id: '1', quote: 'Spring Green completely transformed our overgrown nightmare into a beautiful space. Brilliant team, fair price, done on time.', authorName: 'Tom M.', authorLocation: 'Homeowner', rating: 5 },
    { _id: '2', quote: 'Used them for a full clearance and patio. Turned up when they said, worked hard all day, excellent finish.', authorName: 'Rachel L.', authorLocation: 'Homeowner', rating: 5 },
    { _id: '3', quote: 'On a monthly maintenance contract and my garden has never looked so good. Reliable and professional.', authorName: 'James B.', authorLocation: 'Regular Customer', rating: 5 },
  ]

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LandscapingBusiness',
    name: 'Spring Green Gardens and Landscapes',
    description:
      'Expert landscaping, garden maintenance, patios, fencing, pergolas and raised beds serving Hampshire and West Sussex.',
    url: 'https://springgreen-bchrqi9av-easey-web-dev.vercel.app',
    telephone: s.phone,
    email: s.email,
    founder: { '@type': 'Person', name: 'Paul' },
    foundingDate: '2012',
    priceRange: 'Free no-obligation quotes',
    areaServed: [
      { '@type': 'City',  name: 'Havant' },
      { '@type': 'City',  name: 'Portsmouth' },
      { '@type': 'City',  name: 'Southsea' },
      { '@type': 'City',  name: 'Wickham' },
      { '@type': 'City',  name: 'Rowlands Castle' },
      { '@type': 'AdministrativeArea', name: 'Hampshire' },
      { '@type': 'AdministrativeArea', name: 'West Sussex' },
    ],
    serviceType: [
      'Landscaping',
      'Garden Maintenance',
      'Patio Installation',
      'Fencing',
      'Pergolas',
      'Raised Beds',
      'Lawn Installation',
      'Hedge Trimming',
      'Small Tree Work',
    ],
    knowsAbout: 'Landscaping, Garden Design, Garden Maintenance, British Standards compliance',
    sameAs: [],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <main>
        <Hero
          heading={s.heroHeading}
          subheading={s.heroSubheading}
          phone={s.phone}
        />
        <StatsBar
          years={s.yearsTrading}
          projects={s.projectsCompleted}
        />
        <BandanaDivider />
        <Services services={svcs} />
        <BandanaDivider />
        <About settings={s} />
        <BandanaDivider />
        <Process />
        <BandanaDivider />
        <Testimonials testimonials={tms} />
        <BandanaDivider />
        <Gallery images={gallery || []} />
        <BandanaDivider />
        <CtaBanner phone={s.phone} />
        <Contact settings={s} />
      </main>
      <Footer settings={s} services={svcs} />
      <ScrollReveal />
    </>
  )
}
