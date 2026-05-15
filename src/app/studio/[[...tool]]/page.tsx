'use client'

import { NextStudio } from 'next-sanity/studio'
import config from '../../../../sanity.config'

// The CMS lives at /studio — only you and your client can access it
export default function StudioPage() {
  return <NextStudio config={config} />
}
