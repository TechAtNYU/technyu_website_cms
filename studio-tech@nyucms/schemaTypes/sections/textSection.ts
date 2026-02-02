// textSection.ts - Text/intro section block
import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'textSection',
  title: 'Text Section',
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
              },
              {
                name: 'highlight',
                type: 'object',
                title: 'Highlight',
                fields: [
                  {
                    name: 'color',
                    type: 'string',
                    title: 'Color',
                    options: {
                      list: [
                        {title: 'Green', value: 'green'},
                        {title: 'Blue', value: 'blue'}
                      ]
                    }
                  }
                ]
              }
            ]
          }
        }
      ],
      validation: Rule => Rule.required()
    })
  ],
  preview: {
    select: {
      title: 'heading'
    },
    prepare({title}) {
      return {
        title: title || 'Text Section',
        subtitle: 'Text block'
      }
    }
  }
})
