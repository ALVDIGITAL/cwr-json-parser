---
appearance:
  table_of_contents: default
category:
  uri: Docs
content:
  excerpt: >-
    This section defines the top-level CWR-JSON document structure and the
    metadata used to identify the sender, creation/transmission timestamps, and
    originating software.
position: 6
privacy:
  view: public
slug: header-metadata
title: Header Metadata
---
## Top-level object

Every CWR-JSON file is a single JSON object (outline, not valid JSON):

```text
{
  "header": { ... },
  "works":  [ ... ]
}
```

| Key       | Type   | Req | Description                                                                  |
| --------- | ------ | --- | ---------------------------------------------------------------------------- |
| `header`  | object | O   | File-level metadata from the CWR `HDR` record, plus optional sender-supplied fields |
| `works`   | array  | M   | One object per `NWR` / `REV` / `ACK` transaction                             |

No other root properties are allowed. In format `1.0.1` this includes `$schema`: a file with a root `$schema` fails validation (see [Schema Validation](/docs/schema-validation#declaring-the-schema-version)).

***

## File-level validation

| Rule                                                                                                | Rejection |
| --------------------------------------------------------------------------------------------------- | --------- |
| File must be parseable as valid JSON                                                                | ER        |
| `works` must be present and an array                                                                | ER        |
| Each work must include `messages`, with `schema` and `schemaDescription`                            | TR / RR   |
| Transactions from multiple submitters cannot be co-mingled in one logical submission                | ER        |

> CWR-JSON is a JSON document, not a sequence of EDI records. Validation refers to JSON structure and semantics, not “first line = HDR”.

***

## HDR → `header`

The `header` object is derived from the CWR `HDR` record. Converters map these fields:

| Field              | Type   | Req | CWR Source         | Description                                                                                        |
| ------------------ | ------ | --- | ------------------ | -------------------------------------------------------------------------------------------------- |
| `senderIdentifier` | string | O   | `SenderIdentifier` | Who sends the file. See [Sender identifier](#sender-identifier)                                     |
| `senderName`       | string | O   | `SenderName`       | Legal name of the sending entity                                                                   |
| `creationDate`     | string | O   | `CreationDate`     | Format: `YYYYMMDD`                                                                                 |
| `creationTime`     | string | O   | `CreationTime`     | Format: `HHMMSS`                                                                                   |
| `version`          | string | O   | `Version`          | **CWR EDI version** from the source file (e.g. `"2.1"`, `"2.2"`) — not the CWR-JSON format version |
| `softwarePackage`  | string | O   | `SoftwarePackage`  | Software that generated the source file                                                            |
| `conventions`      | object | O   | —                  | File-level writer and publisher representation, and whether the file follows CWR EDI limits. Not mapped from `HDR`. Set on the JSON file. |
| `tags`             | array  | O   | —                  | File-level tags. `{ name, value[] }`. Not mapped from `HDR`. Set on the JSON file.                 |

Write each `HDR` field only when it is present in the source `HDR`. A short (CWR 2.1-length) `HDR` has no `version` or `softwarePackage`, so those keys are absent.

The schema also allows `transmissionDate`, `characterSet`, `revision` and `softwarePackageVersion`. They correspond to the `HDR` fields of the same names. Format `1.0.1` does not require them, and the examples on these pages do not include them.

### Sender identifier

`senderIdentifier` follows the CWR 2.2 Revision 3 `HDR.SenderIdentifier` (11 characters):

| Sender | `senderIdentifier` |
| --- | --- |
| Publisher or writer | Its 11-digit IPI Name Number, with no prefix |
| Society | `SO` + `000000` + 3-digit CISAC society code, e.g. `SO000000058` |
| Administrative agency | The IPI Name Number of the publisher it submits for, or `AA` + `000000` + 3-digit society code |

It is the sender's identity, not an account or customer number in a receiving system. A file written without a CWR EDI source follows the same rule.

One file has one sender. A system that sends for several publishers writes one file per publisher. The same value is the `source.value` of every `submitterWorkId` in the file (see [Identifiers](/docs/titles-identifiers-messages-flags#identifiers)).

`PB000000TST` in the examples is a test value from an older CWR layout, not a real sender.

### Mapped from CWR EDI vs supplied by the sender

| Mapped from CWR EDI | Supplied by the sender on the JSON file |
| --- | --- |
| `header.senderIdentifier`, `senderName`, `creationDate`, `creationTime`, `version`, `softwarePackage` (from `HDR`) | `header.conventions` |
| Everything under `works[]` except the items in the right column | `header.tags`, `works[].messages.tags`, `recordings[].tags`, `recordings[].releases[].tags` |
| | `messages.schema`, `messages.schemaDescription` (set by the converter on every work) |

### `header.conventions`

Optional. When present, `writerControl` and `publisherShare` are required; `strictEdi` is optional. Not mapped from CWR EDI; the sender sets it on the JSON file.

Omit `conventions` when the file mixes representations, for example when some works list a writer as both `SWR` and `OWR` and others do not. A file without `conventions` makes no claim about how writers and publisher shares are represented; the recipient reads each work as it is.

| Field             | Values                              | Meaning                                                                                          |
| ----------------- | ----------------------------------- | ------------------------------------------------------------------------------------------------ |
| `writerControl`   | `swrOnly`, `swrOwr`                 | `swrOnly`: writer is SWR only, with publisher relationships on that writer. `swrOwr`: the same writer may also appear as OWR. |
| `publisherShare`  | `summed`, `perWriterChain`          | `summed`: one publisher share can cover several writers. `perWriterChain`: one publisher share per writer chain. |
| `strictEdi`       | `yes`, `no`                         | `yes`: the file follows CWR EDI limits. `no`: the file keeps the source share picture beyond those limits. See below. |

```json
"header": {
  "conventions": {
    "writerControl": "swrOnly",
    "publisherShare": "perWriterChain",
    "strictEdi": "yes"
  }
}
```

#### `publisherShare`

`publisherShare` describes an original publisher (`E`) that appears in the `representedBy[]` of more than one writer in the same work. It says how to count those copies:

| Value | An `E` at `own` `pr` 49 under 8 writers means |
| --- | --- |
| `summed` | One share of 49% for the work. Each copy repeats the same total; count it once. |
| `perWriterChain` | Eight shares, one per writer chain. Add them up. |

With `summed`, the copies of one publisher must carry the same `own` values. Store the share once and link it to each writer that lists it.

The value does not affect an `E` that appears only once in the work, under one writer or at the top level of `parties[]` (an original publisher no writer links to). Such a publisher has one share under either value. A file that declares `perWriterChain` may therefore list a publisher whose share is known only as a total, once, at the top level.

#### `strictEdi`

Declares whether the free text in the file stays within CWR EDI limits. The schema accepts the same values either way; it does not check lengths or character sets.

The value describes one file. A sender may send `"yes"` in one file and `"no"` in another, for example for different recipients. Recipients read it from each file and do not assume a value per sender.

- `"yes"`: the file follows CWR EDI. Free text stays within the EDI field lengths and the CIS character set (ASCII, or the set named in `header.characterSet`). Work titles fit the 60-character title fields. Party names fit writer first name (30), writer last name (45) and publisher name (45), and use the Names section of that character set. Non-Roman titles and names are in `NAT` titles and in `nameDomestic` / `nameScript`, not in the Roman title and `name` fields.
- `"no"`: the file keeps the source share picture as it is. Work titles may be longer than 60 characters. Work titles and party names may use any characters. The same applies to every other free-text field that CWR EDI limits by length or character set (alternate titles, recording and album titles, display artist, sender name, and the rest). A recipient cannot write such a file back to CWR EDI without truncating or replacing characters.
- Omitted: no claim. The recipient reads each field as it is.

##### Field limits for `strictEdi = "yes"`

With `"yes"`, every value below must stay within its maximum length and character class. Lengths count characters, not bytes. The CWR EDI field is the one the value maps to; its length is the field size in CWR 2.2 Revision 3.

Character classes:

- **Titles** / **Names**: the Titles or Names section of the CIS character set (SR06-1311) named in `header.characterSet`; ASCII when `characterSet` is omitted.
- **CIS set**: any character of that character set.
- **Any**: any UTF-8 text. Used for non-Roman text, which CWR EDI carries in `NAT`, `NWN` and `NPN` records.

| JSON field | Applies to | CWR EDI field | Max | Characters |
| --- | --- | --- | --- | --- |
| `header.senderIdentifier` | | `HDR.SenderIdentifier` | 11 | CIS set |
| `header.senderName` | | `HDR.SenderName` | 45 | CIS set |
| `header.characterSet` | | `HDR.CharacterSet` | 15 | CIS set |
| `header.softwarePackage` | | `HDR.SoftwarePackage` | 30 | CIS set |
| `header.softwarePackageVersion` | | `HDR.SoftwarePackageVersion` | 30 | CIS set |
| `titles[].value` | `type` `TT` | `NWR` / `REV.WorkTitle` | 60 | Titles |
| `titles[].value` | `type` `NAT` or `OT` | `NAT.Title` | 640 | Any |
| `titles[].value` | every other `type` | `ALT.AlternateTitle` | 60 | Titles |
| `parties[].name` | writer roles | `SWR` / `OWR` First Name (30) + space + Last Name (45) | 76 | Names |
| `parties[].name` | publisher roles (`E`, `SE`, `AM`, `PA`, `AQ`, `ES`, `OP`) | `SPU` / `OPU` / `PWR.PublisherName` | 45 | Names |
| `parties[].nameDomestic` | writer roles | `NWN` First Name (160) + space + Last Name (160) | 321 | Any |
| `parties[].nameDomestic` | publisher roles | `NPN.PublisherName` | 480 | Any |
| `parties[].partyId` | | Interested Party # | 9 | CIS set |
| `parties[].agreementNumber.value` | | `SPU` / `OPU.SubmitterAgreementNumber` | 14 | CIS set |
| `parties[].territories[].agreementNumber.value` | | `SPU` / `OPU.SubmitterAgreementNumber` | 14 | CIS set |
| `identifiers[].value` | `type` `submitterWorkId` | `NWR` / `REV.SubmitterWorkNumber` | 14 | CIS set |
| `identifiers[].value` | every other `type` | `XRF.Identifier` | 14 | CIS set |
| `identifiers[].source.name` | | `HDR.SenderName` | 45 | CIS set |
| `recordings[].title` | | `REC.RecordingTitle` | 60 | Titles |
| `recordings[].version` | | `REC.VersionTitle` | 60 | Titles |
| `recordings[].isrc[]` | | `REC.ISRC` | 12 | CIS set |
| `recordings[].releases[].title` | | `REC.AlbumTitle` | 60 | Titles |
| `recordings[].releases[].label` | | `REC.RecordLabel` | 60 | CIS set |
| `recordings[].releases[].catno` | | `REC.ReleaseCatalogNumber` | 18 | CIS set |
| `recordings[].releases[].ean[]` | | `REC.EAN` | 13 | CIS set |
| `messages.creationTitle` | acknowledgements | `ACK.CreationTitle` | 60 | Titles |
| `messages.submitterCreationNumber` | acknowledgements | `ACK.SubmitterCreationNumber` | 20 | CIS set |
| `messages.recipientCreationNumber` | acknowledgements | `ACK.RecipientCreationNumber` | 20 | CIS set |
| `messages.msgs[].message` | acknowledgements | `MSG.MessageText` | 150 | CIS set |

- The party rows apply at every depth of `representedBy`.
- A writer `name` is the first name and the last name joined by one space. A converter that has the two parts separately must keep the first name within 30 and the last name within 45 characters, not only the total of 76.
- `PA` is both a writer designation and a publisher type. A party with role `PA` follows the publisher limit of 45.

### `header.tags`

Optional. Not mapped from the CWR `HDR` record. The sender sets them on the JSON file. Each tag is a `name` plus a `value` string array with at least one string. Parties who agree on a name can carry extra fields without a format change. A file-level example:

```json
"header": {
  "tags": [{ "name": "custom", "value": ["example"] }]
}
```

### Example

`header` for the CWR 2.2 `HDR` of `BC-key008.V22` (see [Examples](/docs/examples)):

```json
"header": {
  "senderIdentifier": "PB000000TST",
  "senderName": "CWR-JSON TEST FIXTURE",
  "creationDate": "20260101",
  "creationTime": "120000",
  "version": "2.2",
  "softwarePackage": "CWR-JSON PLAYGROUND"
}
```

### Field-level validation

- `creationDate` and `creationTime`, when present, must conform to `YYYYMMDD` / `HHMMSS`. **(FR)**
- `version`, when present, should be a recognised CWR EDI version string from the source transmission. **(FR)**

***

## Data element types

All field values follow these type rules:

| Code | JSON type | Rules                                                                                                              |
| ---- | --------- | ------------------------------------------------------------------------------------------------------------------ |
| A    | string    | Valid UTF-8. Alphabetic codes in UPPER CASE.                                                                       |
| B    | boolean   | `true` or `false` (not `"Y"` / `"N"`)                                                                              |
| D    | string    | Date format `YYYYMMDD`. An unknown `releaseDate` (CWR date blank or `00000000`) is `""`. Omit other optional dates when unknown. Write a mandatory unknown date as `"00000000"`. |
| N    | number    | Decimal percentage, e.g., `50.00`. Omit if null and optional.                                                      |
| T    | string    | Time/duration format `HHMMSS` (24-hour). Omit if null and optional.                                                |
| L    | string    | Lookup value. Valid values from a code table — see [Role Codes & related tables](/docs/role-codes-rights-title-types). |

### Optional fields

Optional fields (Req = **O**) **must be omitted** from the JSON object if they have no value — do not include them as `null`. Two fields are the exception: a party's `ipi` and a release's `releaseDate` are written as `""` when the CWR value is blank or zero-filled.

```jsonc
// ✅ Correct — omit optional fields with no value
{ "senderIdentifier": "EMI", "creationDate": "20260101" }

// ❌ Wrong — do not include null optional fields
{ "senderIdentifier": "EMI", "creationDate": "20260101", "characterSet": null }
```

<br />
