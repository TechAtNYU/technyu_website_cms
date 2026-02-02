// contactLink.ts - Embedded object for contact links
import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'contactLink',
  title: 'Contact Link',
  type: 'object',
  fields: [
    defineField({
      name: 'label',
      title: 'Label',
      type: 'string',
      description: 'e.g., "Email", "devteam@techatnyu.org"',
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'url',
      title: 'URL',
      type: 'url',
      description: 'Can use mailto: for emails',
      validation: Rule => Rule.required().uri({
        scheme: ['http', 'https', 'mailto']
      })
    })
  ],
  preview: {
    select: {
      title: 'label',
      subtitle: 'url'
    }
  }
})
