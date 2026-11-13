import {
  ApplicationEntity,
  CONTRIBUTION_AREA_LABELS,
  FORUM_MODULE_LABELS,
} from './entities/application.entity.js';

interface CsvColumn {
  header: string;
  value: (a: ApplicationEntity) => string | number;
  untrusted?: boolean;
}

const GENDER_LABELS: Record<string, string> = {
  MALE: 'Male',
  FEMALE: 'Female',
  OTHER: 'Other',
  PREFER_NOT_TO_SAY: 'Prefer not to say',
};

const COLUMNS: CsvColumn[] = [
  { header: 'Reference', value: (a) => a.reference },
  { header: 'Event', value: (a) => a.event?.slug ?? a.event?.name ?? a.eventSlug ?? '' },
  { header: 'Submitted', value: (a) => a.createdAt.toISOString() },
  { header: 'First name', value: (a) => a.firstName ?? '', untrusted: true },
  { header: 'Last name', value: (a) => a.lastName ?? '', untrusted: true },
  { header: 'Email', value: (a) => a.email, untrusted: true },
  { header: 'Phone', value: (a) => a.phoneNumber ?? '' },
  { header: 'Date of birth', value: (a) => a.dateOfBirth },
  { header: 'Gender', value: (a) => (a.gender ? GENDER_LABELS[a.gender] : '') },
  { header: 'Nationality', value: (a) => a.nationalityCode ?? '' },
  { header: 'Residence country', value: (a) => a.countryCode },
  { header: 'Package', value: (a) => a.package?.badge ?? '' },
  { header: 'Amount', value: (a) => (a.amount / 100).toFixed(2) },
  { header: 'Currency', value: (a) => a.currency },
  { header: 'Payment status', value: (a) => a.paymentStatus },
  { header: 'Paid at', value: (a) => a.paidAt?.toISOString() ?? '' },
  { header: 'Status', value: (a) => a.status },
  { header: 'Consents', value: (a) => (a.consents ? 'Yes' : 'No') },
  { header: 'Forum module', value: (a) => (a.forumModule ? FORUM_MODULE_LABELS[a.forumModule] : '') },
  { header: 'Professional introduction', value: (a) => a.professionalIntro ?? '', untrusted: true },
  { header: 'Forum contribution', value: (a) => a.contributionPlan ?? '', untrusted: true },
  {
    header: 'Contribution areas',
    value: (a) => (a.contributionAreas ?? []).map((area) => CONTRIBUTION_AREA_LABELS[area]).join('; '),
  },
  { header: 'Other contribution', value: (a) => a.contributionOther ?? '', untrusted: true },
];

function escapeCell(value: string | number, untrusted = false): string {
  let text = String(value);
  if (untrusted && /^[=+\-@]/.test(text)) text = `'${text}`;
  return /[",\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

export function toApplicationsCsv(applications: ApplicationEntity[]): string {
  const header = COLUMNS.map((c) => c.header).join(',');
  const rows = applications.map((a) =>
    COLUMNS.map((c) => escapeCell(c.value(a), c.untrusted)).join(','),
  );
  return [header, ...rows].join('\r\n');
}
