// sanity/schemas/documents/blogPost.ts
// Blog post with full SEO, schema.org BlogPosting support, and internal linking

import { defineField, defineType } from 'sanity'
import { DocumentTextIcon } from '@sanity/icons'

export const blogPost = defineType({
  name: 'blogPost',
  title: 'Blog Post',
  type: 'document',
  icon: DocumentTextIcon,

  groups: [
    { name: 'content', title: 'Content', default: true },
    { name: 'meta', title: 'Meta & Author' },
    { name: 'seo', title: 'SEO' },
  ],

  fields: [
    // ─── CONTENT ──────────────────────────────────────────────────────────────
    defineField({
      group: 'content',
      name: 'title',
      title: 'Title',
      type: 'string',
      description: 'e.g. "Best Digital Door Locks in Chennai 2025 — Buyer\'s Guide"',
      validation: (Rule) => Rule.required().max(80),
    }),
    defineField({
      group: 'content',
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'title', maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      group: 'content',
      name: 'excerpt',
      title: 'Excerpt / Summary',
      type: 'text',
      rows: 3,
      description: 'Shown on blog index and used as meta description fallback. 120–160 chars.',
      validation: (Rule) => Rule.required().max(200),
    }),
    defineField({
      group: 'content',
      name: 'featuredImage',
      title: 'Featured Image',
      type: 'image',
      options: { hotspot: true },
      fields: [
        {
          name: 'alt',
          type: 'string',
          title: 'Alt Text',
          validation: (Rule: any) => Rule.required(),
        },
        {
          name: 'caption',
          type: 'string',
          title: 'Caption',
        },
      ],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      group: 'content',
      name: 'body',
      title: 'Body Content',
      type: 'portableTextBlock',
      validation: (Rule) => Rule.required(),
    }),

    // ─── TAXONOMY ─────────────────────────────────────────────────────────────
    defineField({
      group: 'meta',
      name: 'category',
      title: 'Related Product Category',
      type: 'reference',
      to: [{ type: 'category' }],
      description: 'Optional — links blog to a product category for internal linking.',
    }),
    defineField({
      group: 'meta',
      name: 'relatedProducts',
      title: 'Featured Products in Post',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'product' }] }],
      description: 'Products mentioned/reviewed in this post.',
    }),
    defineField({
      group: 'meta',
      name: 'tags',
      title: 'Tags',
      type: 'array',
      of: [{ type: 'string' }],
      options: { layout: 'tags' },
      description: 'e.g. "digital locks", "home security", "Chennai", "Godrej"',
    }),

    // ─── AUTHORING ────────────────────────────────────────────────────────────
    defineField({
      group: 'meta',
      name: 'author',
      title: 'Author Name',
      type: 'string',
      initialValue: 'Secure Home Solutions',
    }),
    defineField({
      group: 'meta',
      name: 'publishedAt',
      title: 'Published Date',
      type: 'datetime',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      group: 'meta',
      name: 'updatedAt',
      title: 'Last Updated Date',
      type: 'datetime',
      description: 'Used in dateModified for schema.org. Important for freshness signals.',
    }),
    defineField({
      group: 'meta',
      name: 'readingTimeMinutes',
      title: 'Estimated Reading Time (minutes)',
      type: 'number',
      description: 'Display only — e.g. 5',
    }),

    // ─── SEO ──────────────────────────────────────────────────────────────────
    defineField({
      group: 'seo',
      name: 'seo',
      title: 'SEO & Metadata',
      type: 'seoFields',
    }),
    defineField({
      group: 'seo',
      name: 'faqs',
      title: 'In-article FAQs',
      type: 'array',
      of: [{ type: 'faqItem' }],
      description:
        'FAQs within this article. These generate a FAQPage schema alongside the BlogPosting schema.',
    }),
    defineField({
      group: 'seo',
      name: 'articleType',
      title: 'Article Schema Type',
      type: 'string',
      options: {
        list: [
          { title: 'BlogPosting', value: 'BlogPosting' },
          { title: 'Article (editorial)', value: 'Article' },
          { title: 'HowTo Article', value: 'HowTo' },
        ],
        layout: 'radio',
      },
      initialValue: 'BlogPosting',
    }),
  ],

  orderings: [
    {
      title: 'Newest First',
      name: 'publishedAtDesc',
      by: [{ field: 'publishedAt', direction: 'desc' }],
    },
  ],

  preview: {
    select: {
      title: 'title',
      date: 'publishedAt',
      media: 'featuredImage',
    },
    prepare({ title, date, media }) {
      const formatted = date
        ? new Date(date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
        : 'No date'
      return { title, subtitle: formatted, media }
    },
  },
})
