import limitsDocument from '../json-schemas/cwr-edi-field-limits-v1.0.json';
import type { EdiCharset } from './ediFieldBindings';

export type { EdiCharset } from './ediFieldBindings';

export interface EdiFieldLimit {
  id: string;
  path: string;
  where?: Record<string, string[]>;
  whereNot?: Record<string, string[]>;
  nested?: string;
  maxLength: number;
  parts?: number[];
  charset: EdiCharset;
  context?: 'ack';
  source: { records: string[]; field: string; length: number }[];
  note?: string;
}

export interface EdiFieldLimitsDocument {
  id: string;
  schemaId: string;
  cwrVersion: string;
  cwrRevision: number;
  description: string;
  pathSyntax: string;
  partsRule: string;
  charsets: Record<EdiCharset, string>;
  fields: EdiFieldLimit[];
}

const document = limitsDocument as EdiFieldLimitsDocument;

/** CWR EDI length and character class of each CWR-JSON free-text field (`strictEdi`). */
export function getEdiFieldLimits(): EdiFieldLimitsDocument {
  return document;
}

export function getEdiFieldLimit(id: string): EdiFieldLimit | undefined {
  return document.fields.find((field) => field.id === id);
}

export interface EdiFieldValue {
  /** JSON Pointer, e.g. `/works/0/titles/1/value`. */
  pointer: string;
  value: string;
}

type Cursor = { node: unknown; pointer: string; item: Record<string, unknown> | null };

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function expandNested(item: unknown, pointer: string, key: string | undefined, out: Cursor[], owner: Cursor) {
  out.push({ node: item, pointer, item: isObject(item) ? item : owner.item });
  if (!key || !isObject(item) || !Array.isArray(item[key])) return;
  (item[key] as unknown[]).forEach((child, i) => expandNested(child, `${pointer}/${key}/${i}`, key, out, owner));
}

function matches(item: Record<string, unknown> | null, filter: Record<string, string[]>, wanted: boolean): boolean {
  return Object.entries(filter).every(([key, values]) => {
    const value = item?.[key];
    return (typeof value === 'string' && values.includes(value)) === wanted;
  });
}

/** Every string value in `document` that `limit` applies to. */
export function collectEdiFieldValues(document: unknown, limit: EdiFieldLimit): EdiFieldValue[] {
  let cursors: Cursor[] = [{ node: document, pointer: '', item: null }];

  for (const step of limit.path.split('.')) {
    const isArray = step.endsWith('[]');
    const key = isArray ? step.slice(0, -2) : step;
    const next: Cursor[] = [];
    for (const cursor of cursors) {
      if (!isObject(cursor.node) || !(key in cursor.node)) continue;
      const value = cursor.node[key];
      const pointer = `${cursor.pointer}/${key}`;
      if (!isArray) {
        next.push({ node: value, pointer, item: cursor.item });
      } else if (Array.isArray(value)) {
        value.forEach((item, i) => expandNested(item, `${pointer}/${i}`, limit.nested, next, cursor));
      }
    }
    cursors = next;
  }

  return cursors
    .filter((c) => typeof c.node === 'string')
    .filter((c) => !limit.where || matches(c.item, limit.where, true))
    .filter((c) => !limit.whereNot || matches(c.item, limit.whereNot, false))
    .map((c) => ({ pointer: c.pointer, value: c.node as string }));
}
