import { defineField, defineType } from 'sanity';
import { httpUrl, legacyIdField, orderField } from '../shared';

export const certification = defineType({
  name: 'certification',
  title: 'Certification',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'issuer',
      title: 'Issuer',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'year',
      title: 'Year',
      type: 'string',
      description: 'Displayed year, for example "2026".',
    }),
    defineField({
      name: 'detail',
      title: 'Detail',
      type: 'text',
      rows: 3,
      description: 'Optional detail line, such as course code or hours.',
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          { title: 'Red Hat', value: 'Red Hat' },
          { title: 'AWS Academy', value: 'AWS Academy' },
          { title: 'Other Credentials', value: 'Other Credentials' },
        ],
        layout: 'dropdown',
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'credentialUrl',
      title: 'Credential URL',
      type: 'url',
      description: 'Optional verification or credential URL. Only add a URL that actually exists.',
      validation: httpUrl,
    }),
    defineField({
      name: 'verificationStatus',
      title: 'Verification status',
      type: 'string',
      description: 'Track whether the credential has been verified. Do not mark as Verified without evidence.',
      options: {
        list: [
          { title: 'Not provided', value: 'Not provided' },
          { title: 'Pending verification', value: 'Pending verification' },
          { title: 'Verified', value: 'Verified' },
          { title: 'Unverified', value: 'Unverified' },
        ],
        layout: 'dropdown',
      },
      initialValue: 'Not provided',
      validation: (rule) => rule.required(),
    }),
    orderField(),
    legacyIdField(),
  ],
  preview: {
    select: { title: 'title', subtitle: 'issuer' },
  },
});
