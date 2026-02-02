// program.ts - Main program document with flexible sections
import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'program',
  title: 'Program',
  type: 'document',
  groups: [
    {name: 'hero', title: 'Hero Section'},
    {name: 'apply', title: 'Application Settings'},
    {name: 'sections', title: 'Page Sections'},
    {name: 'meta', title: 'Metadata'}
  ],
  fields: [
    // === Meta Fields ===
    defineField({
      name: 'name',
      title: 'Program Name',
      type: 'string',
      group: 'meta',
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      group: 'meta',
      options: {
        source: 'name',
        maxLength: 96
      },
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'tagline',
      title: 'Tagline',
      type: 'string',
      group: 'meta',
      description: 'Short catchphrase for program cards'
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
      group: 'meta',
      description: 'Order in program listings'
    }),

    // === Hero Section ===
    defineField({
      name: 'hero',
      title: 'Hero Section',
      type: 'object',
      group: 'hero',
      fields: [
        {
          name: 'title',
          title: 'Page Title',
          type: 'string',
          description: 'Main heading (defaults to program name if empty)'
        },
        {
          name: 'body',
          title: 'Hero Body',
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
        },
        {
          name: 'logoImage',
          title: 'Program Logo',
          type: 'image',
          description: 'SVG logo displayed in hero',
          options: {
            accept: 'image/svg+xml,image/png'
          },
          validation: Rule => Rule.required()
        },
        {
          name: 'heroImage',
          title: 'Hero Background Image',
          type: 'image',
          description: 'Optional background or secondary image',
          options: {
            hotspot: true
          }
        }
      ],
      validation: Rule => Rule.required()
    }),

    // === Application Settings ===
    defineField({
      name: 'apply',
      title: 'Application Settings',
      type: 'object',
      group: 'apply',
      fields: [
        {
          name: 'status',
          title: 'Applications Open',
          type: 'boolean',
          description: 'Global toggle for this program',
          initialValue: false
        },
        {
          name: 'link',
          title: 'Application URL',
          type: 'url',
          description: 'Default application form URL',
          validation: Rule => Rule.uri({
            scheme: ['http', 'https']
          })
        },
        {
          name: 'ctaLabel',
          title: 'CTA Button Label',
          type: 'string',
          description: 'Custom button text (default: "Apply Now")'
        },
        {
          name: 'statusText',
          title: 'Status Text',
          type: 'string',
          description: 'Custom status message when closed'
        }
      ]
    }),

    // === Page Sections ===
    defineField({
      name: 'sections',
      title: 'Page Sections',
      type: 'array',
      group: 'sections',
      description: 'Ordered list of content sections that make up the page',
      of: [
        {type: 'textSection'},
        {type: 'stickyScrollSection'},
        {type: 'rolesSection'},
        {type: 'faqSection'},
        {type: 'logoSliderSection'},
        {type: 'ctaSection'}
      ]
    }),

    // === Additional Settings ===
    defineField({
      name: 'contacts',
      title: 'Contact Links',
      type: 'array',
      group: 'meta',
      of: [{type: 'contactLink'}],
      description: 'Optional contact information'
    }),
    defineField({
      name: 'externalSite',
      title: 'External Website',
      type: 'url',
      group: 'meta',
      description: 'Link to external site (e.g., Startup Week website)',
      validation: Rule => Rule.uri({
        scheme: ['http', 'https']
      })
    }),

    // === Card Display (for listings) ===
    defineField({
      name: 'descriptionSmall',
      title: 'Short Description',
      type: 'text',
      rows: 2,
      group: 'meta',
      description: 'For program cards on homepage'
    }),
    defineField({
      name: 'descriptionLarge',
      title: 'Long Description',
      type: 'text',
      rows: 4,
      group: 'meta',
      description: 'For expanded program cards'
    }),
    defineField({
      name: 'desktopImage',
      title: 'Card Desktop Image',
      type: 'image',
      group: 'meta',
      options: {
        hotspot: true
      },
      description: 'Image for program card on desktop'
    })
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'tagline',
      media: 'hero.logoImage'
    }
  }
})
