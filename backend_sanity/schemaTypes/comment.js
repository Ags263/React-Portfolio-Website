import {defineField, defineType} from 'sanity';

export default defineType({
  name: 'comment',
  title: 'Comment',
  type: 'document',
  fields: [
    defineField({ 
      name: 'post', 
      title: 'Post', 
      type: 'reference', 
      to: [{type: 'blog'}], 
      validation: r => r.required() 
    }),
    defineField({ 
      name: 'name', 
      title: 'Name', 
      type: 'string', 
      validation: r => r.required() 
    }),
    defineField({ 
      name: 'text', 
      title: 'Comment', 
      type: 'text', 
      rows: 3, 
      validation: r => r.required() 
    }),
    defineField({
      name: 'parentComment',
      title: 'Parent Comment (for replies)',
      type: 'reference',
      to: [{type: 'comment'}],
      description: 'If this is a reply to another comment, reference it here'
    }),
    defineField({
      name: 'likes',
      title: 'Likes',
      type: 'number',
      initialValue: 0,
      readOnly: true
    }),
  ],
  preview: {
    select: {
      title: 'name', 
      subtitle: 'text',
      postTitle: 'post.title'
    },
    prepare({title, subtitle, postTitle}) {
      return {
        title: title || 'Anonymous',
        subtitle: `${subtitle?.substring(0, 50)}... ${postTitle ? `(on ${postTitle})` : ''}`
      }
    }
  }
});
