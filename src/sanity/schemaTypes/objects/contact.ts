import { defineField, defineType } from 'sanity';
import { httpUrl, legacyIdField } from '../shared';

export const contact = defineType({
  name: 'contact',
  title: 'Contact information',
  type: 'object',
  fields: [
    defineField({
      name: 'copy',
      title: 'Intro copy',
      type: 'text',
      rows: 4,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'email',
      title: 'Email',
      type: 'string',
      validation: (rule) => rule.required().email(),
    }),
    defineField({
      name: 'phone',
      title: 'Phone',
      type: 'string',
      description: 'Optional display phone number.',
    }),
    defineField({
      name: 'location',
      title: 'Location',
      type: 'string',
    }),
    defineField({
      name: 'formspree',
      title: 'Formspree endpoint',
      type: 'url',
      validation: (rule) => httpUrl(rule).required(),
    }),
    legacyIdField(),
  ],
});
