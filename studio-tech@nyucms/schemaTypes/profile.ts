// profile.ts
import {defineArrayMember, defineField, defineType} from 'sanity'

export default defineType({
  name: 'profile',
  title: 'Profile',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          {title: 'Leadership', value: 'Leadership'},
          {title: 'Program Leads', value: 'Program Leads'},
          {title: 'Operations', value: 'Operations'},
          {title: 'Emeritus', value: 'Emeritus'}
        ]
      },
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'shortDescription',
      title: 'Short Description',
      type: 'text',
      description: 'Brief intro or overview for this person'
    }),
    defineField({
      name: 'profileImage',
      title: 'Profile Image',
      type: 'image',
      options: {
        hotspot: true
      },
      fields: [
        {
          name: 'alt',
          title: 'Alt Text',
          type: 'string'
        }
      ],
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'fadeInImage',
      title: 'Fade In Image (Optional)',
      type: 'image',
      description: 'Optional second image for hover effect',
      options: {
        hotspot: true
      },
      fields: [
        {
          name: 'alt',
          title: 'Alt Text',
          type: 'string'
        }
      ]
    }),
    defineField({
      name: 'linkedinUrl',
      title: 'LinkedIn URL',
      type: 'url',
      validation: Rule =>
        Rule.uri({
          scheme: ['http', 'https']
        })
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'name',
        maxLength: 96
      },
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
      description: 'Order in which this member appears (lower numbers appear first)'
    }),
    defineField({
      name: 'timeline',
      title: 'Career Timeline',
      type: 'array',
      description: 'Chronological career milestones (most recent first)',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'timelineItem',
          title: 'Timeline Item',
          fields: [
            {
              name: 'year',
              title: 'Year',
              type: 'string',
              validation: Rule => Rule.required(),
              description: 'Year of this milestone (e.g., "2024")'
            },
            {
              name: 'title',
              title: 'Position/Role Title',
              type: 'string',
              validation: Rule => Rule.required(),
              description: 'E.g., "E-Board Member", "Active Member", "Started at NYU"'
            },
            {
              name: 'order',
              title: 'Order within Year',
              type: 'number',
              description: 'For multiple items in same year (lower = later in year)',
              initialValue: 1
            }
          ],
          preview: {
            select: {
              year: 'year',
              title: 'title',
              order: 'order'
            },
            prepare({year, title, order}) {
              return {
                title: `${year} - ${title}`,
                subtitle: `Order: ${order}`
              }
            }
          }
        })
      ]
    }),
    defineField({
      name: 'qa',
      title: 'Questions & Answers',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'questionItem',
          title: 'Question Item',
          fields: [
            {
              name: 'question',
              title: 'Question',
              type: 'string',
              validation: Rule => Rule.required()
            },
            {
              name: 'answer',
              title: 'Answer',
              type: 'text',
              validation: Rule => Rule.required()
            },
            {
              name: 'media',
              title: 'Optional Image/Media',
              type: 'image',
              options: {hotspot: true},
              fields: [
                {
                  name: 'alt',
                  title: 'Alt Text',
                  type: 'string'
                }
              ]
            }
          ],
          preview: {
            select: {
              title: 'question',
              subtitle: 'answer',
              media: 'media'
            }
          }
        })
      ],
      validation: Rule => Rule.max(10)
    })
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'title',
      media: 'profileImage'
    }
  }
})
