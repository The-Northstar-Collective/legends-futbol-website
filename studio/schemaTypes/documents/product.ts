import {defineField, defineType} from 'sanity'
import {BasketIcon} from '@sanity/icons/Basket'

export const product = defineType({
  name: 'product',
  title: 'Shop product',
  type: 'document',
  icon: BasketIcon,
  fields: [
    defineField({name: 'name', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'image', type: 'accessibleImage', validation: (rule) => rule.required()}),
    defineField({name: 'note', type: 'string', initialValue: 'Puma · sizing guide'}),
    defineField({name: 'url', title: 'Shop link', type: 'url'}),
    defineField({name: 'order', type: 'number', initialValue: 10}),
  ],
  orderings: [{title: 'Order', name: 'orderAsc', by: [{field: 'order', direction: 'asc'}]}],
  preview: {select: {title: 'name', subtitle: 'note', media: 'image'}},
})
