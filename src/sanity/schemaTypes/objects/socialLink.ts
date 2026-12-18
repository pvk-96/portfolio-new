import { defineField, defineType } from 'sanity';
import { httpUrl, legacyIdField, orderField } from '../shared';

export const socialLink = defineType({
  name: 'socialLink',
  title: 'Social link',
  type: 'object',
  fields: [
    defineField({
      name: 'platform',
      title: 'Platform',
      type: 'string',
      options: {
        list: [
          { title: 'GitHub', value: 'GitHub' },
          { title: 'LinkedIn', value: 'LinkedIn' },
          { title: 'X', value: 'X' },
          { title: 'Instagram', value: 'Instagram' },
          { title: 'YouTube', value: 'YouTube' },
          { title: 'Website', value: 'Website' },
          { title: 'Other', value: 'Other' },
        ],
        layout: 'dropdown',
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'label',
      title: 'Display label',
      type: 'string',
      description: 'Optional override for the displayed label.',
    }),
    defineField({
      name: 'url',
      title: 'URL',
      type: 'url',
      validation: (rule) => httpUrl(rule).required(),
    }),
    orderField(),
    legacyIdField(),
  ],
  preview: {
    select: { title: 'platform', subtitle: 'url' },
  },
});
