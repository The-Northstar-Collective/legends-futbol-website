import {defineField, defineType} from 'sanity'
import {UsersIcon} from '@sanity/icons/Users'

export const partner = defineType({
  name: 'partner',
  type: 'document',
  icon: UsersIcon,
  fields: [
    defineField({name: 'name', type: 'string', validation: (rule) => rule.required()}),
    defineField({
      name: 'kind',
      type: 'string',
      options: {
        list: [
          {title: 'Sponsor (sponsors strip)', value: 'sponsor'},
          {title: 'League (“We compete in” in the footer)', value: 'league'},
        ],
        layout: 'radio',
      },
      initialValue: 'sponsor',
      validation: (rule) => rule.required(),
    }),
    defineField({name: 'logo', type: 'image', description: 'Logos keep their own colours.', validation: (rule) => rule.required()}),
    defineField({name: 'url', type: 'url'}),
    defineField({name: 'order', type: 'number', initialValue: 10}),
  ],
  orderings: [{title: 'Order', name: 'orderAsc', by: [{field: 'order', direction: 'asc'}]}],
  preview: {select: {title: 'name', subtitle: 'kind', media: 'logo'}},
})
