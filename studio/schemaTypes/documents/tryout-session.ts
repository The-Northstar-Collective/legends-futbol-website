import {defineArrayMember, defineField, defineType} from 'sanity'
import {ClockIcon} from '@sanity/icons/Clock'

export const BIRTH_YEAR_GROUPS = [
  {title: '2008–2011', value: '2008-2011'},
  {title: '2012–2013', value: '2012-2013'},
  {title: '2014–2016', value: '2014-2016'},
  {title: '2017+', value: '2017-plus'},
]

export const tryoutSession = defineType({
  name: 'tryoutSession',
  type: 'document',
  icon: ClockIcon,
  fields: [
    defineField({name: 'title', type: 'string', description: 'e.g. “Girls · U9–U12”.', validation: (rule) => rule.required()}),
    defineField({name: 'date', type: 'date', validation: (rule) => rule.required()}),
    defineField({name: 'time', type: 'string', description: 'e.g. “Sat 9:00–10:30”.', validation: (rule) => rule.required()}),
    defineField({
      name: 'location',
      type: 'string',
      description: 'Leave as “Field to be confirmed” until the field is booked.',
      initialValue: 'Field to be confirmed',
    }),
    defineField({
      name: 'birthYears',
      type: 'array',
      description: 'Shown as chips on the tryout card. Type a year or a range and press Enter.',
      of: [defineArrayMember({type: 'string'})],
      options: {layout: 'tags'},
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: 'filterGroups',
      title: 'Birth-year filters',
      type: 'array',
      description: 'Which filter chips on the tryouts page show this session.',
      of: [defineArrayMember({type: 'string'})],
      options: {list: BIRTH_YEAR_GROUPS, layout: 'grid'},
    }),
    defineField({
      name: 'registerUrl',
      title: 'Registration link',
      type: 'url',
      description: 'Leave empty to use the club-wide registration link from Site settings.',
    }),
  ],
  orderings: [{title: 'Date', name: 'dateAsc', by: [{field: 'date', direction: 'asc'}]}],
  preview: {select: {title: 'title', date: 'date', time: 'time'}, prepare: ({title, date, time}) => ({title, subtitle: `${date} · ${time}`})},
})
