import {defineField, defineType} from 'sanity'
import {StarIcon} from '@sanity/icons/Star'

export const program = defineType({
  name: 'program',
  type: 'document',
  icon: StarIcon,
  fields: [
    defineField({name: 'name', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'slug', type: 'slug', options: {source: 'name'}, validation: (rule) => rule.required()}),
    defineField({
      name: 'order',
      type: 'number',
      description: 'Position in the Legends pathway (1 = first step).',
      validation: (rule) => rule.required().integer().min(1),
    }),
    defineField({name: 'ageRange', type: 'string', description: 'For example “U5–U8”.', validation: (rule) => rule.required()}),
    defineField({name: 'summary', type: 'string', description: 'One short line for the pathway band.', validation: (rule) => rule.required().max(60)}),
    defineField({name: 'image', type: 'accessibleImage'}),
    defineField({name: 'body', title: 'Details', type: 'blockContent'}),
    defineField({name: 'seo', type: 'seo'}),
  ],
  orderings: [{title: 'Pathway order', name: 'orderAsc', by: [{field: 'order', direction: 'asc'}]}],
  preview: {
    select: {title: 'name', ageRange: 'ageRange', order: 'order'},
    prepare: ({title, ageRange, order}) => ({title: `${String(order ?? '').padStart(2, '0')} ${title}`, subtitle: ageRange}),
  },
})
