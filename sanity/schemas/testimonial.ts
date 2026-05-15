// sanity/schemas/testimonial.ts

export default {
  name: 'testimonial',
  title: 'Testimonials',
  type: 'document',
  fields: [
    {
      name: 'quote',
      title: 'Quote',
      type: 'text',
      rows: 4,
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'authorName',
      title: 'Customer Name',
      type: 'string',
    },
    {
      name: 'authorLocation',
      title: 'Location / Label',
      type: 'string',
      description: 'e.g. "Homeowner, Guildford"',
    },
    {
      name: 'rating',
      title: 'Star Rating',
      type: 'number',
      initialValue: 5,
      validation: (Rule: any) => Rule.min(1).max(5),
    },
    {
      name: 'order',
      title: 'Display Order',
      type: 'number',
    },
  ],
  preview: {
    select: { title: 'authorName', subtitle: 'quote' },
  },
}
