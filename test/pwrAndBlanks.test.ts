import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { parseCwr, validateParsedCwr } from '../src/index';
import { cwrLine, minimalOneWorkCwr } from './helpers/cwrFixtures';

type Share = { rightsType: string; value: number; society?: string };

type Party = {
  partyId?: string;
  ipi?: string;
  controlled?: string;
  territories?: { shareTypes?: { type?: string; shares?: Share[] }[] }[];
  representedBy?: Party[];
};

function ownShares(party: Party | undefined): Share[] {
  for (const territory of party?.territories || []) {
    const own = territory.shareTypes?.find((st) => st.type === 'own');
    if (own) return own.shares || [];
  }
  return [];
}

function publisherLine(
  type: 'SPU' | 'OPU',
  recordSeq: string,
  publisherSeq: string,
  ip: string,
  name: string,
  ipi: string,
  overrides: Record<number, string> = {}
): string {
  return cwrLine(type, {
    4: '00000001',
    12: recordSeq.padStart(8, '0'),
    20: publisherSeq,
    22: ip.padEnd(9, ' '),
    31: name.padEnd(45, ' '),
    77: 'E ',
    88: ipi.padEnd(11, ' '),
    113: '035',
    116: '02500',
    121: '035',
    124: '02500',
    ...overrides,
  });
}

function writerLine(
  type: 'SWR' | 'OWR',
  recordSeq: string,
  ip: string,
  lastName: string,
  ipi: string,
  overrides: Record<number, string> = {}
): string {
  return cwrLine(type, {
    4: '00000001',
    12: recordSeq.padStart(8, '0'),
    20: ip.padEnd(9, ' '),
    29: lastName.padEnd(45, ' '),
    74: 'TEST'.padEnd(30, ' '),
    105: 'C ',
    116: ipi.padEnd(11, ' '),
    127: '035',
    130: '02500',
    135: '035',
    138: '02500',
    ...overrides,
  });
}

function pwrLine(
  recordSeq: string,
  publisherIp: string,
  publisherName: string,
  writerIp: string,
  publisherSeq: string
): string {
  return cwrLine('PWR', {
    4: '00000001',
    12: recordSeq.padStart(8, '0'),
    20: publisherIp.padEnd(9, ' '),
    29: publisherName.padEnd(45, ' '),
    102: writerIp.padEnd(9, ' '),
    111: publisherSeq,
  });
}

function recLine(recordSeq: string, releaseDate: string, isrc: string): string {
  return cwrLine('REC', {
    4: '00000001',
    12: recordSeq.padStart(8, '0'),
    20: releaseDate,
    250: isrc,
  });
}

function parseWork(lines: string[]) {
  const result = parseCwr([minimalOneWorkCwr(), ...lines].join('\n'));
  return { result, work: result.works[0] };
}

function representedByIds(party: Party | undefined): string[] {
  return (party?.representedBy || []).map((p) => p.partyId || '');
}

describe('PWR links across SPU and OPU blocks', () => {
  it('links a controlled writer to both its SPU and its OPU publisher', () => {
    const { result, work } = parseWork([
      publisherLine('SPU', '1', '01', 'P0001', 'CONTROLLED PUBLISHING', '00000000101'),
      publisherLine('OPU', '2', '02', 'P0002', 'OTHER PUBLISHING', '00000000202'),
      writerLine('SWR', '3', 'W0001', 'WRITER', '00000000303'),
      pwrLine('4', 'P0001', 'CONTROLLED PUBLISHING', 'W0001', '01'),
      pwrLine('5', 'P0002', 'OTHER PUBLISHING', 'W0001', '02'),
    ]);
    const parties = (work.parties || []) as Party[];
    const writer = parties.find((p) => p.partyId === 'W0001');

    assert.deepEqual(representedByIds(writer), ['P0001', 'P0002']);
    assert.equal(writer?.representedBy?.[1].controlled, 'no');
    assert.equal(
      parties.some((p) => p.partyId === 'P0002'),
      false,
      'linked OPU publisher must not appear at the top level'
    );
    const validation = validateParsedCwr(result);
    assert.equal(validation.valid, true, validation.errors.join('\n'));
  });

  it('prefers the OPU whose sequence and IP both match when SPU and OPU sequences overlap', () => {
    const { work } = parseWork([
      publisherLine('SPU', '1', '01', 'P0001', 'CONTROLLED PUBLISHING', '00000000101'),
      publisherLine('OPU', '2', '01', 'P0002', 'OTHER PUBLISHING', '00000000202'),
      writerLine('SWR', '3', 'W0001', 'WRITER', '00000000303'),
      pwrLine('4', 'P0002', 'OTHER PUBLISHING', 'W0001', '01'),
    ]);
    const writer = (work.parties as Party[]).find((p) => p.partyId === 'W0001');

    assert.deepEqual(representedByIds(writer), ['P0002']);
  });
});

