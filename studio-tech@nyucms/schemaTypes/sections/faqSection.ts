// faqSection.ts - FAQ accordion section block
import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'faqSection',
  title: 'FAQ Section',
  type: 'object',
  fields: [
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      initialValue: 'Frequently Asked Questions',
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'showUnderline',
      title: 'Show Underline',
      type: 'boolean',
      initialValue: true
    }),
    defineField({
      name: 'items',
      title: 'FAQ Items',
      type: 'array',
      of: [{type: 'faqItem'}],
      validation: Rule => Rule.required().min(1)
    })
  ],
  preview: {
    select: {
      title: 'heading',
      items: 'items'
    },
    prepare({title, items}) {
      return {
        title: title || 'FAQ Section',
        subtitle: `${items?.length || 0} questions`
      }
    }
  }
})
