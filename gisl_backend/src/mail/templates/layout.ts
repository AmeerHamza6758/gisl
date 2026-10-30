import type { CommonTemplateData } from './template.types.js';

const BRAND = {
  navy: '#0B1F44',
  blue: '#1E4FB8',
  yellow: '#FFC107',
  text: '#1A1A1A',
  muted: '#6B7280',
  surface: '#F4F6FA',
  border: '#E6EEFC',
};

export function escapeHtml(value: unknown): string {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function detailsTable(rows: [label: string, value: string][]): string {
  const body = rows
    .map(
      ([label, value]) => `
        <tr>
          <td style="padding:8px 0;color:${BRAND.muted};font-size:14px;width:45%;">${escapeHtml(label)}</td>
          <td style="padding:8px 0;color:${BRAND.navy};font-size:14px;font-weight:600;">${escapeHtml(value)}</td>
        </tr>`,
    )
    .join('');
  return `
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0"
      style="background:${BRAND.surface};border:1px solid ${BRAND.border};border-radius:12px;padding:8px 20px;margin:24px 0;">
      ${body}
    </table>`;
}

export function button(label: string, href: string): string {
  return `
    <table role="presentation" cellpadding="0" cellspacing="0" style="margin:8px 0 24px;">
      <tr>
        <td style="background:${BRAND.yellow};border-radius:12px;">
          <a href="${escapeHtml(href)}" target="_blank"
            style="display:inline-block;padding:14px 28px;color:${BRAND.navy};font-size:15px;font-weight:600;text-decoration:none;">
            ${escapeHtml(label)}
          </a>
        </td>
      </tr>
    </table>`;
}

export function paragraph(text: string): string {
  return `<p style="margin:0 0 16px;color:${BRAND.text};font-size:15px;line-height:24px;">${escapeHtml(text)}</p>`;
}

export function paragraphHtml(html: string): string {
  return `<p style="margin:0 0 16px;color:${BRAND.text};font-size:15px;line-height:24px;">${html}</p>`;
}

export function renderLayout(
  { title, preheader, content }: { title: string; preheader: string; content: string },
  common: CommonTemplateData,
): string {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escapeHtml(title)}</title>
</head>
<body style="margin:0;padding:0;background:${BRAND.surface};font-family:Arial,Helvetica,sans-serif;">
  <span style="display:none;max-height:0;overflow:hidden;opacity:0;">${escapeHtml(preheader)}</span>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${BRAND.surface};padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:20px;overflow:hidden;">
          <tr>
            <td style="background:${BRAND.navy};padding:28px 32px;">
              <span style="color:#ffffff;font-size:20px;font-weight:700;letter-spacing:0.5px;">GISL</span>
              <span style="color:${BRAND.yellow};font-size:12px;display:block;margin-top:4px;letter-spacing:1px;text-transform:uppercase;">
                Global Institute for Sustainable Leadership
              </span>
            </td>
          </tr>
          <tr><td style="height:4px;background:${BRAND.yellow};"></td></tr>
          <tr>
            <td style="padding:32px;">
              <h1 style="margin:0 0 20px;color:${BRAND.navy};font-size:22px;line-height:30px;">${escapeHtml(title)}</h1>
              ${content}
            </td>
          </tr>
          <tr>
            <td style="padding:20px 32px 28px;border-top:1px solid ${BRAND.border};color:${BRAND.muted};font-size:12px;line-height:18px;">
              Questions? Reply to this email or contact
              <a href="mailto:${escapeHtml(common.supportEmail)}" style="color:${BRAND.blue};">${escapeHtml(common.supportEmail)}</a>.
              <br />© ${common.year} Global Institute for Sustainable Leadership ·
              <a href="${escapeHtml(common.websiteUrl)}" style="color:${BRAND.blue};">${escapeHtml(common.websiteUrl.replace(/^https?:\/\//, ''))}</a>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export function textFooter(common: CommonTemplateData): string {
  return `\n\n—\nQuestions? Contact ${common.supportEmail}\n© ${common.year} Global Institute for Sustainable Leadership · ${common.websiteUrl}`;
}
