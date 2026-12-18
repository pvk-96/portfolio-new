import { defineArrayMember, defineField, defineType } from 'sanity';
import { legacyIdField, orderField } from '../shared';

export const experience = defineType({
  name: 'experience',
  title: 'Experience',
  type: 'document',
  fields: [
    defineField({
      name: 'role',
      title: 'Role',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'company',
      title: 'Company / organisation',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'period',
      title: 'Period',
      type: 'string',
      description: 'Free-text date range as displayed, for example "Sep 2025 – Oct 2025".',
    }),
    defineField({
      name: 'remote',
      title: 'Remote',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'bullets',
      title: 'Bullets',
      type: 'array',
      of: [defineArrayMember({ type: 'bullet' })],
      validation: (rule) => rule.required().min(1),
    }),
    orderField(),
    legacyIdField(),
  ],
  preview: {
    select: { title: 'role', subtitle: 'company' },
  },
});
