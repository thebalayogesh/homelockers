// sanity/schemas/objects/spec.ts
// Key-value row used in the product specs table (e.g. "Door Thickness: 35–65 mm")

import { defineField, defineType } from 'sanity'

export const spec = defineType({
  name: 'spec',
  title: 'Specification',
  type: 'object',
  fields: [
    defineField({
      name: 'label',
      title: 'Label',
      type: 'string',
      description: 'e.g. "Door Thickness", "Battery Life", "Access Modes"',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'value',
      title: 'Value',
      type: 'string',
      description: 'e.g. "35–65 mm", "12 months", "5 modes"',
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: { title: 'label', subtitle: 'value' },
  },
})
