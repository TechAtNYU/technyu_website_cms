// ctaSection.ts - Call-to-action section block
import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'ctaSection',
  title: 'CTA Section',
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
      title: 'Body',
      type: 'array',
      of: [
        {
          type: 'block',
          styles: [{title: 'Normal', value: 'normal'}],
          marks: {
            decorators: [
              {title: 'Bold', value: 'strong'},
              {title: 'Italic', value: 'em'}
            ],
            annotations: [
              {
                name: 'link',
                type: 'object',
                title: 'Link',
                fields: [
                  {
                    name: 'href',
                    type: 'url',
                    title: 'URL',
                    validation: Rule => Rule.uri({
                      scheme: ['http', 'https', 'mailto']
                    })
                  }
                ]
              }
            ]
          }
        }
      ],
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'applyOverride',
      title: 'Apply Override',
      type: 'object',
      description: 'Override the program-level application settings for this section',
      fields: [
        {
          name: 'status',
          title: 'Override Status',
          type: 'boolean',
          description: 'Set to true to force open, false to force closed'
        },
        {
          name: 'link',
          title: 'Override Link',
          type: 'url',
          validation: Rule => Rule.uri({
            scheme: ['http', 'https']
          })
        },
        {
          name: 'buttonText',
          title: 'Button Text',
          type: 'string',
          initialValue: 'Apply Now'
        }
      ]
    })
  ],
  preview: {
    select: {
      title: 'heading'
    },
    prepare({title}) {
      return {
        title: title || 'CTA Section',
        subtitle: 'Call to action'
      }
    }
  }
})
