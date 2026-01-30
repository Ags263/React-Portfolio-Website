export default {
  name: 'experiences',
  title: 'Experiences',
  type: 'document',
  fields: [
    {
      name: 'company',
      title: 'Company Name',
      type: 'string',
      validation: Rule => Rule.required(),
    },
    {
      name: 'role',
      title: 'Role / Position',
      type: 'string',
      validation: Rule => Rule.required(),
    },
    {
      name: 'location',
      title: 'Location',
      type: 'string',
    },
    {
      name: 'duration',
      title: 'Duration',
      type: 'string',
      description: 'e.g. Jan 2023 – Present',
    },
    {
      name: 'type',
      title: 'Employment Type',
      type: 'string',
      options: {
        list: [
          { title: 'Full Time', value: 'full-time' },
          { title: 'Part Time', value: 'part-time' },
          { title: 'Internship', value: 'internship' },
          { title: 'Freelance', value: 'freelance' },
        ],
      },
    },
    {
      name: 'startDate',
      title: 'Start Date',
      type: 'date',
      validation: Rule => Rule.required(),
    },
    {
      name: 'isCurrent',
      title: 'Currently Working Here?',
      type: 'boolean',
      initialValue: false,
    },
    {
      name: 'story',
      title: 'Story / Description',
      type: 'text',
      rows: 4,
    },
    {
      name: 'achievements',
      title: 'Achievements',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'Key achievements or impact',
    },
    {
      name: 'skills',
      title: 'Skills Used',
      type: 'array',
      of: [{ type: 'string' }],
    },
    {
      name: 'lessonLearned',
      title: 'Lesson Learned',
      type: 'text',
      rows: 3,
    },
    {
      name: 'favoriteMemory',
      title: 'Favorite Memory',
      type: 'text',
      rows: 3,
    },
    {
      name: 'color',
      title: 'Theme Color',
      type: 'string',
      description: 'Hex color code (e.g. #3b82f6)',
    },
  ],
  orderings: [
    {
      title: 'Start Date (Newest First)',
      name: 'startDateDesc',
      by: [{ field: 'startDate', direction: 'desc' }],
    },
  ],
};
