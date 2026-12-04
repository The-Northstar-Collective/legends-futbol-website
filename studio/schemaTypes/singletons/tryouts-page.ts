import {defineArrayMember, defineField, defineType} from 'sanity'
import {RocketIcon} from '@sanity/icons/Rocket'

export const tryoutsPage = defineType({
  name: 'tryoutsPage',
  title: 'Tryouts page',
  type: 'document',
  icon: RocketIcon,
  fields: [
    defineField({name: 'heading', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'intro', type: 'text', rows: 2}),
    defineField({name: 'datesSection', title: 'Tryout dates heading', type: 'object', fields: [
      defineField({name: 'eyebrow', type: 'string', description: 'e.g. “Spring 2026”.'}),
      defineField({name: 'heading', type: 'string'}),
      defineField({name: 'body', type: 'string'}),
    ]}),
    defineField({
      name: 'steps',
      title: 'How to sign up',
      type: 'array',
      description: 'Four short steps shown in the blue band. Drag to reorder.',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'step',
          fields: [
            defineField({name: 'title', type: 'string', description: 'Two or three words.', validation: (rule) => rule.required()}),
            defineField({name: 'body', type: 'string', description: 'One sentence.'}),
          ],
          preview: {select: {title: 'title', subtitle: 'body'}},
        }),
      ],
    }),
    defineField({name: 'handoff', title: 'Registration card', type: 'object', fields: [
      defineField({name: 'heading', type: 'string'}),
      defineField({name: 'body', type: 'text', rows: 2}),
      defineField({name: 'buttonLabel', type: 'string'}),
    ]}),
    defineField({name: 'faqSection', title: 'FAQ heading', type: 'object', fields: [
      defineField({name: 'heading', type: 'string'}),
      defineField({name: 'body', type: 'string'}),
    ]}),
    defineField({
      name: 'faqs',
      title: 'FAQs',
      type: 'array',
      description: 'Pick questions from the FAQs list. The same answer can appear on several pages.',
      of: [defineArrayMember({type: 'reference', to: [{type: 'faq'}]})],
    }),
    defineField({name: 'seo', type: 'seo'}),
  ],
  preview: {prepare: () => ({title: 'Tryouts page'})},
})
