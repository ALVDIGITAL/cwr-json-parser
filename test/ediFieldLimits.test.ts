import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  collectEdiFieldValues,
  getEdiFieldLimit,
  getEdiFieldLimits,
} from '../src/cwr-sdk/edi/ediFieldLimits';

function limit(id: string) {
  const found = getEdiFieldLimit(id);
  assert.ok(found, `missing ${id}`);
  return found;
}

describe('EDI field limits map', () => {
  it('takes lengths from the CWR 2.2 Rev3 record layouts', () => {
    assert.equal(limit('workTitle').maxLength, 60);
    assert.equal(limit('nonRomanTitle').maxLength, 640);
    assert.deepEqual(limit('writerName').parts, [30, 45]);
    assert.equal(limit('writerName').maxLength, 76);
    assert.equal(limit('publisherName').maxLength, 45);
    assert.equal(limit('publisherNameDomestic').maxLength, 480);
    assert.deepEqual(limit('writerNameDomestic').parts, [160, 160]);
    assert.equal(limit('submitterWorkId').maxLength, 14);
    assert.equal(limit('partyId').maxLength, 9);
    assert.equal(limit('recordingVersion').maxLength, 60);
    assert.equal(limit('releaseCatno').maxLength, 18);
    assert.equal(limit('senderName').maxLength, 45);
  });

  it('has unique ids', () => {
    const ids = getEdiFieldLimits().fields.map((f) => f.id);
    assert.equal(new Set(ids).size, ids.length);
  });
});

describe('collectEdiFieldValues', () => {
  const doc = {
    header: { senderName: 'SENDER' },
    works: [
      {
        titles: [
          { value: 'MAIN', type: 'TT' },
          { value: 'AKA', type: 'ALT' },
          { value: '東京', type: 'NAT' },
        ],
        identifiers: [
          { type: 'submitterWorkId', value: 'ALV0000001PW' },
          { type: 'societyWorkId', value: '123' },
          { iswc: ['T-000.000.001-0'] },
        ],
        parties: [
          {
            role: 'C',
            name: 'JOHN DOE',
            partyId: '1',
            representedBy: [
              { role: 'E', name: 'PUB', partyId: '2', representedBy: [{ role: 'SE', name: 'SUB', partyId: '3' }] },
            ],
          },
        ],
        recordings: [{ title: 'REC', isrc: ['USRC17607839'], releases: [{ catno: 'CAT1', ean: ['5099996897027'] }] }],
      },
    ],
  };

  it('filters titles by type', () => {
    assert.deepEqual(collectEdiFieldValues(doc, limit('workTitle')), [
      { pointer: '/works/0/titles/0/value', value: 'MAIN' },
    ]);
    assert.deepEqual(
      collectEdiFieldValues(doc, limit('alternateTitle')).map((v) => v.value),
      ['AKA']
    );
    assert.deepEqual(
      collectEdiFieldValues(doc, limit('nonRomanTitle')).map((v) => v.value),
      ['東京']
    );
  });

  it('walks nested representedBy parties and splits writers from publishers', () => {
    assert.deepEqual(
      collectEdiFieldValues(doc, limit('writerName')).map((v) => v.pointer),
      ['/works/0/parties/0/name']
    );
    assert.deepEqual(collectEdiFieldValues(doc, limit('publisherName')), [
      { pointer: '/works/0/parties/0/representedBy/0/name', value: 'PUB' },
      { pointer: '/works/0/parties/0/representedBy/0/representedBy/0/name', value: 'SUB' },
    ]);
    assert.equal(collectEdiFieldValues(doc, limit('partyId')).length, 3);
  });

  it('separates the submitter work id from other identifiers', () => {
    assert.deepEqual(
      collectEdiFieldValues(doc, limit('submitterWorkId')).map((v) => v.value),
      ['ALV0000001PW']
    );
    assert.deepEqual(
      collectEdiFieldValues(doc, limit('workIdentifier')).map((v) => v.value),
      ['123']
    );
  });

  it('reads header values and array items of strings', () => {
    assert.deepEqual(collectEdiFieldValues(doc, limit('senderName')), [
      { pointer: '/header/senderName', value: 'SENDER' },
    ]);
    assert.deepEqual(collectEdiFieldValues(doc, limit('isrc')), [
      { pointer: '/works/0/recordings/0/isrc/0', value: 'USRC17607839' },
    ]);
    assert.deepEqual(
      collectEdiFieldValues(doc, limit('ean')).map((v) => v.pointer),
      ['/works/0/recordings/0/releases/0/ean/0']
    );
  });
});
