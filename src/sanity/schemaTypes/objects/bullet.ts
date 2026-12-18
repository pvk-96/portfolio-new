import { defineField, defineType } from 'sanity';
import { legacyIdField, orderField } from '../shared';

export const bullet = defineType({
  name: 'bullet',
  title: 'Bullet',
  type: 'object',
  fields: [
    defineField({
      name: 'text',
      title: 'Text',
      type: 'text',
      rows: 3,
      validation: (rule) => rule.required(),
    }),
    orderField(),
    legacyIdField(),
  ],
  preview: {
    select: { title: 'text' },
  },
});
