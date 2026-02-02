// value.ts
import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'value',
  title: 'Organization Value',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Value Name',
      type: 'string',
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3,
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'svgIcon',
      title: 'SVG Icon',
      type: 'image',
      options: {
        accept: 'image/svg+xml'
      },
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
      description: 'Order in which this value appears'
    })
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'description',
      media: 'svgIcon'
    }
  }
})