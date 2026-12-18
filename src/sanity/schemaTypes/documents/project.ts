import { defineArrayMember, defineField, defineType } from 'sanity';
import { httpUrl, legacyIdField, orderField } from '../shared';

export const project = defineType({
  name: 'project',
  title: 'Project',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      description: 'Stable identifier for the project, if a URL-friendly key is needed.',
      options: { source: 'title', maxLength: 96 },
    }),
    defineField({
      name: 'featured',
      title: 'Featured',
      type: 'boolean',
      description: 'Featured projects appear in the highlighted grid.',
      initialValue: false,
    }),
    defineField({
      name: 'status',
      title: 'Development status',
      type: 'string',
      options: {
        list: [
          { title: 'Ongoing', value: 'Ongoing' },
          { title: 'In Development', value: 'In Development' },
          { title: 'Completed', value: 'Completed' },
          { title: 'Maintenance', value: 'Maintenance' },
          { title: 'Archived', value: 'Archived' },
        ],
        layout: 'dropdown',
      },
    }),
    defineField({
      name: 'type',
      title: 'Project type',
      type: 'string',
      options: {
        list: [
          { title: 'Solo hobby project', value: 'Solo hobby project' },
          { title: 'Personal project', value: 'Personal project' },
          { title: 'Team project', value: 'Team project' },
          { title: 'Academic project', value: 'Academic project' },
          { title: 'Open-source project', value: 'Open-source project' },
          { title: 'Client project', value: 'Client project' },
          { title: 'Other', value: 'Other' },
        ],
        layout: 'dropdown',
      },
    }),
    defineField({
      name: 'developmentHistory',
      title: 'Development history',
      type: 'string',
      description: 'Free-text context such as "Approximately 2.5 years of development".',
    }),
    defineField({
      name: 'role',
      title: 'Role',
      type: 'string',
      description: 'Role on the project, for example "Independent project".',
    }),
    defineField({
      name: 'oneliner',
      title: 'One-liner',
      type: 'string',
      description: 'Short summary shown on cards.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 5,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'tech',
      title: 'Technology list',
      type: 'array',
      of: [{ type: 'string' }],
      options: { layout: 'tags' },
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: 'link',
      title: 'Primary link',
      type: 'url',
      description: 'Primary external link, for example GitHub or the live site.',
      validation: httpUrl,
    }),
    defineField({
      name: 'additionalLinks',
      title: 'Additional links',
      type: 'array',
      of: [defineArrayMember({ type: 'externalLink' })],
    }),
    orderField(),
    legacyIdField(),
  ],
  preview: {
    select: { title: 'title', subtitle: 'status' },
  },
});
