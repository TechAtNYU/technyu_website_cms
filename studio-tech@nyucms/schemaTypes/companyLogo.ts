// companyLogo.ts
import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'companyLogo',
  title: 'Company Logo',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Company Name',
      type: 'string',
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'logo',
      title: 'Logo Image',
      type: 'image',
      options: {
        hotspot: true
      },
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'width',
      title: 'Display Width',
      type: 'number',
      description: 'Width in pixels for display',
      initialValue: 60
    }),
    defineField({
      name: 'height',
      title: 'Display Height',
      type: 'number',
      description: 'Height in pixels for display',
      initialValue: 60
    }),
    defineField({
      name: 'associatedProgram',
      title: 'Associated Program',
      type: 'string',
      options: {
        list: [
          {title: 'All Programs', value: 'all'},
          {title: 'Dev Team', value: 'dev-team'},
          {title: 'Tech Treks', value: 'tech-treks'},
          {title: 'Startup Week', value: 'startup-week'},
          {title: 'Mentorship', value: 'mentorship'}
        ]
      },
      initialValue: 'all'
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
      description: 'Order in which this logo appears'
    })
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'associatedProgram',
      media: 'logo'
    }
  }
})