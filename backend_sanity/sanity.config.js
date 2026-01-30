import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemaTypes'
import { deskTool } from 'sanity/desk'  // <-- Import deskTool
import {codeInput} from '@sanity/code-input'


export default defineConfig({
  name: 'default',
  title: 'My_Portfolio',

  projectId: 'dq8ba7j5',
  dataset: 'production',

  plugins: [structureTool(),deskTool,codeInput(),({
    structure: (S) =>
      S.list()
        .title('Content')
        .items([
          S.listItem()
            .title('Blog Posts')
            .child(
              S.documentTypeList('blogPost')
                .title('Blog Posts')
                .filter('_type == "blogPost"')
            ),
          S.listItem()
            .title('Comments')
            .child(
              S.documentTypeList('comment')
                .title('Comments')
                .filter('_type == "comment"')
            ),
          S.divider(),
          ...S.documentTypeListItems().filter(
            (listItem) => !['blogPost', 'comment'].includes(listItem.getId())
          )
        ])
  }), visionTool()],

  schema: {
    types: schemaTypes,
  },
})
