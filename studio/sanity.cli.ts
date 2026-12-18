import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: process.env.SANITY_STUDIO_PROJECT_ID,
    dataset: process.env.SANITY_STUDIO_DATASET || 'production',
  },
  // Deploys to https://legends-futbol.sanity.studio
  studioHost: 'legends-futbol',
  deployment: {appId: 'ox4qfmn4r22qsl48thd67gbf', autoUpdates: true},
})
