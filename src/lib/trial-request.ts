// Validation and email text for the demo request form.
// Pure functions with no Cloudflare or Astro imports: the browser (DemoForm.astro) and the Pages Function
// (functions/api/prova.ts) use the same rules, and they can be tested with plain Node.

export type TrialLocale = 'it' | 'en';
export type FieldName = 'name' | 'company' | 'website' | 'email' | 'vat' | 'role' | 'source' | 'message' | 'privacy';
export type FieldError = 'required' | 'email' | 'website' | 'vat' | 'privacy';

export interface TrialRequest {
  locale: TrialLocale;
  name: string;
  company: string;
  website: string;
  email: string;
  /** Optional, normalised (upper case, no spaces or dots). */
  vat: string;
  role: string;
  source: string;
  message: string;
}

export type Parsed =
  | { kind: 'ok'; data: TrialRequest }
  | { kind: 'spam' }
  | { kind: 'invalid'; fields: string[]; errors: Partial<Record<FieldName, FieldError>> };

export const LIMITS: Record<Exclude<FieldName, 'privacy'>, number> = { name: 120, company: 160, website: 200, email: 200, vat: 20, role: 80, source: 80, message: 2000 };
export const REQUIRED: FieldName[] = ['name', 'company', 'website', 'email', 'privacy'];
const EMAIL = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,}$/;
// A domain with an optional scheme and path. People type "azienda.it", not a full address.
const WEBSITE = /^(https?:\/\/)?([a-z0-9-]+\.)+[a-z]{2,}(\/\S*)?$/i;

/** Upper case, without spaces, dots or hyphens. */
export const normaliseVat = (v: string): string => v.toUpperCase().replace(/[\s.\-]/g, '');

/**
 * VAT number, optional. Accepted: Italian partita IVA (11 digits, with or without "IT"),
 * or an EU VAT number with its two-letter country prefix (EL for Greece) followed by 2 to 13 letters or digits.
 * Only the format is checked, not whether the number exists.
 */
export function isValidVat(raw: string): boolean {
  const v = normaliseVat(raw);
  if (/^\d{11}$/.test(v)) return true;
  if (v.startsWith('IT')) return /^IT\d{11}$/.test(v);
  return /^(AT|BE|BG|CY|CZ|DE|DK|EE|EL|ES|FI|FR|HR|HU|IE|LT|LU|LV|MT|NL|PL|PT|RO|SE|SI|SK|XI)[0-9A-Z]{2,13}$/.test(v);
}

const clean = (v: unknown): string => (typeof v === 'string' ? v.replace(/\r\n?/g, '\n').trim() : '');
/** One line only: stops header injection in subject and reply-to. */
const oneLine = (v: string): string => v.replace(/[\r\n\t]+/g, ' ').trim();

/** The rule for one field. Used on blur and on submit in the browser, and by the Pages Function. */
export function checkField(name: FieldName, raw: unknown): FieldError | null {
  if (name === 'privacy') return clean(raw) === 'yes' ? null : 'privacy';
  const v = oneLine(clean(raw));
  if (!v) return REQUIRED.includes(name) ? 'required' : null;
  if (v.length > LIMITS[name]) return 'required';
  if (name === 'email' && !EMAIL.test(v)) return 'email';
  if (name === 'website' && !WEBSITE.test(v)) return 'website';
  if (name === 'vat' && !isValidVat(v)) return 'vat';
  return null;
}

export function parseTrialRequest(input: Record<string, unknown>): Parsed {
  // Honeypot: people never see this field. Anything in it means a bot.
  if (clean(input.fax) !== '') return { kind: 'spam' };

  const errors: Partial<Record<FieldName, FieldError>> = {};
  for (const name of ['name', 'company', 'website', 'email', 'vat', 'role', 'source', 'message', 'privacy'] as FieldName[]) {
    const e = checkField(name, input[name]);
    if (e) errors[name] = e;
  }
  if (clean(input.message).length > LIMITS.message) errors.message = 'required';
  const fields = Object.keys(errors);
  if (fields.length) return { kind: 'invalid', fields, errors };

  return {
    kind: 'ok',
    data: {
      locale: input.locale === 'en' ? 'en' : 'it',
      name: oneLine(clean(input.name)),
      company: oneLine(clean(input.company)),
      website: oneLine(clean(input.website)),
      email: oneLine(clean(input.email)),
      vat: clean(input.vat) ? normaliseVat(clean(input.vat)) : '',
      role: oneLine(clean(input.role)),
      source: oneLine(clean(input.source)),
      message: clean(input.message),
    },
  };
}

export interface OutgoingEmail {
  to: string;
  from: string;
  replyTo: string;
  subject: string;
  text: string;
}

export function buildEmail(data: TrialRequest, to: string, from: string, receivedAt = new Date()): OutgoingEmail {
  // Sign-off (3 Dec 2026), above the contact details. Kept in step with `signoff` in src/content/<locale>/site.ts.
  const signoff = data.locale === 'it' ? 'Misura. Capisci. Agisci.' : 'Measure. Understand. Act.';
  const it = data.locale === 'it';
  const none = it ? '(non indicato)' : '(not given)';
  const rows: [string, string][] = it
    ? [['Nome', data.name], ['Azienda', data.company], ['Sito web', data.website], ['Email', data.email], ['Partita IVA', data.vat || none], ['Ruolo', data.role || none], ['Come ci ha conosciuto', data.source || none], ['Messaggio', data.message || '(nessuno)']]
    : [['Name', data.name], ['Company', data.company], ['Website', data.website], ['Email', data.email], ['VAT number', data.vat || none], ['Role', data.role || none], ['How they heard about us', data.source || none], ['Message', data.message || '(none)']];
  return {
    to,
    from,
    replyTo: data.email,
    subject: `${it ? 'Richiesta demo SCOVO' : 'SCOVO demo request'}: ${data.company}`,
    text:
      `${signoff}\n\n` +
      rows.map(([k, v]) => `${k}: ${v}`).join('\n') +
      `\n\n${it ? 'Privacy accettata' : 'Privacy notice accepted'}: ${it ? 'sì' : 'yes'}` +
      `\n${it ? 'Ricevuta' : 'Received'}: ${receivedAt.toISOString()}` +
      `\n${it ? 'Sito' : 'Site'}: ${it ? 'loscovo.it' : 'scovo.io'}\n`,
  };
}
