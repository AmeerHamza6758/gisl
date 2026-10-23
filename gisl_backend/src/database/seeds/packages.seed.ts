import { DataSource, DeepPartial } from 'typeorm';
import {
  EventPackageEntity,
  PackageIconType,
} from '../../packages/entities/event-package.entity.js';

const EVENT_SLUG = 'wsf-2027';

/** The four WSF 2027 participation categories, as previously hardcoded on the website */
const PACKAGES: DeepPartial<EventPackageEntity>[] = [
  {
    slug: 'fully-funded',
    name: 'Apply for Consideration as a Fully Funded Participant',
    shortName: 'Fully Funded',
    badge: 'FULLY FUNDED',
    subBadge: 'Limited places',
    price: 1849,
    priceNote: 'Application fee',
    notice:
      'Fully funded places are limited and awarded through the official selection process. Specific funding inclusions will be communicated to selected participants.',
    iconType: PackageIconType.AWARD,
    isFeatured: true,
    order: 0,
    features: [
      'World Sustainability Forum access',
      'Travel support according to the awarded funding package',
      'Accommodation according to the official programme',
      'Meals included in the official agenda',
      'Visa guidance and assistance',
      'Official Forum invitation letter',
      'Forum toolkit and merchandise',
      'Certificate of participation',
      'Opportunities for selected participants to contribute to Forum discussions',
      'International networking opportunities',
      'Cultural and learning activities',
      'Opportunities to connect with sustainability leaders and organizations',
    ],
  },
  {
    slug: 'forum-delegate',
    name: 'Secure Your Place as a Forum Delegate',
    shortName: 'Direct Entrance',
    badge: 'DIRECT ENTRANCE',
    price: 60000,
    iconType: PackageIconType.TICKET,
    order: 1,
    features: [
      'World Sustainability Forum access',
      'Accommodation according to the official programme',
      'Meals included in the event agenda',
      'Forum toolkit and merchandise',
      'Opportunities to participate in discussions',
      'Certificate of participation',
      'Official invitation letter',
      'Networking opportunities',
      'Cultural and learning activities',
      "Access to the Forum's international community",
    ],
  },
  {
    slug: 'forum-access',
    name: 'Participate in the World Sustainability Forum',
    shortName: 'Forum Access',
    badge: 'FORUM ACCESS',
    price: 19900,
    iconType: PackageIconType.PRESENTATION,
    order: 2,
    features: [
      'World Sustainability Forum access',
      'Visa guidance and assistance',
      'Forum toolkit and merchandise',
      'Participation in Forum sessions',
      'Opportunities to contribute to selected discussions',
      'Certificate of participation',
      'Official invitation letter',
      'Networking opportunities',
      'Cultural and learning activities',
    ],
  },
  {
    slug: 'invitation-letter',
    name: 'Get invitation letter',
    shortName: 'Invitation Letter',
    badge: 'INVITATION LETTER',
    price: 9900,
    iconType: PackageIconType.MAIL,
    order: 3,
    features: [
      'Visa Support & Official Invitation Letter',
      'Visa Documentation Checklist & Guidance',
      'Processing in 24–48 hours',
      'Opportunity to Attend WSF 2027',
    ],
  },
];

/** Inserts missing packages only; never overwrites changes made in the admin panel. */
export async function seedPackages(dataSource: DataSource): Promise<void> {
  const repository = dataSource.getRepository(EventPackageEntity);

  for (const data of PACKAGES) {
    const exists = await repository.exists({ where: { eventSlug: EVENT_SLUG, slug: data.slug } });
    if (exists) {
      console.log(`Package "${data.slug}" already exists, skipped`);
      continue;
    }
    await repository.save(repository.create({ ...data, eventSlug: EVENT_SLUG }));
    console.log(`Package "${data.slug}" created`);
  }
}
