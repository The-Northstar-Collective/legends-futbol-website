import {defineField, defineType} from 'sanity'
import {CalendarIcon} from '@sanity/icons/Calendar'

export const fixture = defineType({
  name: 'fixture',
  title: 'Match',
  type: 'document',
  icon: CalendarIcon,
  fields: [
    defineField({name: 'team', type: 'string', description: 'Our team, e.g. “Legends U17”.', validation: (rule) => rule.required()}),
    defineField({name: 'opponent', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'opponentBadge', type: 'image'}),
    defineField({name: 'competition', type: 'string', description: 'e.g. MLS NEXT, DPL, Elite Academy.'}),
    defineField({name: 'kickoff', type: 'datetime', validation: (rule) => rule.required()}),
    defineField({
      name: 'status',
      type: 'string',
      options: {list: [{title: 'Upcoming', value: 'upcoming'}, {title: 'Full time', value: 'final'}], layout: 'radio'},
      initialValue: 'upcoming',
      validation: (rule) => rule.required(),
    }),
    defineField({name: 'teamScore', title: 'Our score', type: 'number', hidden: ({parent}) => parent?.status !== 'final'}),
    defineField({name: 'opponentScore', type: 'number', hidden: ({parent}) => parent?.status !== 'final'}),
  ],
  orderings: [{title: 'Kickoff', name: 'kickoffDesc', by: [{field: 'kickoff', direction: 'desc'}]}],
  preview: {
    select: {team: 'team', opponent: 'opponent', kickoff: 'kickoff', status: 'status', a: 'teamScore', b: 'opponentScore'},
    prepare: ({team, opponent, kickoff, status, a, b}) => ({
      title: `${team} v ${opponent}`,
      subtitle: status === 'final' ? `FT ${a ?? '-'}–${b ?? '-'}` : kickoff?.slice(0, 16).replace('T', ' '),
    }),
  },
})
