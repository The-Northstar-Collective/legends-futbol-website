import {defineArrayMember, defineField, defineType} from 'sanity'
import {HomeIcon} from '@sanity/icons/Home'

export const homePage = defineType({
  name: 'homePage',
  title: 'Home page',
  type: 'document',
  icon: HomeIcon,
  groups: [
    {name: 'hero', title: 'Lead story', default: true},
    {name: 'sections', title: 'Sections'},
    {name: 'seo', title: 'SEO'},
  ],
  fields: [
    defineField({
      name: 'hero',
      title: 'Lead story',
      type: 'object',
      group: 'hero',
      fields: [
        defineField({name: 'eyebrow', type: 'string', description: 'Short label above the headline, e.g. the season.'}),
        defineField({
          name: 'heading',
          type: 'string',
          description: 'Keep it under six words so it fits on two lines on phones.',
          validation: (rule) => rule.required(),
        }),
        defineField({name: 'body', type: 'text', rows: 3, description: 'One or two sentences.'}),
        defineField({
          name: 'image',
          type: 'accessibleImage',
          description: 'Shown full-width behind the headline. Pick the focal point so faces stay in frame on phones.',
          validation: (rule) => rule.required(),
        }),
        defineField({name: 'primaryCta', title: 'Main button', type: 'link'}),
        defineField({name: 'secondaryCta', title: 'Second button', type: 'link'}),
        defineField({
          name: 'moreStories',
          type: 'array',
          description: 'Up to three stories for the “More from the club” rail. Leave empty to show the latest news.',
          of: [defineArrayMember({type: 'reference', to: [{type: 'article'}]})],
          validation: (rule) => rule.max(3),
        }),
      ],
    }),
    defineField({name: 'newsSection', type: 'sectionHeading', group: 'sections'}),
    defineField({
      name: 'pathwaySection',
      type: 'object',
      group: 'sections',
      fields: [
        defineField({name: 'heading', type: 'sectionHeading'}),
        defineField({name: 'primaryCta', title: 'Main button', type: 'link'}),
        defineField({name: 'secondaryCta', title: 'Second button', type: 'link'}),
      ],
    }),
    defineField({name: 'shopSection', type: 'sectionHeading', group: 'sections'}),
    defineField({name: 'seo', type: 'seo', group: 'seo'}),
  ],
  preview: {prepare: () => ({title: 'Home page'})},
})
