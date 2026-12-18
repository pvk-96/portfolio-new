import { defineField, defineType } from 'sanity';
import { legacyIdField } from '../shared';

export const stat = defineType({
  name: 'stat',
  title: 'Statistic',
  type: 'object',
  fields: [
    defineField({
      name: 'number',
      title: 'Number / value',
      type: 'string',
      description: 'Displayed value, for example "4", "10+", "8th" or "∞".',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'label',
      title: 'Label',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    legacyIdField(),
  ],
  preview: {
    select: { title: 'number', subtitle: 'label' },
  },
});
