import type {StructureResolver} from 'sanity/structure'
import {CalendarIcon} from '@sanity/icons/Calendar'
import {ClockIcon} from '@sanity/icons/Clock'
import {CogIcon} from '@sanity/icons/Cog'
import {HomeIcon} from '@sanity/icons/Home'
import {RocketIcon} from '@sanity/icons/Rocket'

const singleton = (S: Parameters<StructureResolver>[0], type: string, title: string, icon: any) =>
  S.listItem().title(title).icon(icon).id(type).child(S.document().schemaType(type).documentId(type).title(title))

// A session counts as upcoming until the end of its day.
const UPCOMING = 'dateTime(date + "T23:59:59Z") >= now()'

/** Tryout sessions split into upcoming (next first) and past (latest first). */
const tryoutSessions = (S: Parameters<StructureResolver>[0]) =>
  S.listItem()
    .title('Tryout sessions')
    .icon(ClockIcon)
    .id('tryoutSessions')
    .child(
      S.list()
        .title('Tryout sessions')
        .items([
          S.listItem()
            .title('Upcoming')
            .icon(CalendarIcon)
            .id('upcoming')
            .child(
              S.documentList()
                .title('Upcoming sessions')
                .schemaType('tryoutSession')
                .filter(`_type == "tryoutSession" && ${UPCOMING}`)
                .defaultOrdering([{field: 'date', direction: 'asc'}]),
            ),
          S.listItem()
            .title('Past')
            .icon(ClockIcon)
            .id('past')
            .child(
              S.documentList()
                .title('Past sessions')
                .schemaType('tryoutSession')
                .filter(`_type == "tryoutSession" && !(${UPCOMING})`)
                .defaultOrdering([{field: 'date', direction: 'desc'}]),
            ),
        ]),
    )

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Legends Futbol')
    .items([
      singleton(S, 'homePage', 'Home page', HomeIcon),
      singleton(S, 'tryoutsPage', 'Tryouts page', RocketIcon),
      S.divider(),
      S.documentTypeListItem('article').title('News'),
      S.documentTypeListItem('fixture').title('Scores & fixtures'),
      tryoutSessions(S),
      S.documentTypeListItem('program').title('Programs'),
      S.documentTypeListItem('product').title('Shop products'),
      S.documentTypeListItem('faq').title('FAQs'),
      S.documentTypeListItem('partner').title('Sponsors & leagues'),
      S.divider(),
      singleton(S, 'siteSettings', 'Site settings', CogIcon),
    ])