describe('share societies', () => {
  it('takes each share society from the field of its own rights type', () => {
    const { result, work } = parseWork([
      writerLine('OWR', '1', 'W0001', 'MIXED', '00000000101', {
        127: '010',
        130: '05000',
        135: '099',
        138: '05000',
        143: '099',
        146: '00000',
      }),
    ]);
    const writer = (work.parties as Party[]).find((p) => p.partyId === 'W0001');

    assert.deepEqual(ownShares(writer), [
      { rightsType: 'pr', value: 50, society: '010' },
      { rightsType: 'mr', value: 50, society: '099' },
      { rightsType: 'sr', value: 0, society: '099' },
    ]);
    const validation = validateParsedCwr(result);
    assert.equal(validation.valid, true, validation.errors.join('\n'));
  });

  it('omits society when the field for that rights type is blank', () => {
    const { work } = parseWork([
      publisherLine('OPU', '1', '01', 'P0001', 'BLANK SOCIETY PUBLISHING', '00000000101', {
        113: '   ',
        121: '   ',
        129: '099',
        132: '00000',
      }),
    ]);
    const publisher = (work.parties as Party[]).find((p) => p.partyId === 'P0001');

    assert.deepEqual(ownShares(publisher), [
      { rightsType: 'pr', value: 25 },
      { rightsType: 'mr', value: 25 },
      { rightsType: 'sr', value: 0, society: '099' },
    ]);
  });
});

describe('zero shares', () => {
  it('writes pr, mr and sr with 0 and keeps the society of a zero share', () => {
    const { result, work } = parseWork([
      writerLine('OWR', '1', 'W0001', 'ZERO', '00000000101', {
        127: '052',
        130: '00000',
        135: '052',
        138: '00000',
        143: '   ',
        146: '00000',
      }),
    ]);
    const writer = (work.parties as Party[]).find((p) => p.partyId === 'W0001');

    assert.deepEqual(ownShares(writer), [
      { rightsType: 'pr', value: 0, society: '052' },
      { rightsType: 'mr', value: 0, society: '052' },
      { rightsType: 'sr', value: 0 },
    ]);
    const validation = validateParsedCwr(result);
    assert.equal(validation.valid, true, validation.errors.join('\n'));
  });
});

describe('zero-filled and blank values', () => {
  it('writes ipi as "" when the IPI name number is blank or all zeros', () => {
    const { result, work } = parseWork([
      publisherLine('SPU', '1', '01', 'P0001', 'ZERO IPI PUBLISHING', '00000000000'),
      writerLine('SWR', '2', 'W0001', 'ZEROS', '00000000000'),
      pwrLine('3', 'P0001', 'ZERO IPI PUBLISHING', 'W0001', '01'),
      writerLine('OWR', '4', 'W0002', 'BLANK', ''),
      writerLine('OWR', '5', 'W0003', 'KNOWN', '00000000505'),
    ]);
    const parties = work.parties as Party[];
    const zeros = parties.find((p) => p.partyId === 'W0001');
    const blank = parties.find((p) => p.partyId === 'W0002');
    const known = parties.find((p) => p.partyId === 'W0003');

    assert.equal(zeros?.ipi, '');
    assert.equal(zeros?.representedBy?.[0]?.ipi, '');
    assert.equal(blank?.ipi, '');
    assert.equal(known?.ipi, '00000000505');

    const validation = validateParsedCwr(result);
    assert.equal(validation.valid, true, validation.errors.join('\n'));
  });

  it('writes releaseDate as "" when the REC release date is all zeros or blank', () => {
    const { result, work } = parseWork([
      recLine('1', '00000000', 'DEE862400146'),
      recLine('2', '', 'DEE862400147'),
      recLine('3', '20240228', 'DEE862400148'),
    ]);
    const recordings = work.recordings as { isrc?: string[]; releases?: { releaseDate?: string }[] }[];

    assert.deepEqual(recordings[0].isrc, ['DEE862400146']);
    assert.equal(recordings[0].releases?.length, 1);
    assert.equal(recordings[0].releases?.[0].releaseDate, '');
    assert.equal(recordings[1].releases?.length, 1);
    assert.equal(recordings[1].releases?.[0].releaseDate, '');
    assert.equal(recordings[2].releases?.[0].releaseDate, '20240228');

    const validation = validateParsedCwr(result);
    assert.equal(validation.valid, true, validation.errors.join('\n'));
  });
});
