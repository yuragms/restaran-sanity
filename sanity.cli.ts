import { defineCliConfig } from 'sanity/cli'
import { projectId, dataset } from './sanity/env'

export default defineCliConfig({
  api: {
    projectId,
    dataset,
  },
  deployment: {
    appId: 'me5173ck0osly4czugqpgpk6',
  },
})
