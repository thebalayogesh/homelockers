// sanity/schemas/index.ts
// Central schema registry — import all and export as array

// Objects (reusable field groups)
import { seoFields } from './objects/seoFields'
import { faqItem } from './objects/faqItem'
import { spec } from './objects/spec'
import { portableTextBlock } from './objects/portableTextBlock'

// Documents
import { siteSettings } from './documents/siteSettings'
import { category } from './documents/category'
import { subcategory } from './documents/subcategory'
import { product } from './documents/product'
import { blogPost } from './documents/blogPost'
import headerSettings from './documents/headerSettings'

export const schemaTypes = [
  // Objects first — documents can reference them
  seoFields,
  faqItem,
  spec,
  portableTextBlock,

  // Documents
  siteSettings,
  category,
  subcategory,
  product,
  blogPost,
  headerSettings
]
