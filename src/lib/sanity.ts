import { createClient } from 'next-sanity'
import imageUrlBuilder from '@sanity/image-url'

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID

export const client = projectId
  ? createClient({
      projectId,
      dataset:    process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
      apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2024-01-01',
      useCdn: true,
    })
  : null

const builder = client ? imageUrlBuilder(client) : null
export function urlFor(source: any) {
  return builder!.image(source)
}

export async function getSiteSettings() {
  return client ? client.fetch(`*[_type == "siteSettings"][0]`) : null
}

export async function getServices() {
  return client ? client.fetch(`*[_type == "service"] | order(order asc)`) : null
}

export async function getTestimonials() {
  return client ? client.fetch(`*[_type == "testimonial"] | order(order asc)`) : null
}

export async function getGalleryImages() {
  return client ? client.fetch(`*[_type == "galleryImage"] | order(order asc)`) : null
}

export async function getHomePage() {
  return client ? client.fetch(`*[_type == "homePage"][0]`) : null
}
