import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { validateCwrJson } from '../src/index';

const validWork = {
  messages: { schema: 'CWR-JSON Schema v1.0', schemaDescription: 'Test' },
  parties: [
    {
      role: 'C',
      territories: [
        {
          territory: { include: [], exclude: [] },
          shareTypes: [{ type: 'own', shares: [{ rightsType: 'pr', value: 50 }] }],
        },
      ],
    },
  ],
};

describe('schema validation (deep)', () => {
  it('rejects invalid role codes', () => {
    const r = validateCwrJson(
      {
      works: [{ ...validWork, parties: [{ role: 'INVALID', territories: [] }] }      ],
    },
      'strict',
      'cwr-json-v1-0',
      { normalize: false }
    );
    assert.equal(r.valid, false);
    assert.ok(r.errors.some((e) => e.includes('role') || e.includes('ROLE')));
  });

  it('rejects own territory with TIS include', () => {
    const r = validateCwrJson(
      {
      works: [
        {
          ...validWork,
          parties: [
            {
              role: 'C',
              territories: [
                {
                  territory: { include: ['2136'], exclude: [] },
                  shareTypes: [{ type: 'own', shares: [{ rightsType: 'pr', value: 50 }] }],
                },
              ],
            },
          ],
        },
      ],
    },
      'strict',
      'cwr-json-v1-0',
      { normalize: false }
    );
    assert.equal(r.valid, false);
    assert.ok(r.errors.some((e) => e.includes('OWN_TERRITORY') || e.includes('OWN_COLL')));
  });

  it('rejects invalid ISWC format', () => {
    const r = validateCwrJson(
      {
      works: [
        {
          ...validWork,
          identifiers: [{ iswc: ['not-an-iswc'] }],
        },
      ],
    },
      'strict',
      'cwr-json-v1-0',
      { normalize: false }
    );
    assert.equal(r.valid, false);
    assert.ok(r.errors.some((e) => e.includes('ISWC')));
  });

  it('accepts dotted, compact, and intermediate ISWC', () => {
    for (const iswc of ['T-034.524.680-1', 'T0345246801', 'T-034524680-1']) {
      const r = validateCwrJson(
        { works: [{ ...validWork, identifiers: [{ iswc: [iswc] }] }] },
        'strict',
        'cwr-json-v1-0',
        { normalize: false }
      );
      assert.equal(r.valid, true, `${iswc}: ${r.errors.join('\n')}`);
    }
  });

  it('accepts recording and release tags', () => {
    const r = validateCwrJson({
      works: [
        {
          ...validWork,
          recordings: [
            {
              isrc: ['USRC17607839'],
              tags: [{ name: 'mood', value: ['happy', 'fun'] }],
              releases: [
                {
                  ean: ['5099996897027'],
                  catno: 'EMTC-101',
                  tags: [{ name: 'format', value: ['album'] }],
                },
              ],
            },
          ],
        },
      ],
    });
    assert.equal(r.valid, true, r.errors.join('\n'));
  });

  it('accepts header and messages tags', () => {
    const r = validateCwrJson(
      {
        header: {
          tags: [{ name: 'custom', value: ['example'] }],
        },
        works: [
          {
            ...validWork,
            messages: {
              ...validWork.messages,
              tags: [{ name: 'custom', value: ['example'] }],
            },
          },
        ],
      },
      'strict',
      'cwr-json-v1-0',
      { normalize: false }
    );
    assert.equal(r.valid, true, r.errors.join('\n'));
  });

  it('rejects a tag with an empty value or a missing name', () => {
    const emptyValue = validateCwrJson(
      {
        header: { tags: [{ name: 'custom', value: [] }] },
        works: [validWork],
      },
      'strict',
      'cwr-json-v1-0',
      { normalize: false }
    );
    assert.equal(emptyValue.valid, false);
    const missingName = validateCwrJson(
      {
        works: [
          {
            ...validWork,
            messages: { ...validWork.messages, tags: [{ value: ['x'] }] },
          },
        ],
      },
      'strict',
      'cwr-json-v1-0',
      { normalize: false }
    );
    assert.equal(missingName.valid, false);
  });

  it('accepts minimal valid work', () => {
    const r = validateCwrJson({ works: [validWork] });
    assert.equal(r.valid, true, r.errors.join('\n'));
  });

  it('rejects invalid society code on share', () => {
    const r = validateCwrJson(
      {
        works: [
          {
            ...validWork,
            parties: [
              {
                role: 'C',
                territories: [
                  {
                    territory: { include: [], exclude: [] },
                    shareTypes: [
                      {
                        type: 'coll',
                        shares: [{ rightsType: 'pr', value: 50, society: 'INVALID' }],
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
      'strict',
      'cwr-json-v1-0',
      { normalize: false }
    );
    assert.equal(r.valid, false);
    assert.ok(r.errors.some((e) => e.includes('society')));
  });

  it('rejects invalid header character set', () => {
    const r = validateCwrJson(
      {
        header: { characterSet: 'NOT-A-CHARSET' },
        works: [validWork],
      },
      'strict',
      'cwr-json-v1-0',
      { normalize: false }
    );
    assert.equal(r.valid, false);
    assert.ok(r.errors.some((e) => e.includes('characterSet')));
  });

  it('rejects invalid revocation reason', () => {
    const r = validateCwrJson(
      {
        works: [
          {
            ...validWork,
            messages: {
              ...validWork.messages,
              revocation: { indicator: 'Y', reason: 'XX' },
            },
          },
        ],
      },
      'strict',
      'cwr-json-v1-0',
      { normalize: false }
    );
    assert.equal(r.valid, false);
    assert.ok(r.errors.some((e) => e.includes('reason')));
  });

  it('accepts header conventions when both fields are set', () => {
    const r = validateCwrJson(
      {
        header: {
          conventions: { writerControl: 'swrOnly', publisherShare: 'perWriterChain' },
        },
        works: [validWork],
      },
      'strict',
      'cwr-json-v1-0',
      { normalize: false }
    );
    assert.equal(r.valid, true, r.errors.join('\n'));
  });

  it('accepts a header with no conventions', () => {
    const r = validateCwrJson(
      {
        header: { senderIdentifier: 'EMI' },
        works: [validWork],
      },
      'strict',
      'cwr-json-v1-0',
      { normalize: false }
    );
    assert.equal(r.valid, true, r.errors.join('\n'));
  });

  it('rejects an unknown writerControl value', () => {
    const r = validateCwrJson(
      {
        header: {
          conventions: { writerControl: 'other', publisherShare: 'summed' },
        },
        works: [validWork],
      },
      'strict',
      'cwr-json-v1-0',
      { normalize: false }
    );
    assert.equal(r.valid, false);
    assert.ok(r.errors.some((e) => e.includes('writerControl')));
  });

  for (const strictEdi of ['yes', 'no']) {
    it(`accepts strictEdi "${strictEdi}" in conventions`, () => {
      const r = validateCwrJson(
        {
          header: {
            conventions: { writerControl: 'swrOwr', publisherShare: 'summed', strictEdi },
          },
          works: [validWork],
        },
        'strict',
        'cwr-json-v1-0',
        { normalize: false }
      );
      assert.equal(r.valid, true, r.errors.join('\n'));
    });
  }

  it('warns, without failing, on values over their CWR EDI limit when strictEdi is "yes"', () => {
    const longTitle = 'A'.repeat(61);
    const work = {
      ...validWork,
      titles: [
        { value: longTitle, type: 'TT' },
        { value: '東'.repeat(61), type: 'NAT' },
      ],
      parties: [{ ...validWork.parties[0], name: 'JOSÉ PÉREZ' }],
    };
    const doc = (strictEdi: string) => ({
      header: { conventions: { writerControl: 'swrOnly', publisherShare: 'summed', strictEdi } },
      works: [work],
    });

    const yes = validateCwrJson(doc('yes'), 'strict', 'cwr-json-v1-0', { normalize: false });
    assert.equal(yes.valid, true, yes.errors.join('\n'));
    assert.deepEqual(yes.warnings, [
      '/works/0/titles/0/value [STRICT_EDI_LENGTH]: 61 characters; NWR/REV.WorkTitle allows 60',
      '/works/0/parties/0/name [STRICT_EDI_CHARSET]: non-ASCII characters; SWR/OWR.WriterFirstName + SWR/OWR.WriterLastName allows ASCII when header.characterSet is omitted',
    ]);

    const no = validateCwrJson(doc('no'), 'strict', 'cwr-json-v1-0', { normalize: false });
    assert.equal(no.warnings, undefined);
  });

  it('rejects an unknown strictEdi value', () => {
    const r = validateCwrJson(
      {
        header: {
          conventions: { writerControl: 'swrOnly', publisherShare: 'summed', strictEdi: 'true' },
        },
        works: [validWork],
      },
      'strict',
      'cwr-json-v1-0',
      { normalize: false }
    );
    assert.equal(r.valid, false);
    assert.ok(r.errors.some((e) => e.includes('strictEdi')));
  });

  it('rejects conventions with only strictEdi', () => {
    const r = validateCwrJson(
      {
        header: { conventions: { strictEdi: 'no' } },
        works: [validWork],
      },
      'strict',
      'cwr-json-v1-0',
      { normalize: false }
    );
    assert.equal(r.valid, false);
  });

  it('rejects conventions that set only one field', () => {
    const r = validateCwrJson(
      {
        header: { conventions: { writerControl: 'swrOwr' } },
        works: [validWork],
      },
      'strict',
      'cwr-json-v1-0',
      { normalize: false }
    );
    assert.equal(r.valid, false);
    assert.ok(r.errors.some((e) => e.includes('publisherShare')));
  });

  it('rejects invalid anomalous work reason', () => {
    const r = validateCwrJson(
      {
        works: [
          {
            ...validWork,
            flags: { anomalous: true, anomalousReason: 'XX' },
          },
        ],
      },
      'strict',
      'cwr-json-v1-0',
      { normalize: false }
    );
    assert.equal(r.valid, false);
    assert.ok(r.errors.some((e) => e.includes('anomalousReason')));
  });
});
