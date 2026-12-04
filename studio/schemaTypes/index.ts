import {accessibleImage} from './objects/accessible-image'
import {blockContent} from './objects/block-content'
import {link} from './objects/link'
import {sectionHeading} from './objects/section-heading'
import {seo} from './objects/seo'
import {article} from './documents/article'
import {faq} from './documents/faq'
import {fixture} from './documents/fixture'
import {partner} from './documents/partner'
import {product} from './documents/product'
import {program} from './documents/program'
import {tryoutSession} from './documents/tryout-session'
import {homePage} from './singletons/home-page'
import {siteSettings} from './singletons/site-settings'
import {tryoutsPage} from './singletons/tryouts-page'

export const SINGLETON_TYPES = ['siteSettings', 'homePage', 'tryoutsPage']

export const schemaTypes = [
  // objects
  accessibleImage,
  blockContent,
  link,
  sectionHeading,
  seo,
  // singletons
  siteSettings,
  homePage,
  tryoutsPage,
  // documents
  article,
  program,
  tryoutSession,
  fixture,
  product,
  faq,
  partner,
]
