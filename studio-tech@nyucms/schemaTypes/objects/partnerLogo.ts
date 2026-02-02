// partnerLogo.ts - Embedded object for partner/company logos
import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'partnerLogo',
  title: 'Partner Logo',
  type: 'object',
  fields: [
    defineField({
      name: 'image',
      title: 'Logo Image',
      type: 'image',
      description: 'SVG preferred for best quality',
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'alt',
      title: 'Alt Text',
      type: 'string',
      description: 'Company/partner name for accessibility',
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'width',
      title: 'Display Width',
      type: 'number',
      description: 'Width in pixels (optional, for aspect ratio control)',
      initialValue: 60
    }),
    defineField({
      name: 'height',
      title: 'Display Height',
      type: 'number',
      description: 'Height in pixels (optional)',
      initialValue: 60
    })
  ],
  preview: {
    select: {
      title: 'alt',
      media: 'image'
    }
  }
})
