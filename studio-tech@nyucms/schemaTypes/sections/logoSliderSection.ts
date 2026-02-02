// logoSliderSection.ts - Partner/company logo slider section
import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'logoSliderSection',
  title: 'Logo Slider Section',
  type: 'object',
  fields: [
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'body',
      title: 'Description',
      type: 'text',
      rows: 3,
      description: 'Optional description text above the logo slider'
    }),
    defineField({
      name: 'logos',
      title: 'Logos',
      type: 'array',
      of: [{type: 'partnerLogo'}],
      validation: Rule => Rule.required().min(1)
    }),
    defineField({
      name: 'speed',
      title: 'Animation Speed',
      type: 'number',
      description: 'Scroll speed (default: 40)',
      initialValue: 40
    })
  ],
  preview: {
    select: {
      title: 'heading',
      logos: 'logos'
    },
    prepare({title, logos}) {
      return {
        title: title || 'Logo Slider',
        subtitle: `${logos?.length || 0} logos`
      }
    }
  }
})
