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
          description: 'Shown full-width behind the yellow headline card. Pick the focal point so faces stay in frame on phones.',
          validation: (rule) => rule.required(),
        }),
        defineField({name: 'primaryCta', title: 'Main button', type: 'link'}),
        defineField({name: 'secondaryCta', title: 'Second button', type: 'link'}),
        // Club Elite layout only; the Matchday Poster home page has no story rail.
        defineField({
          name: 'moreStories',
          type: 'array',
          hidden: true,
          of: [defineArrayMember({type: 'reference', to: [{type: 'article'}]})],
        }),
      ],
    }),
    defineField({
      name: 'pathwaySection',
      title: 'Programs section',
      description: 'Heading over the program cards. The cards come from Programs.',
      type: 'object',
      group: 'sections',
      fields: [
        defineField({name: 'heading', type: 'sectionHeading'}),
        // Club Elite layout only.
        defineField({name: 'primaryCta', type: 'link', hidden: true}),
        defineField({name: 'secondaryCta', type: 'link', hidden: true}),
      ],
    }),
    defineField({
      name: 'datesSection',
      title: 'Upcoming dates section',
      description: 'Heading over the next three tryout sessions. The band is hidden when none are scheduled.',
      type: 'sectionHeading',
      group: 'sections',
    }),
    defineField({name: 'newsSection', title: 'News section', type: 'sectionHeading', group: 'sections'}),
    defineField({
      name: 'partnerSection',
      title: 'Kit partner section',
      type: 'object',
      group: 'sections',
      fields: [
        defineField({name: 'eyebrow', type: 'string'}),
        defineField({name: 'heading', type: 'string'}),
        defineField({name: 'body', type: 'text', rows: 3}),
        defineField({
          name: 'image',
          type: 'accessibleImage',
          description: 'Use the original Puma × Legends artwork, square. Never recolour it.',
        }),
        defineField({name: 'cta', title: 'Button', type: 'link'}),
      ],
    }),
    defineField({
      name: 'supportSection',
      title: 'Donate band',
      description: 'The button goes to the donation link in Site settings; the band is hidden until one is set.',
      type: 'object',
      group: 'sections',
      fields: [
        defineField({name: 'heading', type: 'string'}),
        defineField({name: 'body', type: 'text', rows: 2}),
        defineField({name: 'buttonLabel', type: 'string', initialValue: 'Donate'}),
      ],
    }),
    // Club Elite layout only; the kit now has its own section above.
    defineField({name: 'shopSection', type: 'sectionHeading', group: 'sections', hidden: true}),
    defineField({name: 'seo', type: 'seo', group: 'seo'}),
  ],
  preview: {prepare: () => ({title: 'Home page'})},
})
