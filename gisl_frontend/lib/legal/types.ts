export type LegalBlock =
  | { type: "paragraph"; text: string }
  | { type: "note"; text: string }
  | { type: "list"; intro?: string; items: string[] }
  | { type: "schedule"; intro?: string; rows: { label: string; text: string }[] }
  | { type: "contact"; intro?: string; organization: string; email: string; subject?: string }
  | { type: "contactDetails" };

export interface LegalSection {
  id: string;
  title: string;
  blocks: LegalBlock[];
}

export interface LegalDocumentContent {
  title: string;
  subtitle: string;
  lastUpdated?: string;
  sections: LegalSection[];
  closing?: string[];
}

