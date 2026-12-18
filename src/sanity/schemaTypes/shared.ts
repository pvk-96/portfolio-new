import { defineField } from 'sanity';
import type { UrlRule } from 'sanity';

/** Restrict URL fields to absolute HTTP/HTTPS URLs. */
export const httpUrl = (rule: UrlRule) =>
  rule
    .uri({ scheme: ['http', 'https'], allowRelative: false })
    .error('Enter a valid HTTP or HTTPS URL.');

/** Hidden field used to trace Sanity documents back to legacy records. */
export const legacyIdField = () =>
  defineField({
    name: 'legacyId',
    title: 'Legacy ID',
    type: 'string',
    hidden: true,
    description: 'Identifier from the previous content source, kept for migration traceability.',
  });

/** Ordering value for documents and reusable ordered objects. */
export const orderField = () =>
  defineField({
    name: 'order',
    title: 'Order',
    type: 'number',
    description: 'Position in the list (lower values appear first).',
    initialValue: 0,
    validation: (rule) => rule.required().integer().min(0),
  });

/** Image field with a required alt-text child field. */
export const imageWithAlt = (name: string, title: string, description?: string) =>
  defineField({
    name,
    title,
    type: 'image',
    description,
    options: { hotspot: true },
    fields: [
      defineField({
        name: 'alt',
        title: 'Alt text',
        type: 'string',
        description: 'Describe the image for screen readers. Required whenever an image is set.',
        validation: (rule) => rule.required().error('Alt text is required when an image is set.'),
      }),
    ],
    validation: (rule) =>
      rule.custom((value) => {
        if (!value || typeof value !== 'object') return true;
        const image = value as { asset?: unknown; alt?: unknown };
        if (!image.asset) return true;
        return typeof image.alt === 'string' && image.alt.trim()
          ? true
          : 'Alt text is required when an image is set.';
      }),
  });
