import {
  button,
  detailsTable,
  escapeHtml,
  paragraph,
  paragraphHtml,
  renderLayout,
  textFooter,
} from './layout.js';
import type { EmailTemplate } from './template.types.js';

export interface ContactEnquiryReceivedData {
  fullName: string;
  email: string;
  subject: string;
  reference: string;
  country: string;
  submittedAt: string;
  websiteUrl: string;
}

export const contactEnquiryReceivedTemplate: EmailTemplate<ContactEnquiryReceivedData> = {
  subject: (d) => `Enquiry received – ${d.subject} (${d.reference})`,

  html: (d) =>
    renderLayout(
      {
        title: 'Thank you for contacting us',
        preheader: `We have received your enquiry regarding ${d.subject}. Reference ${d.reference}.`,
        content: [
          `<div style="margin-bottom:18px;">
            <span style="display:inline-block;padding:5px 14px;background:#E6EEFC;color:#1E4FB8;font-size:12px;font-weight:700;border-radius:20px;letter-spacing:0.5px;text-transform:uppercase;">
              Enquiry Acknowledged
            </span>
          </div>`,
          `<p style="margin:0 0 16px;color:#0B1F44;font-size:16px;font-weight:600;line-height:24px;">Dear ${escapeHtml(d.fullName)},</p>`,
          paragraphHtml(
            `Thank you for reaching out to the Global Institute for Sustainable Leadership (GISL). We have received your enquiry regarding <strong style="color:#0B1F44;font-weight:700;">${escapeHtml(d.subject)}</strong> and our team is currently reviewing your message.`,
          ),
          detailsTable([
            ['Enquiry reference', d.reference],
            ['Subject / Topic', d.subject],
            ['Full name', d.fullName],
            ['Email address', d.email],
            ['Country', d.country],
            ['Date received', d.submittedAt],
          ]),
          `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:20px 0 24px;background:#F4F6FA;border-left:4px solid #FFC107;border-radius:4px 10px 10px 4px;padding:16px 20px;">
            <tr>
              <td>
                <p style="margin:0 0 6px;color:#0B1F44;font-size:14px;font-weight:700;letter-spacing:0.3px;">What to expect next</p>
                <p style="margin:0;color:#4B5563;font-size:14px;line-height:22px;">
                  Our team typically reviews and responds to enquiries within <strong>1 to 2 business days</strong>. If your request is time-sensitive or you have additional details to provide, please reply directly to this email or reach us at <a href="mailto:${escapeHtml(d.supportEmail)}" style="color:#1E4FB8;font-weight:600;text-decoration:none;">${escapeHtml(d.supportEmail)}</a>.
                </p>
              </td>
            </tr>
          </table>`,
          paragraph(
            `Please retain your enquiry reference (${d.reference}) for any future correspondence regarding this request.`,
          ),
          button('Visit GISL Website', d.websiteUrl),
        ].join(''),
      },
      d,
    ),

  text: (d) =>
    [
      `Dear ${d.fullName},`,
      '',
      `Thank you for reaching out to the Global Institute for Sustainable Leadership (GISL). We have received your enquiry regarding "${d.subject}" and our team is currently reviewing your message.`,
      '',
      `Enquiry reference: ${d.reference}`,
      `Subject / Topic: ${d.subject}`,
      `Full name: ${d.fullName}`,
      `Email address: ${d.email}`,
      `Country: ${d.country}`,
      `Date received: ${d.submittedAt}`,
      '',
      'What to expect next:',
      'Our team typically reviews and responds to enquiries within 1 to 2 business days. If your request is time-sensitive, please reply directly to this email.',
      '',
      `Please retain your enquiry reference (${d.reference}) for future correspondence.`,
      '',
      `Website: ${d.websiteUrl}`,
    ].join('\n') + textFooter(d),
};
