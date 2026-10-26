import { button, detailsTable, paragraph, renderLayout, textFooter } from './layout.js';
import type { EmailTemplate } from './template.types.js';

export interface ApplicationReceivedData {
  fullName: string;
  reference: string;
  eventName: string;
  packageName: string;
  amount: string;
  paidAt: string;
  resultsNotice: string | null;
  eventUrl: string;
}

export const applicationReceivedTemplate: EmailTemplate<ApplicationReceivedData> = {
  subject: (d) => `Application received – ${d.eventName} (${d.reference})`,

  html: (d) =>
    renderLayout(
      {
        title: 'Your application has been received',
        preheader: `Payment confirmed for ${d.eventName}. Reference ${d.reference}.`,
        content: [
          paragraph(`Dear ${d.fullName},`),
          paragraph(
            `Thank you for applying to the ${d.eventName}. Your payment was successful and your application is now with our selection team.`,
          ),
          detailsTable([
            ['Application reference', d.reference],
            ['Event', d.eventName],
            ['Package', d.packageName],
            ['Amount paid', d.amount],
            ['Payment date', d.paidAt],
          ]),
          paragraph(
            d.resultsNotice ??
              'We will email you as soon as a decision has been made on your application.',
          ),
          paragraph('Please keep your application reference for any questions you may have.'),
          button('View event details', d.eventUrl),
        ].join(''),
      },
      d,
    ),

  text: (d) =>
    [
      `Dear ${d.fullName},`,
      '',
      `Thank you for applying to the ${d.eventName}. Your payment was successful and your application is now with our selection team.`,
      '',
      `Application reference: ${d.reference}`,
      `Event: ${d.eventName}`,
      `Package: ${d.packageName}`,
      `Amount paid: ${d.amount}`,
      `Payment date: ${d.paidAt}`,
      '',
      d.resultsNotice ?? 'We will email you as soon as a decision has been made on your application.',
      '',
      `Event details: ${d.eventUrl}`,
    ].join('\n') + textFooter(d),
};
