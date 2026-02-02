// role.ts - Embedded object for program roles
import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'role',
  title: 'Role',
  type: 'object',
  fields: [
    defineField({
      name: 'title',
      title: 'Role Title',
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
      name: 'benefits',
      title: 'Benefits',
      type: 'array',
      of: [{type: 'string'}],
      validation: Rule => Rule.required().min(1)
    }),
    defineField({
      name: 'buttonText',
      title: 'Button Text',
      type: 'string',
      initialValue: 'Apply',
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'color',
      title: 'Color Theme',
      type: 'string',
      options: {
        list: [
          {title: 'Green', value: 'green'},
          {title: 'Blue', value: 'blue'},
          {title: 'Purple', value: 'purple'},
          {title: 'Orange', value: 'orange'}
        ],
        layout: 'radio'
      },
      initialValue: 'green',
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'applicationLink',
      title: 'Application Link (Override)',
      type: 'url',
      description: 'Role-specific application URL. If empty, uses program default or shows as closed.',
      validation: Rule => Rule.uri({
        scheme: ['http', 'https']
      })
    })
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'description'
    }
  }
})
