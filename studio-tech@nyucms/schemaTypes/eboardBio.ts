// schemas/eboardBio.ts
import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'eboardBio',
  title: 'E-Board Bio',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'shortDescription',
      title: 'Short Description',
      type: 'text',
      description: 'Brief intro or overview for this person',
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
        name: 'profileImage',
        title: 'Profile Image',
        type: 'image',
        options: {
          hotspot: true,
        },
        fields: [
          {
            name: 'alt',
            title: 'Alt Text',
            type: 'string',
            },
        ],
        validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'timeline',
      title: 'Career Timeline',
      type: 'array',
      description: 'Chronological career milestones (most recent first)',
      of: [
        {
          type: 'object',
          name: 'timelineItem',
          title: 'Timeline Item',
          fields: [
            {
              name: 'year',
              title: 'Year',
              type: 'string',
              validation: (Rule) => Rule.required(),
              description: 'Year of this milestone (e.g., "2024")',
            },
            {
              name: 'title',
              title: 'Position/Role Title',
              type: 'string',
              validation: (Rule) => Rule.required(),
              description: 'E.g., "E-Board Member", "Active Member", "Started at NYU"',
            },
            {
              name: 'order',
              title: 'Order within Year',
              type: 'number',
              description: 'For multiple items in same year (lower = earlier in year)',
              initialValue: 1,
            },
          ],
          preview: {
            select: {
              year: 'year',
              title: 'title',
              order: 'order',
            },
            prepare({ year, title, order }) {
              return {
                title: `${year} - ${title}`,
                subtitle: `Order: ${order}`,
              }
            },
          },
        },
      ],
    }),
    defineField({
      name: 'qa',
      title: 'Questions & Answers',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'questionItem',
          title: 'Question Item',
          fields: [
            {
              name: 'question',
              title: 'Question',
              type: 'string',
              validation: (Rule) => Rule.required(),
            },
            {
              name: 'answer',
              title: 'Answer',
              type: 'text',
              validation: (Rule) => Rule.required(),
            },
            {
              name: 'media',
              title: 'Optional Image/Media',
              type: 'image',
              options: { hotspot: true },
              fields: [
                {
                  name: 'alt',
                  title: 'Alt Text',
                  type: 'string',
                },
              ],
            },
          ],
          preview: {
            select: {
              title: 'question',
              subtitle: 'answer',
              media: 'media',
            },
          },
        },
      ],
      validation: (Rule) => Rule.max(10), // optional limit
    }),
  ],
})