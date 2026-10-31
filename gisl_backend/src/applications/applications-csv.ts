import { ApplicationEntity } from './entities/application.entity.js';

interface CsvColumn {
  header: string;
  value: (a: ApplicationEntity) => string | number;
  untrusted?: boolean;
}

const COLUMNS: CsvColumn[] = [
  { header: 'Reference', value: (a) => a.reference },
  { header: 'Event', value: (a) => a.event?.slug ?? a.event?.name ?? a.eventSlug ?? '' },
  { header: 'Submitted', value: (a) => a.createdAt.toISOString() },
  { header: 'Full name', value: (a) => a.fullName, untrusted: true },
  { header: 'Email', value: (a) => a.email, untrusted: true },
  { header: 'Phone', value: (a) => a.phoneNumber ?? '' },
  { header: 'Country', value: (a) => a.countryCode },
  { header: 'Date of birth', value: (a) => a.dateOfBirth },
  { header: 'Education or job', value: (a) => a.educationOrJob, untrusted: true },
  { header: 'Organization', value: (a) => a.organization, untrusted: true },
  { header: 'Package', value: (a) => a.package?.badge ?? '' },
  { header: 'Amount', value: (a) => (a.amount / 100).toFixed(2) },
  { header: 'Currency', value: (a) => a.currency },
  { header: 'Payment status', value: (a) => a.paymentStatus },
  { header: 'Paid at', value: (a) => a.paidAt?.toISOString() ?? '' },
  { header: 'Status', value: (a) => a.status },
  { header: 'Referral source', value: (a) => a.referralSource },
  { header: 'Resume link', value: (a) => a.resumeLink ?? '', untrusted: true },
  { header: 'Consents', value: (a) => (a.consents ? 'Yes' : 'No') },
  { header: 'Motivation', value: (a) => a.motivation, untrusted: true },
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
