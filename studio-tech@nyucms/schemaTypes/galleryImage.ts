// galleryImage.ts
import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'galleryImage',
  title: 'Gallery Image',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'image',
      title: 'Image',
      type: 'image',
      options: {
        hotspot: true
      },
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'alt',
      title: 'Alt Text',
      type: 'string',
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'program',
      title: 'Associated Program',
      type: 'string',
      options: {
        list: [
          {title: 'General', value: 'general'},
          {title: 'Dev Team', value: 'dev-team'},
          {title: 'Tech Treks', value: 'tech-treks'},
          {title: 'Startup Week', value: 'startup-week'},
          {title: 'Mentorship', value: 'mentorship'}
        ]
      },
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'customStyle',
      title: 'Custom CSS Classes',
      type: 'string',
      description: 'Optional Tailwind CSS classes for positioning (e.g., "top-10 left-10 w-64 h-80")'
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
      description: 'Order in which this image appears in the gallery'
    })
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'program',
      media: 'image'
    }
  }
})