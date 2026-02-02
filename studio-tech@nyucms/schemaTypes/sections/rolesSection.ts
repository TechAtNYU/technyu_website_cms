// rolesSection.ts - Roles/positions section block
import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'rolesSection',
  title: 'Roles Section',
  type: 'object',
  fields: [
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'intro',
      title: 'Intro Text',
      type: 'text',
      rows: 3,
      description: 'Optional introduction paragraph before the role cards'
    }),
    defineField({
      name: 'preRolesContent',
      title: 'Pre-Roles Content',
      type: 'array',
      description: 'Optional content blocks before the role cards (e.g., subheadings, contact info)',
      of: [
        {
          type: 'object',
          name: 'contentBlock',
          fields: [
            {
              name: 'type',
              title: 'Type',
              type: 'string',
              options: {
                list: [
                  {title: 'Subheading', value: 'subheading'},
                  {title: 'Paragraph', value: 'paragraph'},
                  {title: 'Contact Link', value: 'contact'}
                ]
              }
            },
            {
              name: 'text',
              title: 'Text',
              type: 'text',
              rows: 2
            },
            {
              name: 'link',
              title: 'Link URL',
              type: 'url',
              description: 'For contact type',
              validation: Rule => Rule.uri({
                scheme: ['http', 'https', 'mailto']
              })
            }
          ]
        }
      ]
    }),
    defineField({
      name: 'rolesIntro',
      title: 'Roles Intro',
      type: 'text',
      rows: 2,
      description: 'Text that appears just before the role cards'
    }),
    defineField({
      name: 'roles',
      title: 'Roles',
      type: 'array',
      of: [{type: 'role'}],
      validation: Rule => Rule.required().min(1)
    }),
    defineField({
      name: 'footer',
      title: 'Footer Text',
      type: 'text',
      rows: 2,
      description: 'Optional text below roles (e.g., contact info)'
    }),
    defineField({
      name: 'footerContact',
      title: 'Footer Contact',
      type: 'contactLink',
      description: 'Optional contact link in footer'
    })
  ],
  preview: {
    select: {
      title: 'heading',
      roles: 'roles'
    },
    prepare({title, roles}) {
      return {
        title: title || 'Roles Section',
        subtitle: `${roles?.length || 0} roles`
      }
    }
  }
})
