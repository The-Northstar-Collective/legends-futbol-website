import {defineField, defineType} from 'sanity'
import {LinkIcon} from '@sanity/icons/Link'

/** A call to action: visible label plus where it goes (a site path or a full URL). */
export const link = defineType({
  name: 'link',
  type: 'object',
  icon: LinkIcon,
  fields: [
    defineField({name: 'label', type: 'string', validation: (rule) => rule.required()}),
    defineField({
      name: 'href',
      title: 'Link',
      type: 'string',
      description: 'A page on this site (e.g. /tryouts) or a full URL (https://…).',
      validation: (rule) =>
        rule.required().custom((value) =>
          !value || value.startsWith('/') || value.startsWith('#') || /^(https?:|mailto:)/.test(value)
            ? true
            : 'Start with / for a page on this site, or https:// for another site',
        ),
    }),
  ],
  preview: {select: {title: 'label', subtitle: 'href'}},
})
