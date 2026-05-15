// sanity/schemas/siteSettings.ts
// Controls global site info editable from the CMS

export default {
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  // Only one document of this type allowed
  __experimental_actions: ['update', 'publish'],
  fields: [
    {
      name: 'businessName',
      title: 'Business Name',
      type: 'string',
      initialValue: 'Spring Green',
    },
    {
      name: 'tagline',
      title: 'Tagline',
      type: 'string',
      initialValue: 'Gardens and Landscapes',
    },
    {
      name: 'heroHeading',
      title: 'Hero Heading',
      type: 'string',
      initialValue: 'Spring Green',
    },
    {
      name: 'heroSubheading',
      title: 'Hero Subheading',
      type: 'text',
      rows: 2,
      initialValue: 'Expert garden design, maintenance, and landscaping across the local area.',
    },
    {
      name: 'aboutTitle',
      title: 'About Section Title',
      type: 'string',
    },
    {
      name: 'aboutText',
      title: 'About Section Text',
      type: 'array',
      of: [{ type: 'block' }],
    },
    {
      name: 'phone',
      title: 'Phone Number',
      type: 'string',
    },
    {
      name: 'email',
      title: 'Email Address',
      type: 'string',
    },
    {
      name: 'address',
      title: 'Address',
      type: 'string',
    },
    {
      name: 'hours',
      title: 'Opening Hours',
      type: 'string',
      initialValue: 'Mon–Fri 7:30am–5:30pm · Sat 8am–1pm',
    },
    {
      name: 'yearsTrading',
      title: 'Years Trading',
      type: 'number',
      initialValue: 15,
    },
    {
      name: 'projectsCompleted',
      title: 'Projects Completed',
      type: 'number',
      initialValue: 500,
    },
  ],
}
