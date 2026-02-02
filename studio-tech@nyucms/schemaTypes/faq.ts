// faq.ts
import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'faq',
  title: 'FAQ',
  type: 'document',
  fields: [
    defineField({
      name: 'question',
      title: 'Question',
      type: 'string',
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'answer',
      title: 'Answer',
      type: 'text',
      rows: 5,
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'program',
      title: 'Related Program',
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
      name: 'order',
      title: 'Display Order',
      type: 'number',
      description: 'Order in which this FAQ appears within its program section'
    })
  ],
  preview: {
    select: {
      title: 'question',
      subtitle: 'program'
    }
  }
})