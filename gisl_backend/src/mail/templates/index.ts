import {
  applicationReceivedTemplate,
  type ApplicationReceivedData,
} from './application-received.template.js';
import {
  applicationStatusUpdatedTemplate,
  type ApplicationStatusUpdatedData,
} from './application-status-updated.template.js';
import type { EmailTemplate } from './template.types.js';

export interface TemplateDataMap {
  'application-received': ApplicationReceivedData;
  'application-status-updated': ApplicationStatusUpdatedData;
}

export type TemplateName = keyof TemplateDataMap;

export const TEMPLATES: { [K in TemplateName]: EmailTemplate<TemplateDataMap[K]> } = {
  'application-received': applicationReceivedTemplate,
  'application-status-updated': applicationStatusUpdatedTemplate,
};

export const isTemplateName = (name: string): name is TemplateName => name in TEMPLATES;

export type { CommonTemplateData, EmailTemplate, RenderedEmail } from './template.types.js';
export { isNotifiableStatus, type NotifiableStatus } from './application-status-updated.template.js';
