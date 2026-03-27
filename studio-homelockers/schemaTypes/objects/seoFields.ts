// sanity/schemas/objects/seoFields.ts
// Reusable SEO object — included in every document that needs metadata control

import { defineField, defineType } from 'sanity'

export const seoFields = defineType({
  name: 'seoFields',
  title: 'SEO & Metadata',
  type: 'object',
  fields: [
    defineField({
      name: 'metaTitle',
      title: 'Meta Title',
      type: 'string',
      description: 'Overrides the default title. Keep under 60 chars.',
      validation: (Rule) =>
        Rule.max(60).warning('Meta title should be under 60 characters for best SEO.'),
    }),
    defineField({
      name: 'metaDescription',
      title: 'Meta Description',
      type: 'text',
      rows: 3,
      description: 'Keep between 140–160 characters.',
      validation: (Rule) =>
        Rule.min(100).max(160).warning('Meta description: 100–160 chars recommended.'),
    }),
    defineField({
      name: 'canonicalUrl',
      title: 'Canonical URL',
      type: 'url',
      description: 'Only set if this page has a canonical that differs from its URL.',
    }),
    defineField({
      name: 'noIndex',
      title: 'No Index',
      type: 'boolean',
      description: 'Hide this page from search engines (e.g. draft / staging pages).',
      initialValue: false,
    }),
    defineField({
      name: 'ogImage',
      title: 'Open Graph Image',
      type: 'image',
      description: '1200×630px recommended. Used for social sharing previews.',
      options: { hotspot: true },
    }),
    defineField({
      name: 'keywords',
      title: 'Focus Keywords',
      type: 'array',
      of: [{ type: 'string' }],
      options: { layout: 'tags' },
      description: 'Used internally for content strategy — not rendered as meta keywords.',
    }),
  ],
  options: {
    collapsible: true,
    collapsed: true,
  },
})
