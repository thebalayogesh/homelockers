// sanity/schemas/documents/product.ts
// The core product document — covers all fields visible in your HTML design:
// images, badges, price, features, specs table, comparison table, FAQs, related products.
// Works for both locks (/locks/[subcategory]/[slug]) and lockers (/lockers/[subcategory]/[slug]).

import { defineField, defineType } from 'sanity'
import { PackageIcon } from '@sanity/icons'

export const product = defineType({
  name: 'product',
  title: 'Product',
  type: 'document',
  icon: PackageIcon,

  groups: [
    { name: 'content', title: 'Content', default: true },
    { name: 'pricing', title: 'Pricing & Availability' },
    { name: 'specs', title: 'Specs & Features' },
    { name: 'comparison', title: 'Comparison' },
    { name: 'faq', title: 'FAQ' },
    { name: 'related', title: 'Related Products' },
    { name: 'seo', title: 'SEO' },
  ],

  fields: [
    // ─── IDENTITY ────────────────────────────────────────────────────────────
    defineField({
      group: 'content',
      name: 'name',
      title: 'Product Name',
      type: 'string',
      description: 'e.g. "Godrej Neo Pro-View"',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      group: 'content',
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      description: 'Final URL segment — e.g. "godrej-neo-pro-view"',
      options: { source: 'name', maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      group: 'content',
      name: 'sku',
      title: 'SKU / Model Number',
      type: 'string',
      description: 'Used in Product schema and internal tracking.',
    }),
    defineField({
      group: 'content',
      name: 'brand',
      title: 'Brand',
      type: 'string',
      description: 'e.g. "Godrej"',
      initialValue: 'Godrej',
    }),

    // ─── TAXONOMY ────────────────────────────────────────────────────────────
    defineField({
      group: 'content',
      name: 'category',
      title: 'Category',
      type: 'reference',
      to: [{ type: 'category' }],
      description: 'locks or lockers',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      group: 'content',
      name: 'subcategory',
      title: 'Subcategory',
      type: 'reference',
      to: [{ type: 'subcategory' }],
      description: 'e.g. digital, 100x, 250x, fire-resistant',
    }),

    // ─── IMAGES ──────────────────────────────────────────────────────────────
    defineField({
      group: 'content',
      name: 'mainImage',
      title: 'Main Image',
      type: 'image',
      description: 'Primary product image — shown in gallery hero.',
      options: { hotspot: true },
      fields: [
        {
          name: 'alt',
          type: 'string',
          title: 'Alt Text',
          description: 'SEO-optimized alt. e.g. "Godrej Neo Pro-View digital smart lock matte black"',
          validation: (Rule: any) => Rule.required(),
        },
      ],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      group: 'content',
      name: 'galleryImages',
      title: 'Gallery Images',
      type: 'array',
      description: 'Thumbnail strip below main image.',
      of: [
        {
          type: 'image',
          options: { hotspot: true },
          fields: [
            {
              name: 'alt',
              type: 'string',
              title: 'Alt Text',
              validation: (Rule: any) => Rule.required(),
            },
          ],
        },
      ],
      validation: (Rule) => Rule.max(6),
    }),

    // ─── SHORT CONTENT ────────────────────────────────────────────────────────
    defineField({
      group: 'content',
      name: 'tagline',
      title: 'Tagline',
      type: 'string',
      description: 'One-liner below product name. e.g. "India\'s first door lock with built-in visitor camera"',
    }),
    defineField({
      group: 'content',
      name: 'shortDescription',
      title: 'Short Description',
      type: 'text',
      rows: 3,
      description: 'Shown below tagline. 80–120 chars. Used as meta description fallback.',
      validation: (Rule) => Rule.max(160),
    }),

    // ─── BADGES ───────────────────────────────────────────────────────────────
    defineField({
      group: 'content',
      name: 'badges',
      title: 'Badges',
      type: 'array',
      description: 'e.g. "Bestseller", "New", "Limited Stock"',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'label', type: 'string', title: 'Label' },
            {
              name: 'color',
              type: 'string',
              title: 'Color',
              options: {
                list: [
                  { title: 'Black', value: 'black' },
                  { title: 'Green', value: 'green' },
                  { title: 'Orange', value: 'orange' },
                  { title: 'Blue', value: 'blue' },
                ],
              },
            },
          ],
          preview: {
            select: { title: 'label', subtitle: 'color' },
          },
        },
      ],
    }),

    // ─── PRICING & AVAILABILITY ───────────────────────────────────────────────
    defineField({
      group: 'pricing',
      name: 'price',
      title: 'Selling Price (₹)',
      type: 'number',
      description: 'Current selling price in INR.',
      validation: (Rule) => Rule.required().positive(),
    }),
    defineField({
      group: 'pricing',
      name: 'mrp',
      title: 'MRP (₹)',
      type: 'number',
      description: 'Original/strike-through price. Leave blank if no discount.',
    }),
    defineField({
      group: 'pricing',
      name: 'instantDelivery',
      title: 'Instant Delivery Available',
      type: 'boolean',
      description: 'Enable if this product is stocked at the Chennai showroom.',
      initialValue: false,
    }),
    defineField({
      group: 'pricing',
      name: 'availabilityStatus',
      title: 'Availability Status',
      type: 'string',
      options: {
        list: [
          { title: 'In Stock', value: 'InStock' },
          { title: 'Out of Stock', value: 'OutOfStock' },
          { title: 'Pre-Order', value: 'PreOrder' },
          { title: 'Limited Stock', value: 'LimitedAvailability' },
        ],
        layout: 'radio',
      },
      initialValue: 'InStock',
    }),
    defineField({
      group: 'pricing',
      name: 'freeInstallation',
      title: 'Free Installation in Chennai',
      type: 'boolean',
      initialValue: true,
    }),

    // ─── FEATURES ─────────────────────────────────────────────────────────────
    defineField({
      group: 'specs',
      name: 'keyFeatures',
      title: 'Key Features',
      type: 'array',
      description: 'Short feature bullets — shown in the features tab.',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'icon',
              type: 'string',
              title: 'Icon (emoji or icon name)',
              description: 'e.g. "🔒" or "fingerprint"',
            },
            {
              name: 'title',
              type: 'string',
              title: 'Feature Title',
              validation: (Rule: any) => Rule.required(),
            },
            {
              name: 'description',
              type: 'text',
              title: 'Feature Description',
              rows: 2,
            },
          ],
          preview: {
            select: { title: 'title', subtitle: 'description' },
          },
        },
      ],
    }),
    defineField({
      group: 'specs',
      name: 'accessModes',
      title: 'Access Modes',
      type: 'array',
      description: 'e.g. Fingerprint, RFID, Passcode, App, Mechanical Key',
      of: [{ type: 'string' }],
      options: { layout: 'tags' },
    }),
    defineField({
      group: 'specs',
      name: 'specifications',
      title: 'Technical Specifications',
      type: 'array',
      description: 'Key-value rows for the specs table.',
      of: [{ type: 'spec' }],
    }),

    // ─── COMPARISON TABLE ─────────────────────────────────────────────────────
    // The comparison table in your HTML shows THIS product vs 3 alternatives.
    // We store comparison as a list of competitor products + their spec values.
    defineField({
      group: 'comparison',
      name: 'comparisonProducts',
      title: 'Comparison Products',
      type: 'array',
      description: 'Products to compare against (max 3). Shown in Compare tab.',
      validation: (Rule) => Rule.max(3),
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'product',
              type: 'reference',
              title: 'Product',
              to: [{ type: 'product' }],
            },
          ],
          preview: {
            select: { title: 'product.name', media: 'product.mainImage' },
          },
        },
      ],
    }),

    // ─── FAQ ──────────────────────────────────────────────────────────────────
    defineField({
      group: 'faq',
      name: 'faqs',
      title: 'FAQs',
      type: 'array',
      description: 'Product-specific FAQs. Each becomes a FAQPage schema entry.',
      of: [{ type: 'faqItem' }],
    }),

    // ─── RELATED PRODUCTS ─────────────────────────────────────────────────────
    defineField({
      group: 'related',
      name: 'relatedProducts',
      title: 'Related Products',
      type: 'array',
      description: 'Shown in "Other Neo Range Locks" section at the bottom.',
      validation: (Rule) => Rule.max(4),
      of: [
        {
          type: 'reference',
          to: [{ type: 'product' }],
        },
      ],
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
      name: 'schemaDescription',
      title: 'Schema.org Description',
      type: 'text',
      rows: 3,
      description:
        'Used in Product JSON-LD schema. If blank, shortDescription is used. Keep this factual and detailed.',
    }),
    defineField({
      group: 'seo',
      name: 'aggregateRating',
      title: 'Aggregate Rating',
      type: 'object',
      description: 'Shown in rich results. Only fill if you have real verified reviews.',
      fields: [
        { name: 'ratingValue', type: 'number', title: 'Rating (e.g. 4.8)' },
        { name: 'reviewCount', type: 'number', title: 'Review Count' },
        { name: 'bestRating', type: 'number', title: 'Best Rating', initialValue: 5 },
        { name: 'worstRating', type: 'number', title: 'Worst Rating', initialValue: 1 },
      ],
    }),
  ],

  // ─── STUDIO PREVIEW ────────────────────────────────────────────────────────
  preview: {
    select: {
      title: 'name',
      cat: 'category.slug.current',
      sub: 'subcategory.slug.current',
      slug: 'slug.current',
      media: 'mainImage',
      price: 'price',
    },
    prepare({ title, cat, sub, slug, media, price }) {
      const path = sub ? `/${cat}/${sub}/${slug}` : `/${cat}/${slug}`
      return {
        title,
        subtitle: `${path}  ·  ₹${price?.toLocaleString('en-IN') ?? '–'}`,
        media,
      }
    },
  },
})
