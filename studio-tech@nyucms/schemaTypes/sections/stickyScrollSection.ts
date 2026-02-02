// stickyScrollSection.ts - Sticky scroll timeline section
import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'stickyScrollSection',
  title: 'Sticky Scroll Section',
  type: 'object',
  fields: [
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'showUnderline',
      title: 'Show Underline',
      type: 'boolean',
      description: 'Add underline styling to the heading',
      initialValue: false
    }),
    defineField({
      name: 'items',
      title: 'Steps',
      type: 'array',
      of: [{type: 'stickyStep'}],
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
        title: title || 'Sticky Scroll Section',
        subtitle: `${items?.length || 0} steps`
      }
    }
  }
})
