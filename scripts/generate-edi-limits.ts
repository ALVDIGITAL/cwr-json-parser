/**
 * Write cwr-edi-field-limits-v1.0.json: each CWR-JSON path with the CWR EDI field it maps to,
 * its maximum length and character class. Lengths come from recordDefinitions.ts.
 * npm run edi-limits:generate
 */
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ediFieldBindings } from '../src/cwr-sdk/edi/ediFieldBindings';
import { recordDefinitions } from '../src/cwr-sdk/types/recordDefinitions';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const outPath = join(root, 'src/cwr-sdk/json-schemas/cwr-edi-field-limits-v1.0.json');

type Definitions = Record<string, Array<{ label: string; length: number }>>;
const definitions = recordDefinitions as unknown as Definitions;

function fieldLength(record: string, field: string): number {
  const def = definitions[record]?.find((f) => f.label === field);
  if (!def) throw new Error(`recordDefinitions has no ${record}.${field}`);
  return def.length;
}

const fields = ediFieldBindings.map((binding) => {
  const source = binding.source.map(({ records, field }) => {
    const lengths = new Set(records.map((record) => fieldLength(record, field)));
    if (lengths.size !== 1) {
      throw new Error(`${binding.id}: ${records.join('/')}.${field} lengths differ`);
    }
    return { records, field, length: [...lengths][0] };
  });
  const parts = source.map((s) => s.length);
  const maxLength = parts.reduce((sum, n) => sum + n, 0) + parts.length - 1;

  return {
    id: binding.id,
    path: binding.path,
    ...(binding.where ? { where: binding.where } : {}),
    ...(binding.whereNot ? { whereNot: binding.whereNot } : {}),
    ...(binding.nested ? { nested: binding.nested } : {}),
    maxLength,
    ...(parts.length > 1 ? { parts } : {}),
    charset: binding.charset,
    ...(binding.context ? { context: binding.context } : {}),
    source,
    ...(binding.note ? { note: binding.note } : {}),
  };
});

const ids = new Set<string>();
for (const field of fields) {
  if (ids.has(field.id)) throw new Error(`Duplicate id ${field.id}`);
  ids.add(field.id);
}

const document = {
  id: 'cwr-edi-field-limits-v1.0',
  schemaId: 'cwr-json-v1.0',
  cwrVersion: '2.2',
  cwrRevision: 3,
  description:
    'CWR EDI length and character class of each CWR-JSON free-text field. A file with header.conventions.strictEdi = "yes" keeps every value within these limits.',
  pathSyntax:
    'Dot path from the file root. "name[]" steps into every item of an array. "where" / "whereNot" match properties of the item of the last array step before the value. "nested" adds the items found under that key, at any depth, to every array step. Lengths count characters, not bytes.',
  partsRule:
    'When "parts" is present the JSON value is the EDI parts joined with one space (first name, then last name). maxLength is the sum of the parts plus the spaces.',
  charsets: {
    titles: 'Titles section of the CIS character set (SR06-1311) named in header.characterSet; ASCII when omitted.',
    names: 'Names section of the CIS character set named in header.characterSet; ASCII when omitted.',
    ascii: 'The CIS character set named in header.characterSet; ASCII when omitted.',
    any: 'Any UTF-8 text (non-Roman records).',
  },
  fields,
};

writeFileSync(outPath, `${JSON.stringify(document, null, 2)}\n`, 'utf8');
console.log(`Updated ${outPath}`);
