import { defineCliConfig } from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: 'dq8ba7j5',
    dataset: 'production',
  },

  deployment: {
    autoUpdates: true,
  },
})
