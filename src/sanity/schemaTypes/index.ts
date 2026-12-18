import { bullet } from './objects/bullet';
import { contact } from './objects/contact';
import { externalLink } from './objects/externalLink';
import { seo } from './objects/seo';
import { socialLink } from './objects/socialLink';
import { stat } from './objects/stat';

import { certification } from './documents/certification';
import { education } from './documents/education';
import { event } from './documents/event';
import { experience } from './documents/experience';
import { learningExperience } from './documents/learningExperience';
import { profile } from './documents/profile';
import { project } from './documents/project';
import { siteSettings } from './documents/siteSettings';
import { skillGroup } from './documents/skillGroup';

export const schemaTypes = [
  // Reusable objects
  seo,
  stat,
  socialLink,
  contact,
  bullet,
  externalLink,
  // Singleton documents
  profile,
  siteSettings,
  // Ordered document collections
  project,
  experience,
  learningExperience,
  certification,
  education,
  skillGroup,
  event,
];
