import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes, SINGLETON_TYPES} from './schemaTypes'
import {structure} from './structure'
import {CrestIcon, StudioLayout, theme} from './theme'

const projectId = process.env.SANITY_STUDIO_PROJECT_ID!
const dataset = process.env.SANITY_STUDIO_DATASET || 'production'

export default defineConfig({
  name: 'default',
  title: 'Legends Futbol Academy',
  icon: CrestIcon,
  theme,
  studio: {components: {layout: StudioLayout}},
  projectId,
  dataset,
  plugins: [structureTool({structure}), visionTool()],
  schema: {
    types: schemaTypes,
    // Singletons can't be created from "New document"
    templates: (templates) => templates.filter(({schemaType}) => !SINGLETON_TYPES.includes(schemaType)),
  },
  document: {
    // Singletons can't be duplicated or deleted
    actions: (input, {schemaType}) =>
      SINGLETON_TYPES.includes(schemaType)
        ? input.filter(({action}) => action && ['publish', 'discardChanges', 'restore'].includes(action))
        : input,
  },
})
