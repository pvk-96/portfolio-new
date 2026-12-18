import { defineField, defineType } from 'sanity';
import { httpUrl, imageWithAlt, legacyIdField, orderField } from '../shared';

export const event = defineType({
  name: 'event',
  title: 'Event',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      description: 'Stable identifier for the event, if a URL-friendly key is needed.',
      options: { source: 'name', maxLength: 96 },
    }),
    defineField({
      name: 'role',
      title: 'Role',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'venue',
      title: 'Venue',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'dates',
      title: 'Dates',
      type: 'string',
      description: 'Free-text event dates as displayed, for example "20–21 September 2025".',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'format',
      title: 'Format',
      type: 'string',
      description: 'For example "24-hour hackathon" or "24-hour offline software hackathon".',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'status',
      title: 'Status',
      type: 'string',
      options: {
        list: [
          { title: 'Completed', value: 'Completed' },
          { title: 'Upcoming', value: 'Upcoming' },
        ],
        layout: 'dropdown',
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'link',
      title: 'Event link',
      type: 'url',
      validation: httpUrl,
    }),
    imageWithAlt('image', 'Event image', 'Optional image shown on the event card.'),
    orderField(),
    legacyIdField(),
  ],
  preview: {
    select: { title: 'name', subtitle: 'dates' },
  },
});
