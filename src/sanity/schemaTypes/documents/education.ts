import { defineField, defineType } from 'sanity';
import { legacyIdField, orderField } from '../shared';

export const education = defineType({
  name: 'education',
  title: 'Education',
  type: 'document',
  fields: [
    defineField({
      name: 'degree',
      title: 'Degree / qualification',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'institution',
      title: 'Institution',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'location',
      title: 'Location',
      type: 'string',
    }),
    defineField({
      name: 'period',
      title: 'Period',
      type: 'string',
      description: 'Free-text period as displayed, for example "2023 – Present".',
    }),
    defineField({
      name: 'detail',
      title: 'Detail',
      type: 'string',
      description: 'Optional detail line, for example "Eighth semester".',
    }),
    orderField(),
    legacyIdField(),
  ],
  preview: {
    select: { title: 'degree', subtitle: 'institution' },
  },
});
