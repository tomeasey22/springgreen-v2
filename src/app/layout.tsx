import type { Metadata } from 'next'
import './globals.css'

const BASE_URL = 'https://springgreen-bchrqi9av-easey-web-dev.vercel.app'

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: 'Spring Green | Landscaping & Garden Maintenance | Hampshire & West Sussex',
    template: '%s | Spring Green Gardens',
  },
  description:
    'Expert landscaping, garden maintenance, patios, fencing, pergolas and raised beds. Serving Havant, Portsmouth, Southsea, Wickham, Rowlands Castle and across Hampshire and West Sussex. Free no-obligation quotes.',
  keywords: [
    'landscaper Hampshire',
    'landscaper West Sussex',
    'garden maintenance Havant',
    'garden maintenance Portsmouth',
    'landscaping Wickham',
    'patio installation Hampshire',
    'fencing Rowlands Castle',
    'garden maintenance Southsea',
    'landscaper Rowlands Castle',
    'Spring Green Gardens',
  ],
  authors: [{ name: 'Spring Green Gardens and Landscapes' }],
  creator: 'Spring Green Gardens and Landscapes',
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    url: BASE_URL,
    siteName: 'Spring Green Gardens and Landscapes',
    title: 'Spring Green | Landscaping & Garden Maintenance | Hampshire & West Sussex',
    description:
      'Expert landscaping, patios, fencing, garden maintenance and more. Covering Havant, Portsmouth, Wickham, Rowlands Castle and across Hampshire & West Sussex. Free quotes.',
    images: [
      {
        url: '/images/SG_Logo25_White.png',
        width: 1200,
        height: 630,
        alt: 'Spring Green Gardens and Landscapes',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Spring Green | Landscaping & Garden Maintenance | Hampshire & West Sussex',
    description:
      'Expert landscaping, patios, fencing, garden maintenance and more across Hampshire & West Sussex. Free quotes.',
    images: ['/images/SG_Logo25_White.png'],
  },
  alternates: {
    canonical: BASE_URL,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <body>{children}</body>
    </html>
  )
}
