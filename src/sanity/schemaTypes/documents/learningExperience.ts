import { defineField, defineType } from 'sanity';
import { httpUrl, legacyIdField, orderField } from '../shared';

export const learningExperience = defineType({
  name: 'learningExperience',
  title: 'Learning Experience',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'provider',
      title: 'Provider',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          { title: 'Boot camp', value: 'Boot camp' },
          { title: 'Workshop', value: 'Workshop' },
          { title: 'Course', value: 'Course' },
          { title: 'Training', value: 'Training' },
          { title: 'Community', value: 'Community' },
          { title: 'AI / Artificial Intelligence Training', value: 'AI / Artificial Intelligence Training' },
        ],
        layout: 'dropdown',
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'year',
      title: 'Year',
      type: 'string',
      description: 'Displayed year or range, for example "2025" or "2025 – 2026".',
    }),
    defineField({
      name: 'duration',
      title: 'Duration',
      type: 'string',
      description: 'Optional free-text duration.',
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'link',
      title: 'Link',
      type: 'url',
      validation: httpUrl,
    }),
    defineField({
      name: 'achievement',
      title: 'Achievement',
      type: 'text',
      rows: 3,
      description: 'Optional achievement or completion summary.',
    }),
    defineField({
      name: 'status',
      title: 'Status',
      type: 'string',
      options: {
        list: [
          { title: 'Completed', value: 'Completed' },
          { title: 'In Progress', value: 'In Progress' },
          { title: 'Planned', value: 'Planned' },
        ],
        layout: 'dropdown',
      },
    }),
    defineField({
      name: 'courseCount',
      title: 'Course count',
      type: 'number',
      validation: (rule) => rule.integer().min(0),
    }),
    orderField(),
    legacyIdField(),
  ],
  preview: {
    select: { title: 'title', subtitle: 'provider' },
  },
});
