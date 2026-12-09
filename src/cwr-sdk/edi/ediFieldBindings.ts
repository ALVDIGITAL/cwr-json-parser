import { getLookupSet } from '../lookups';

/**
 * `titles` / `names`: the Titles and Names sections of the CIS character set (SR06-1311) named in
 * `header.characterSet`, ASCII by default. `ascii`: any other CWR EDI text, same character set.
 * `any`: non-Roman records (NAT, NWN, NPN), any UTF-8 text.
 */
export type EdiCharset = 'titles' | 'names' | 'ascii' | 'any';

/** One EDI field, read from any of `records` (they share the length). */
export interface EdiSourceField {
  records: string[];
  field: string;
}

export interface EdiFieldBinding {
  /** Stable key for code that needs one limit, e.g. `workTitle`. */
  id: string;
  /** JSON path from the file root. `name[]` steps into every item of an array. */
  path: string;
  /** Applies only to array items whose property is one of the listed values (last array step). */
  where?: Record<string, string[]>;
  /** Applies only to array items whose property is none of the listed values (last array step). */
  whereNot?: Record<string, string[]>;
  /** Items of every array step also include their nested items under this key, at any depth. */
  nested?: 'representedBy';
  /** One entry per part. Several parts are joined with a single space in the JSON value. */
  source: EdiSourceField[];
  charset: EdiCharset;
  /** `ack`: only in acknowledgement files. */
  context?: 'ack';
  note?: string;
}

const publisherRoles = [...getLookupSet('publisherRoles')];
const writerRoles = getLookupSet('writerRoles').filter((role) => !publisherRoles.includes(role));
const nonRomanTitleTypes = ['NAT', 'OT'];

