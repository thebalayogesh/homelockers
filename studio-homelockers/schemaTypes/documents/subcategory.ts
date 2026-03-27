// sanity/schemas/documents/subcategory.ts
// Sub-level under a category
// Examples:
//   /locks/digital        → category: locks,   slug: digital
//   /locks/deadbolt       → category: locks,   slug: deadbolt
//   /lockers/100x         → category: lockers, slug: 100x
//   /lockers/250x         → category: lockers, slug: 250x
//   /lockers/fire-resistant → category: lockers, slug: fire-resistant

import { defineField, defineType } from 'sanity'
import { FolderIcon } from '@sanity/icons'

export const subcategory = defineType({
  name: 'subcategory',
  title: 'Subcategory',
  type: 'document',
  icon: FolderIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      description: 'e.g. "Digital Locks" or "100x Safes"',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      description: 'URL segment for THIS subcategory only — e.g. "digital" or "100x"',
      options: { source: 'title', maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'parentCategory',
      title: 'Parent Category',
      type: 'reference',
      to: [{ type: 'category' }],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Short Description',
      type: 'text',
      rows: 2,
    }),
    defineField({
      name: 'heroImage',
      title: 'Hero / OG Image',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'seo',
      title: 'SEO',
      type: 'seoFields',
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
      initialValue: 0,
    }),
  ],
  preview: {
    select: {
      title: 'title',
      parent: 'parentCategory.slug.current',
      slug: 'slug.current',
      media: 'heroImage',
    },
    prepare({ title, parent, slug, media }) {
      return {
        title,
        subtitle: parent ? `/${parent}/${slug}` : `/${slug}`,
        media,
      }
    },
  },
})
