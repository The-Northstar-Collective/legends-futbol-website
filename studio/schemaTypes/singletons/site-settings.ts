import {defineArrayMember, defineField, defineType} from 'sanity'
import {CogIcon} from '@sanity/icons/Cog'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site settings',
  type: 'document',
  icon: CogIcon,
  groups: [
    {name: 'general', title: 'General', default: true},
    {name: 'header', title: 'Header'},
    {name: 'footer', title: 'Footer'},
    {name: 'honours', title: 'Honours'},
    {name: 'newsletter', title: 'Newsletter'},
  ],
  fields: [
    defineField({name: 'siteName', type: 'string', group: 'general', initialValue: 'Legends Futbol Academy', validation: (rule) => rule.required()}),
    defineField({name: 'description', type: 'text', rows: 3, group: 'general', description: 'Default description for search engines.'}),
    defineField({
      name: 'registrationUrl',
      title: 'Registration platform link',
      type: 'url',
      group: 'general',
      description: 'Where every “Register” button sends families. Opens in a new tab.',
    }),
    defineField({name: 'shopUrl', title: 'Shop link', type: 'url', group: 'general'}),
    defineField({name: 'donateUrl', title: 'Donation page link', type: 'url', group: 'general'}),
    defineField({
      name: 'noticeBar',
      type: 'object',
      group: 'header',
      description: 'Thin bar above the header. Leave the message empty to hide it.',
      fields: [
        defineField({name: 'message', type: 'string'}),
        defineField({name: 'link', type: 'link'}),
      ],
    }),
    defineField({name: 'headerCta', title: 'Header button', type: 'link', group: 'header'}),
    defineField({name: 'tagline', type: 'string', group: 'footer', initialValue: 'A Puma Premier Club'}),
    defineField({name: 'address', type: 'text', rows: 2, group: 'footer'}),
    defineField({name: 'email', type: 'string', group: 'footer', validation: (rule) => rule.email()}),
    defineField({name: 'facebookUrl', type: 'url', group: 'footer'}),
    defineField({name: 'instagramUrl', type: 'url', group: 'footer'}),
    defineField({
      name: 'honours',
      type: 'array',
      group: 'honours',
      description: 'Big numbers shown in the honours strip.',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'honour',
          fields: [
            defineField({name: 'value', type: 'string', description: 'e.g. “1×” or “15+”.', validation: (rule) => rule.required()}),
            defineField({name: 'label', type: 'string', validation: (rule) => rule.required()}),
          ],
          preview: {select: {title: 'value', subtitle: 'label'}},
        }),
      ],
    }),
    defineField({name: 'honoursNote', type: 'string', group: 'honours', description: 'Optional small print next to the honours.'}),
    defineField({
      name: 'newsletter',
      type: 'object',
      group: 'newsletter',
      fields: [
        defineField({name: 'heading', type: 'string'}),
        defineField({name: 'body', type: 'string'}),
        defineField({
          name: 'formAction',
          title: 'Sign-up form URL',
          type: 'url',
          description: 'The POST URL from your email provider (e.g. Mailchimp embedded form action).',
        }),
      ],
    }),
  ],
  preview: {prepare: () => ({title: 'Site settings'})},
})
