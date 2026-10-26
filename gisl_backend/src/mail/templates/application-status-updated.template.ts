import { button, detailsTable, paragraph, renderLayout, textFooter } from './layout.js';
import type { EmailTemplate } from './template.types.js';

export type NotifiableStatus =
  | 'under_review'
  | 'approved'
  | 'rejected'
  | 'refunded'
  | 'cancelled';

export interface ApplicationStatusUpdatedData {
  fullName: string;
  reference: string;
  eventName: string;
  packageName: string;
  status: NotifiableStatus;
  note: string | null;
  eventUrl: string;
}

interface StatusCopy {
  subject: string;
  title: string;
  label: string;
  body: (d: ApplicationStatusUpdatedData) => string[];
  cta?: string;
}

const STATUS_COPY: Record<NotifiableStatus, StatusCopy> = {
  under_review: {
    subject: 'Your application is under review',
    title: 'Your application is under review',
    label: 'Under review',
    body: (d) => [
      `Our selection team has started reviewing your application for the ${d.eventName}.`,
      'There is nothing you need to do right now. We will contact you as soon as a decision has been made.',
    ],
  },
  approved: {
    subject: 'Congratulations – your application has been approved',
    title: 'Congratulations, you have been selected!',
    label: 'Approved',
    body: (d) => [
      `We are delighted to let you know that your application for the ${d.eventName} has been approved.`,
      'Our team will be in touch shortly with next steps, including your official invitation and programme details.',
    ],
    cta: 'View event details',
  },
  rejected: {
    subject: 'Update on your application',
    title: 'Update on your application',
    label: 'Not selected',
    body: (d) => [
      `Thank you for your interest in the ${d.eventName}. After careful review, we are unable to offer you a place this time.`,
      'We received many strong applications and encourage you to apply for our future programmes.',
    ],
  },
  refunded: {
    subject: 'Your payment has been refunded',
    title: 'Your payment has been refunded',
    label: 'Refunded',
    body: () => [
      'Your payment has been refunded to your original payment method.',
      'Depending on your bank, it can take 5–10 business days for the refund to appear on your statement.',
    ],
  },
  cancelled: {
    subject: 'Your application has been cancelled',
    title: 'Your application has been cancelled',
    label: 'Cancelled',
    body: (d) => [
      `Your application for the ${d.eventName} has been cancelled.`,
      'If you believe this is a mistake, please reply to this email.',
    ],
  },
};

export const applicationStatusUpdatedTemplate: EmailTemplate<ApplicationStatusUpdatedData> = {
  subject: (d) => `${STATUS_COPY[d.status].subject} – ${d.eventName} (${d.reference})`,

  html: (d) => {
    const copy = STATUS_COPY[d.status];
    return renderLayout(
      {
        title: copy.title,
        preheader: `${copy.label}: ${d.eventName} (${d.reference})`,
        content: [
          paragraph(`Dear ${d.fullName},`),
          ...copy.body(d).map(paragraph),
          detailsTable([
            ['Application reference', d.reference],
            ['Event', d.eventName],
            ['Package', d.packageName],
            ['Status', copy.label],
          ]),
          d.note ? paragraph(`Message from our team: ${d.note}`) : '',
          copy.cta ? button(copy.cta, d.eventUrl) : '',
        ].join(''),
      },
      d,
    );
  },

  text: (d) => {
    const copy = STATUS_COPY[d.status];
    return (
      [
        `Dear ${d.fullName},`,
        '',
        ...copy.body(d),
        '',
        `Application reference: ${d.reference}`,
        `Event: ${d.eventName}`,
        `Package: ${d.packageName}`,
        `Status: ${copy.label}`,
        ...(d.note ? ['', `Message from our team: ${d.note}`] : []),
        ...(copy.cta ? ['', `Event details: ${d.eventUrl}`] : []),
      ].join('\n') + textFooter(d)
    );
  },
};

export const isNotifiableStatus = (status: string): status is NotifiableStatus =>
  status in STATUS_COPY;
