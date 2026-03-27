// sanity/schemas/documents/siteSettings.ts
// Singleton document — global site config, contact info, LocalBusiness schema data.
// In Sanity Studio you can make this a singleton using "structure builder".

import { defineField, defineType } from 'sanity'
import { CogIcon } from '@sanity/icons'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  icon: CogIcon,
  // Prevent creating more than one — enforce via structure builder in sanity.config.ts
  __experimental_actions: ['update', 'publish'],

  groups: [
    { name: 'business', title: 'Business Info', default: true },
    { name: 'seo', title: 'Global SEO' },
    { name: 'contact', title: 'Contact & Hours' },
    { name: 'social', title: 'Social Links' },
  ],

  fields: [
    // ─── BUSINESS ─────────────────────────────────────────────────────────────
    defineField({
      group: 'business',
      name: 'businessName',
      title: 'Business Name',
      type: 'string',
      initialValue: 'Secure Home Solutions',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      group: 'business',
      name: 'tagline',
      title: 'Tagline',
      type: 'string',
      initialValue: 'We believe every home deserves safety, convenience, and Peace Of Mind.',
    }),
    defineField({
      group: 'business',
      name: 'logo',
      title: 'Logo',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      group: 'business',
      name: 'brandPartner',
      title: 'Brand Partner',
      type: 'string',
      description: 'e.g. "Godrej Authorized Dealer"',
      initialValue: 'Godrej Authorized Dealer',
    }),

    // ─── CONTACT ──────────────────────────────────────────────────────────────
    defineField({
      group: 'contact',
      name: 'phone',
      title: 'Phone Number',
      type: 'string',
      description: 'Include country code. e.g. "+91 75500 84414"',
      initialValue: '+91 75500 84414',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      group: 'contact',
      name: 'whatsapp',
      title: 'WhatsApp Number',
      type: 'string',
      description: 'Digits only for API link. e.g. "917550084414"',
      initialValue: '917550084414',
    }),
    defineField({
      group: 'contact',
      name: 'email',
      title: 'Email Address',
      type: 'string',
    }),
    defineField({
      group: 'contact',
      name: 'address',
      title: 'Address',
      type: 'object',
      fields: [
        { name: 'streetAddress', type: 'string', title: 'Street Address', initialValue: 'Door No. 103, First Floor, Plot No. 18, Pammal Main Road' },
        { name: 'addressLocality', type: 'string', title: 'Locality / Area', initialValue: 'Pammal' },
        { name: 'addressRegion', type: 'string', title: 'State', initialValue: 'Tamil Nadu' },
        { name: 'postalCode', type: 'string', title: 'Postal Code', initialValue: '600075' },
        { name: 'addressCountry', type: 'string', title: 'Country Code', initialValue: 'IN' },
      ],
    }),
    defineField({
      group: 'contact',
      name: 'geo',
      title: 'GPS Coordinates',
      type: 'object',
      description: 'Used in LocalBusiness schema. Get from Google Maps.',
      fields: [
        { name: 'latitude', type: 'number', title: 'Latitude' },
        { name: 'longitude', type: 'number', title: 'Longitude' },
      ],
    }),
    defineField({
      group: 'contact',
      name: 'openingHours',
      title: 'Opening Hours',
      type: 'array',
      description: 'e.g. "Mo-Sa 09:00-19:00"  (use schema.org format)',
      of: [{ type: 'string' }],
      initialValue: ['Mo-Sa 09:00-19:00'],
    }),

    // ─── GLOBAL SEO ───────────────────────────────────────────────────────────
    defineField({
      group: 'seo',
      name: 'siteUrl',
      title: 'Site URL',
      type: 'url',
      description: 'Production URL. e.g. "https://homelockers.in"',
      initialValue: 'https://homelockers.in',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      group: 'seo',
      name: 'defaultMetaTitle',
      title: 'Default Meta Title',
      type: 'string',
      description: 'Used when a page has no custom meta title.',
      initialValue: 'Secure Home Solutions — Godrej Locks & Lockers in Chennai',
    }),
    defineField({
      group: 'seo',
      name: 'defaultMetaDescription',
      title: 'Default Meta Description',
      type: 'text',
      rows: 2,
      initialValue:
        'Authorised Godrej dealer in Chennai. Shop digital locks, smart locks, home safes & lockers with free installation.',
    }),
    defineField({
      group: 'seo',
      name: 'defaultOgImage',
      title: 'Default OG Image',
      type: 'image',
      description: '1200×630px. Used when a page has no custom OG image.',
      options: { hotspot: true },
    }),
    defineField({
      group: 'seo',
      name: 'googleSiteVerification',
      title: 'Google Site Verification',
      type: 'string',
    }),

    // ─── SOCIAL ───────────────────────────────────────────────────────────────
    defineField({
      group: 'social',
      name: 'instagram',
      title: 'Instagram URL',
      type: 'url',
    }),
    defineField({
      group: 'social',
      name: 'facebook',
      title: 'Facebook URL',
      type: 'url',
    }),
    defineField({
      group: 'social',
      name: 'youtube',
      title: 'YouTube URL',
      type: 'url',
    }),
  ],

  preview: {
    select: { title: 'businessName', subtitle: 'siteUrl' },
  },
})