export const ediFieldBindings: EdiFieldBinding[] = [
  {
    id: 'senderIdentifier',
    path: 'header.senderIdentifier',
    source: [{ records: ['HDR'], field: 'SenderIdentifier' }],
    charset: 'ascii',
  },
  {
    id: 'senderName',
    path: 'header.senderName',
    source: [{ records: ['HDR'], field: 'SenderName' }],
    charset: 'ascii',
  },
  {
    id: 'characterSet',
    path: 'header.characterSet',
    source: [{ records: ['HDR'], field: 'CharacterSet' }],
    charset: 'ascii',
  },
  {
    id: 'softwarePackage',
    path: 'header.softwarePackage',
    source: [{ records: ['HDR'], field: 'SoftwarePackage' }],
    charset: 'ascii',
  },
  {
    id: 'softwarePackageVersion',
    path: 'header.softwarePackageVersion',
    source: [{ records: ['HDR'], field: 'SoftwarePackageVersion' }],
    charset: 'ascii',
  },
  {
    id: 'workTitle',
    path: 'works[].titles[].value',
    where: { type: ['TT'] },
    source: [{ records: ['NWR', 'REV'], field: 'WorkTitle' }],
    charset: 'titles',
  },
  {
    id: 'alternateTitle',
    path: 'works[].titles[].value',
    whereNot: { type: ['TT', ...nonRomanTitleTypes] },
    source: [{ records: ['ALT'], field: 'AlternateTitle' }],
    charset: 'titles',
  },
  {
    id: 'nonRomanTitle',
    path: 'works[].titles[].value',
    where: { type: nonRomanTitleTypes },
    source: [{ records: ['NAT'], field: 'Title' }],
    charset: 'any',
    note: 'OT is written to CWR EDI as a NAT record with title type OT.',
  },
  {
    id: 'writerName',
    path: 'works[].parties[].name',
    where: { role: writerRoles },
    nested: 'representedBy',
    source: [
      { records: ['SWR', 'OWR'], field: 'WriterFirstName' },
      { records: ['SWR', 'OWR'], field: 'WriterLastName' },
    ],
    charset: 'names',
    note: 'First name and last name are separate EDI fields. A converter that still has both checks each part.',
  },
  {
    id: 'publisherName',
    path: 'works[].parties[].name',
    where: { role: publisherRoles },
    nested: 'representedBy',
    source: [{ records: ['SPU', 'OPU', 'PWR'], field: 'PublisherName' }],
    charset: 'names',
    note: 'PA is both a writer designation and a publisher type; it is checked as a publisher.',
  },
  {
    id: 'writerNameDomestic',
    path: 'works[].parties[].nameDomestic',
    where: { role: writerRoles },
    nested: 'representedBy',
    source: [
      { records: ['NWN'], field: 'WriterFirstName' },
      { records: ['NWN'], field: 'WriterLastName' },
    ],
    charset: 'any',
  },
  {
    id: 'publisherNameDomestic',
    path: 'works[].parties[].nameDomestic',
    where: { role: publisherRoles },
    nested: 'representedBy',
    source: [{ records: ['NPN'], field: 'PublisherName' }],
    charset: 'any',
  },
  {
    id: 'partyId',
    path: 'works[].parties[].partyId',
    nested: 'representedBy',
    source: [{ records: ['SPU', 'OPU', 'SWR', 'OWR'], field: 'InterestedPartyNumber' }],
    charset: 'ascii',
  },
  {
    id: 'partyAgreementNumber',
    path: 'works[].parties[].agreementNumber.value',
    nested: 'representedBy',
    source: [{ records: ['SPU', 'OPU'], field: 'SubmitterAgreementNumber' }],
    charset: 'ascii',
    note: 'The society-assigned agreement number has the same length.',
  },
  {
    id: 'territoryAgreementNumber',
    path: 'works[].parties[].territories[].agreementNumber.value',
    nested: 'representedBy',
    source: [{ records: ['SPU', 'OPU'], field: 'SubmitterAgreementNumber' }],
    charset: 'ascii',
    note: 'The society-assigned agreement number has the same length.',
  },
  {
    id: 'submitterWorkId',
    path: 'works[].identifiers[].value',
    where: { type: ['submitterWorkId'] },
    source: [{ records: ['NWR', 'REV'], field: 'SubmitterWorkNumber' }],
    charset: 'ascii',
  },
  {
    id: 'workIdentifier',
    path: 'works[].identifiers[].value',
    whereNot: { type: ['submitterWorkId'] },
    source: [{ records: ['XRF'], field: 'Identifier' }],
    charset: 'ascii',
  },
  {
    id: 'identifierSourceName',
    path: 'works[].identifiers[].source.name',
    source: [{ records: ['HDR'], field: 'SenderName' }],
    charset: 'ascii',
  },
  {
    id: 'recordingTitle',
    path: 'works[].recordings[].title',
    source: [{ records: ['REC'], field: 'RecordingTitle' }],
    charset: 'titles',
  },
  {
    id: 'recordingVersion',
    path: 'works[].recordings[].version',
    source: [{ records: ['REC'], field: 'VersionTitle' }],
    charset: 'titles',
  },
  {
    id: 'isrc',
    path: 'works[].recordings[].isrc[]',
    source: [{ records: ['REC'], field: 'ISRC' }],
    charset: 'ascii',
  },
  {
    id: 'releaseTitle',
    path: 'works[].recordings[].releases[].title',
    source: [{ records: ['REC'], field: 'AlbumTitle' }],
    charset: 'titles',
  },
  {
    id: 'releaseLabel',
    path: 'works[].recordings[].releases[].label',
    source: [{ records: ['REC'], field: 'RecordLabel' }],
    charset: 'ascii',
    note: 'Album Label has the same length.',
  },
  {
    id: 'releaseCatno',
    path: 'works[].recordings[].releases[].catno',
    source: [{ records: ['REC'], field: 'ReleaseCatalogNumber' }],
    charset: 'ascii',
  },
  {
    id: 'ean',
    path: 'works[].recordings[].releases[].ean[]',
    source: [{ records: ['REC'], field: 'EAN' }],
    charset: 'ascii',
  },
  {
    id: 'ackCreationTitle',
    path: 'works[].messages.creationTitle',
    source: [{ records: ['ACK'], field: 'CreationTitle' }],
    charset: 'titles',
    context: 'ack',
  },
  {
    id: 'ackSubmitterCreationNumber',
    path: 'works[].messages.submitterCreationNumber',
    source: [{ records: ['ACK'], field: 'SubmitterCreationNumber' }],
    charset: 'ascii',
    context: 'ack',
  },
  {
    id: 'ackRecipientCreationNumber',
    path: 'works[].messages.recipientCreationNumber',
    source: [{ records: ['ACK'], field: 'RecipientCreationNumber' }],
    charset: 'ascii',
    context: 'ack',
  },
  {
    id: 'messageText',
    path: 'works[].messages.msgs[].message',
    source: [{ records: ['MSG'], field: 'MessageText' }],
    charset: 'ascii',
    context: 'ack',
  },
];
