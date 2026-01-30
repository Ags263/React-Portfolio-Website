import { createClient } from '@sanity/client';

export const client = createClient({
  projectId: 'YOUR_PROJECT_ID',
  dataset: 'production',
  useCdn: false,
  apiVersion: '2025-08-19',
  token: 'YOUR_SANITY_WRITE_TOKEN', // For saving comments/likes
});
