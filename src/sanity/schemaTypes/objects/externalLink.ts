import { defineField, defineType } from 'sanity';
import { httpUrl, legacyIdField } from '../shared';

export const externalLink = defineType({
  name: 'externalLink',
  title: 'External link',
  type: 'object',
  fields: [
    defineField({
      name: 'label',
      title: 'Label',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'url',
      title: 'URL',
      type: 'url',
      validation: (rule) => httpUrl(rule).required(),
    }),
    defineField({
      name: 'kind',
      title: 'Link type',
      type: 'string',
      options: {
        list: [
          { title: 'Repository', value: 'Repository' },
          { title: 'Live', value: 'Live' },
          { title: 'Demo', value: 'Demo' },
          { title: 'Documentation', value: 'Documentation' },
          { title: 'Other', value: 'Other' },
        ],
        layout: 'dropdown',
      },
    }),
    legacyIdField(),
  ],
  preview: {
    select: { title: 'label', subtitle: 'url' },
  },
});
