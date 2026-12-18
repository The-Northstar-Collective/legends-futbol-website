import {defineField, defineType} from 'sanity'

/** The small label + big headline + optional intro + "see all" button that opens most sections. */
export const sectionHeading = defineType({
  name: 'sectionHeading',
  type: 'object',
  fields: [
    defineField({name: 'eyebrow', type: 'string', description: 'Small label above the heading.'}),
    defineField({name: 'heading', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'body', type: 'text', rows: 2, description: 'Optional line under the heading.'}),
    defineField({name: 'link', type: 'link', description: 'Optional “see all” button.'}),
  ],
})
