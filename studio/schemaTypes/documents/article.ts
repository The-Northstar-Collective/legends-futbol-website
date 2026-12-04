import {defineField, defineType} from 'sanity'
import {DocumentTextIcon} from '@sanity/icons/DocumentText'

export const ARTICLE_CATEGORIES = [
  {title: 'Tryouts', value: 'tryouts'},
  {title: 'Teams', value: 'teams'},
  {title: 'Club news', value: 'club-news'},
  {title: 'Academy', value: 'academy'},
  {title: 'Community', value: 'community'},
]

export const article = defineType({
  name: 'article',
  title: 'News article',
  type: 'document',
  icon: DocumentTextIcon,
  fields: [
    defineField({name: 'title', type: 'string', validation: (rule) => rule.required()}),
    defineField({
      name: 'slug',
      type: 'slug',
      options: {source: 'title', maxLength: 96},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'category',
      type: 'string',
      options: {list: ARTICLE_CATEGORIES, layout: 'radio'},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'publishedAt',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
      validation: (rule) => rule.required(),
    }),
    defineField({name: 'mainImage', type: 'accessibleImage', validation: (rule) => rule.required()}),
    defineField({name: 'excerpt', type: 'text', rows: 3, description: 'One or two sentences for cards and search results.'}),
    defineField({name: 'body', type: 'blockContent'}),
    defineField({name: 'seo', type: 'seo'}),
  ],
  orderings: [{title: 'Newest first', name: 'publishedDesc', by: [{field: 'publishedAt', direction: 'desc'}]}],
  preview: {
    select: {title: 'title', category: 'category', date: 'publishedAt', media: 'mainImage'},
    prepare({title, category, date, media}) {
      const label = ARTICLE_CATEGORIES.find((c) => c.value === category)?.title
      return {title, subtitle: [label, date?.slice(0, 10)].filter(Boolean).join(' · '), media}
    },
  },
})
