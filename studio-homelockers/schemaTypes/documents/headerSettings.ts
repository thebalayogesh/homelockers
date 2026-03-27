import { defineType, defineField } from 'sanity'
import { LinkIcon, CogIcon, RocketIcon } from '@sanity/icons'

export default defineType({
  name: 'headerSettings',
  title: 'Header Settings',
  type: 'document',
  icon: CogIcon,
  groups: [
    { name: 'logo', title: 'Logo & Branding' },
    { name: 'nav', title: 'Navigation' },
    { name: 'cta', title: 'Call to Action' },
  ],
  fields: [
    // ─── LOGO GROUP ───
    defineField({
      name: 'logoTextMain',
      title: 'Main Logo Text',
      type: 'string',
      initialValue: 'SECURE HOME',
      group: 'logo',
      description: 'The big bold text (e.g., SECURE HOME)',
    }),
    defineField({
      name: 'logoTextSub',
      title: 'Sub Logo Text',
      type: 'string',
      initialValue: 'Solutions',
      group: 'logo',
      description: 'The small orange text (e.g., Solutions)',
    }),
    defineField({
      name: 'logoImage',
      title: 'Logo Image (Optional)',
      type: 'image',
      group: 'logo',
      options: { hotspot: true },
      description: 'If uploaded, this replaces the text logo',
    }),

    // ─── NAVIGATION GROUP ───
    defineField({
      name: 'menuItems',
      title: 'Navigation Menu',
      type: 'array',
      group: 'nav',
      of: [
        {
          type: 'object',
          icon: LinkIcon,
          fields: [
            { name: 'label', type: 'string', title: 'Label' },
            { name: 'path', type: 'string', title: 'Internal Path (e.g. /locks)' },
            { 
              name: 'subItems', 
              type: 'array', 
              title: 'Submenu (Dropdown)',
              of: [{
                type: 'object',
                fields: [
                  { name: 'label', type: 'string' },
                  { name: 'path', type: 'string' },
                  { name: 'description', type: 'string', title: 'Short Description' }
                ]
              }] 
            },
          ]
        }
      ]
    }),

    // ─── CTA GROUP ───
    defineField({
      name: 'ctaLabel',
      title: 'CTA Button Label',
      type: 'string',
      initialValue: 'Call Now',
      group: 'cta',
    }),
    defineField({
      name: 'phoneNumber',
      title: 'Phone Number',
      type: 'string',
      initialValue: '+917550084414',
      group: 'cta',
    }),
    defineField({
      name: 'ctaLink',
      title: 'CTA Link (Optional)',
      type: 'string',
      description: 'If you want to link to a page instead of a phone call',
      group: 'cta',
    }),
  ],
})