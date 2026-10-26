export interface CommonTemplateData {
  supportEmail: string;
  websiteUrl: string;
  year: number;
}

export interface RenderedEmail {
  subject: string;
  html: string;
  text: string;
}

export interface EmailTemplate<TData> {
  subject(data: TData & CommonTemplateData): string;
  html(data: TData & CommonTemplateData): string;
  text(data: TData & CommonTemplateData): string;
}
