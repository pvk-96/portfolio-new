import { defineField, defineType } from 'sanity';
import { legacyIdField, orderField } from '../shared';

export const skillGroup = defineType({
  name: 'skillGroup',
  title: 'Skill Group',
  type: 'document',
  fields: [
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'items',
      title: 'Skills',
      type: 'array',
      of: [{ type: 'string' }],
      options: { layout: 'tags' },
      validation: (rule) => rule.required().min(1),
    }),
    orderField(),
    legacyIdField(),
  ],
  preview: {
    select: { title: 'category' },
  },
});
