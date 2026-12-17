import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { upsertCollectionTerritory } from '../src/cwr-sdk/mapper/territoryUtils';

function makeParticipant() {
  return { territories: [] as any[] };
}

describe('upsertCollectionTerritory', () => {
  it('merges exclude scope-only record into active include+shares territory (KEY015 pattern)', () => {
    const participant = makeParticipant();

    upsertCollectionTerritory(participant, {
      incl: true,
      tis: ['2136'],
      collShares: [
        { rightsType: 'pr', value: 50 },
        { rightsType: 'mr', value: 100 },
        { rightsType: 'sr', value: 100 },
      ],
    });

    upsertCollectionTerritory(participant, {
      incl: false,
      tis: ['0056'],
      collShares: [
        { rightsType: 'pr', value: 0 },
        { rightsType: 'mr', value: 0 },
        { rightsType: 'sr', value: 0 },
      ],
    });

    assert.equal(participant.territories.length, 1);
    assert.deepEqual(participant.territories[0].territory.include, ['2136']);
    assert.deepEqual(participant.territories[0].territory.exclude, ['0056']);

    assert.deepEqual(participant.territories[0].shareTypes[0].shares, [
      { rightsType: 'pr', value: 50 },
      { rightsType: 'mr', value: 100 },
      { rightsType: 'sr', value: 100 },
    ]);
  });

  it('gives an all-zero row without an earlier entry one entry with zero shares', () => {
    const participant = makeParticipant();
    const zeros = [
      { rightsType: 'pr' as const, value: 0 },
      { rightsType: 'mr' as const, value: 0 },
      { rightsType: 'sr' as const, value: 0 },
    ];

    upsertCollectionTerritory(participant, { incl: true, tis: ['0276'], collShares: zeros });

    assert.equal(participant.territories.length, 1);
    assert.deepEqual(participant.territories[0].territory, { include: ['0276'], exclude: [] });
    assert.deepEqual(participant.territories[0].shareTypes, [{ type: 'coll', shares: zeros }]);
  });

  it('lets a later non-zero row take over the all-zero entry', () => {
    const participant = makeParticipant();

    upsertCollectionTerritory(participant, {
      incl: false,
      tis: ['0276'],
      collShares: [
        { rightsType: 'pr', value: 0 },
        { rightsType: 'mr', value: 0 },
        { rightsType: 'sr', value: 0 },
      ],
    });

    upsertCollectionTerritory(participant, {
      incl: true,
      tis: ['2136'],
      collShares: [
        { rightsType: 'pr', value: 50 },
        { rightsType: 'mr', value: 0 },
        { rightsType: 'sr', value: 0 },
      ],
    });

    assert.equal(participant.territories.length, 1);
    assert.deepEqual(participant.territories[0].territory, {
      include: ['2136'],
      exclude: ['0276'],
    });
    assert.deepEqual(participant.territories[0].shareTypes[0].shares, [
      { rightsType: 'pr', value: 50 },
      { rightsType: 'mr', value: 0 },
      { rightsType: 'sr', value: 0 },
    ]);
  });

  it('accumulates multiple exclude scope-only records (KEY005D pattern)', () => {
    const participant = makeParticipant();

    upsertCollectionTerritory(participant, {
      incl: true,
      tis: ['2136'],
      collShares: [
        { rightsType: 'pr', value: 50 },
        { rightsType: 'mr', value: 100 },
        { rightsType: 'sr', value: 100 },
      ],
    });

    for (const code of ['0040', '0050', '0056']) {
      upsertCollectionTerritory(participant, {
        incl: false,
        tis: [code],
        collShares: [
          { rightsType: 'pr', value: 0 },
          { rightsType: 'mr', value: 0 },
          { rightsType: 'sr', value: 0 },
        ],
      });
    }

    assert.equal(participant.territories.length, 1);
    assert.deepEqual(participant.territories[0].territory.include, ['2136']);
    assert.deepEqual(participant.territories[0].territory.exclude.sort(), ['0040', '0050', '0056']);
  });

  it('keeps separate territories when share profiles differ (MOD017 pattern)', () => {
    const participant = makeParticipant();

    upsertCollectionTerritory(participant, {
      incl: true,
      tis: ['2136'],
      collShares: [{ rightsType: 'pr', value: 50 }],
    });

    upsertCollectionTerritory(participant, {
      incl: false,
      tis: ['0056'],
      collShares: [
        { rightsType: 'pr', value: 0 },
        { rightsType: 'mr', value: 0 },
        { rightsType: 'sr', value: 0 },
      ],
    });

    upsertCollectionTerritory(participant, {
      incl: true,
      tis: ['0056'],
      collShares: [{ rightsType: 'pr', value: 66.67 }],
    });

    assert.equal(participant.territories.length, 2);
    assert.deepEqual(participant.territories[0].territory, {
      include: ['2136'],
      exclude: ['0056'],
    });
    assert.deepEqual(participant.territories[1].territory, {
      include: ['0056'],
      exclude: [],
    });
  });
});
