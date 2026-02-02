// teamMember.ts
import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'teamMember',
  title: 'Team Member',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          {title: 'Leadership', value: 'Leadership'},
          {title: 'Program Leads', value: 'Program Leads'},
          {title: 'Operations', value: 'Operations'},
          {title: 'Emeritus', value: 'Emeritus'}
        ]
      },
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'imageUrl',
      title: 'Profile Image',
      type: 'image',
      options: {
        hotspot: true
      },
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'fadeInImage',
      title: 'Fade In Image (Optional)',
      type: 'image',
      description: 'Optional second image for hover effect',
      options: {
        hotspot: true
      }
    }),
    defineField({
      name: 'linkedinUrl',
      title: 'LinkedIn URL',
      type: 'url',
      validation: Rule => Rule.uri({
        scheme: ['http', 'https']
      })
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'name',
        maxLength: 96
      },
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
      description: 'Order in which this member appears (lower numbers appear first)'
    })
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'title',
      media: 'imageUrl'
    }
  }
})