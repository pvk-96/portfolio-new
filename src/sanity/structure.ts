import { icons } from '@sanity/icons';
import type { StructureResolver } from 'sanity/structure';

const orderedList = (
  S: Parameters<StructureResolver>[0],
  typeName: string,
  title: string,
  icon: (typeof icons)[keyof typeof icons]
) =>
  S.listItem()
    .title(title)
    .icon(icon)
    .child(
      S.documentTypeList(typeName)
        .title(title)
        .defaultOrdering([{ field: 'order', direction: 'asc' }])
    );

export const structure: StructureResolver = (S) =>
  S.list()
    .id('content')
    .title('Content')
    .items([
      S.listItem().singleton('profile'),
      S.listItem().singleton('siteSettings'),
      S.divider(),
      orderedList(S, 'project', 'Projects', icons.case),
      orderedList(S, 'experience', 'Experience', icons.user),
      orderedList(S, 'learningExperience', 'Learning', icons.book),
      orderedList(S, 'certification', 'Certifications', icons['checkmark-circle']),
      orderedList(S, 'education', 'Education', icons.presentation),
      orderedList(S, 'skillGroup', 'Skills', icons.compose),
      orderedList(S, 'event', 'Events', icons.calendar),
      S.divider(),
      S.listItem()
        .title('Media')
        .icon(icons.images)
        .child(
          S.list()
            .id('media')
            .title('Media')
            .items([
              S.listItem()
                .title('Images')
                .child(S.documentTypeList('sanity.imageAsset').title('Images')),
              S.listItem()
                .title('Files')
                .child(S.documentTypeList('sanity.fileAsset').title('Files')),
            ])
        ),
    ]);
