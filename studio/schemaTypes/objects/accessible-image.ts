import {defineField, defineType} from 'sanity'
import {ImageIcon} from '@sanity/icons/Image'

export const accessibleImage = defineType({
  name: 'accessibleImage',
  title: 'Image',
  type: 'image',
  icon: ImageIcon,
  options: {hotspot: true},
  fields: [
    defineField({
      name: 'alt',
      title: 'Alternative text',
      type: 'string',
      description: 'Describe the photo for people using screen readers.',
      validation: (rule) => rule.required().error('Add alt text so screen readers can describe the photo'),
    }),
  ],
})
