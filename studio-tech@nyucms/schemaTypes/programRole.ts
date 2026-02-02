// programRole.ts
import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'programRole',
  title: 'Program Role',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Role Title',
      type: 'string',
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'program',
      title: 'Program',
      type: 'string',
      options: {
        list: [
          {title: 'Dev Team', value: 'dev-team'},
          {title: 'Tech Treks', value: 'tech-treks'},
          {title: 'Startup Week', value: 'startup-week'},
          {title: 'Mentorship', value: 'mentorship'}
        ]
      },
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
        ]
      },
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'applicationUrl',
      title: 'Application URL',
      type: 'url',
      validation: Rule => Rule.uri({
        scheme: ['http', 'https']
      })
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
      description: 'Order in which this role appears within its program'
    })
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'program'
    }
  }
})