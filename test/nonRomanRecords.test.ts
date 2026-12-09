import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { buildWorkModel } from '../src/cwr-sdk/mapper/workModel/buildWorkModel';
import { parseRecordLine } from '../src/cwr-sdk/parser/recordParser';
import { cwrLine, minimalOneWorkCwr } from './helpers/cwrFixtures';

const prefix = { 4: '00000001', 12: '00000001' };

describe('non-Roman records (CWR 2.2 Rev3 layouts)', () => {
  it('reads a NAT title longer than 60 characters with its title type and language', () => {
    const title = '東京の夜'.repeat(20);
    const nat = cwrLine('NAT', { ...prefix, 20: title, 660: 'OT', 662: 'JA' }, 663);
    const model = buildWorkModel([...minimalOneWorkCwr().split('\n'), nat]);

    assert.equal(title.length, 80);
    assert.deepEqual(
      model.titles.find((t) => t.type === 'NAT'),
      { value: title, type: 'NAT', language: 'JA' }
    );
    const fields = Object.fromEntries(parseRecordLine(nat).fields.map((f) => [f.label, f.value.trim()]));
    assert.equal(fields.TitleType, 'OT');
  });

  it('reads a NWN writer name of 160 + 160 characters', () => {
    const last = 'あ'.repeat(100);
    const first = 'い'.repeat(70);
    const nwn = cwrLine('NWN', { ...prefix, 20: 'W00000001', 29: last, 189: first, 349: 'JA' }, 350);
    const model = buildWorkModel([...minimalOneWorkCwr().split('\n'), nwn]);

    assert.deepEqual(model.writerLocalNames.W00000001, { name: `${first} ${last}`, language: 'JA' });
  });

  it('reads NPN sequence, party number, a long name and language at their spec positions', () => {
    const name = '株式会社'.repeat(15);
    const npn = cwrLine('NPN', { ...prefix, 20: '01', 22: 'P00000001', 31: name, 511: 'JA' }, 512);
    const model = buildWorkModel([...minimalOneWorkCwr().split('\n'), npn]);

    assert.deepEqual(model.publisherLocalNames.P00000001, { name, language: 'JA' });
  });

  it('does not treat NOW as a name of a party on this work', () => {
    const now = cwrLine('NOW', { ...prefix, 20: '山田', 180: '太郎', 340: 'JA', 342: '1' }, 342);
    const model = buildWorkModel([...minimalOneWorkCwr().split('\n'), now]);

    assert.deepEqual(model.writerLocalNames, {});
    const fields = Object.fromEntries(parseRecordLine(now).fields.map((f) => [f.label, f.value.trim()]));
    assert.equal(fields.WriterLastName, '山田');
    assert.equal(fields.WriterFirstName, '太郎');
    assert.equal(fields.WriterPosition, '1');
  });

  it('reads a NAT line with trailing spaces trimmed', () => {
    const nat = cwrLine('NAT', { ...prefix, 20: '東京' }, 21);
    const model = buildWorkModel([...minimalOneWorkCwr().split('\n'), nat]);

    assert.deepEqual(model.titles.find((t) => t.type === 'NAT'), { value: '東京', type: 'NAT', language: undefined });
  });
});
