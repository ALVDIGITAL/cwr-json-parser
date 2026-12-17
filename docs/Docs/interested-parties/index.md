---
appearance:
  table_of_contents: default
category:
  uri: Docs
position: 4
privacy:
  view: public
slug: interested-parties
title: Interested Parties
---
The `parties` array is the **ownership and collection view** of a work. It lists interested parties: writers at the top level, with original publishers and sub-publishers nested via `representedBy`. **Ownership** (`own`) and **collection** (`coll`) shares both use `territories[]`, but only **collection** is tied to TIS codes; see [Territories & Shares](/docs/territories-shares#ownership-vs-collection-important).

***

## Structure

```
parties[]
  Writer (SWR / OWR)
  ├── role, name, ipi, partyId, controlled
  ├── nameDomestic, nameScript         ← from NWN/NOW records
  ├── roleSplitM, roleSplitT           ← GEMA GW (CA writers only)
  ├── territories[]                    ← own (no TIS) + coll (TIS-scoped) entries
  └── representedBy[]
        Original Publisher (role = E)
        ├── role, name, ipi, ...
        ├── relinquishment             ← CWR 2.2 Rev3 (PWR)
        ├── territories[]
        └── representedBy[]
              Sub-Publisher (role = SE / AM / PA)
              ├── role, name, ipi, ...
              └── territories[]
```

***

## Parties Object

Used throughout `parties[]` and inside `representedBy[]`.

| Field             | Type   | Req | Description                                                                                        |
| ----------------- | ------ | --- | -------------------------------------------------------------------------------------------------- |
| `role`            | string | M   | Role code. See [Role Codes](/docs/role-codes-rights-title-types#role-codes)                           |
| `roleName`        | string | O   | Reserved. Allowed by the schema but has no CWR EDI source in format `1.0.2`. Converters should omit it |
| `name`            | string | O   | Party name. Writers: `WriterFirstName` + space + `WriterLastName` (e.g. `"BILLY JOE SHAVER"`). Publishers: `PublisherName` |
| `ipi`             | string | O   | IPI Name Number: exactly 11 digits, or `""` when unknown. From CWR: `SWR`/`OWR.IPINameNumber` or `SPU`/`OPU.IPInameNumber`. Write `""` when the CWR field is blank or zero-filled (`00000000000`); do not write zeros or an IPI Base Number |
| `partyId`         | string | O   | Interested Party Number from the source CWR record: the **sender's** own number for the party. See [Party numbers](#party-numbers) |
| `controlled`      | string | O   | `"yes"` if controlled by the **sender** of the file (SPU/SWR/SPT/SWT); `"no"` otherwise. See [Which parties to list](#which-parties-to-list) |
| `nameDomestic`    | string | O   | Non-Roman alphabet name from `NWN` / `NOW` / `NPN` records                                         |
| `nameScript`      | string | O   | Language/script code for `nameDomestic` (e.g., `"JA"`, `"ZH"`, `"KO"`)                             |
| `territories`     | array  | O   | Share breakdown: `own` without TIS scope, `coll` per TIS. See [Territories & Shares](/docs/territories-shares) |
| `representedBy`   | array  | O   | Publishers/sub-publishers in the ownership chain, using the same Participant structure                      |
| `roleSplitM`      | number | O   | GEMA GW: music (composition) percentage of the work's music/text split (0–100). Only on `CA` writers. See [Music and text split](#music-and-text-split) |
| `roleSplitT`      | number | O   | GEMA GW: text (lyrics) percentage of the work's music/text split (0–100). Only on `CA` writers.    |
| `relinquishment`  | object | O   | CWR 2.2 Rev3 relinquishment from `PWR`. See [Sound Recordings](/docs/sound-recordings#relinquishment) |
| `agreementNumber` | object | O   | Reserved at party level. Allowed by the schema but has no CWR EDI source in format `1.0.2`. Converters should omit it and write agreement numbers on `territories[]` entries (see [Territories & Shares](/docs/territories-shares)) |
| `shares`          | array  | O   | Reserved. Allowed by the schema but has no CWR EDI source in format `1.0.2`. Converters should omit it and write shares under `territories[].shareTypes[]` |

***

## Publisher nesting rules

Converters must place publishers inside `representedBy[]` chains. The only publishers allowed at the top level of `parties[]` are original publishers (`E`) that no `PWR` links to a writer.

| CWR role                 | Position                                     |
| ------------------------ | -------------------------------------------- |
| `E` (Original Publisher) | Inside the writer's `representedBy[]` when a `PWR` links them; otherwise at the top level of `parties[]` |
| `SE` / `AM` / `PA`       | Inside the `representedBy[]` of the preceding `E` in the same `SPU` / `OPU` block |

**Building chains from `SPU` / `OPU` records:**

- `PublisherType = E` starts a new publisher chain.
- `PublisherType` `SE`, `AM` or `PA` goes into the `representedBy[]` of the current chain's `E`. Add the same sub-publisher (same Interested Party Number) only once per chain.
- `SPU` and `OPU` chains are separate: an `SE` / `AM` / `PA` in an `OPU` block attaches only to an `E` in that block.

**`PWR` records** link a writer to a publisher chain by `PublisherSequenceNumber` and `PublisherIPNumber`. Put the linked `E` (with its sub-publishers) in that writer's `representedBy[]`. A `PWR` may point to an `SPU` or an `OPU` chain, so a controlled writer (`SWR`) can be represented by a non-controlled publisher (`controlled: "no"`), and the reverse. Resolve each `PWR` as follows:

1. The chain in the writer's own block (`SPU` for `SWR`, `OPU` for `OWR`) whose sequence number and IP number both match.
2. The chain in the other block whose sequence number and IP number both match.
3. The chain in the writer's own block that matches the sequence number alone, then the IP number alone.
4. The chain in the other block that matches the IP number alone.

Do not match on the sequence number alone in the other block: `SPU` and `OPU` sequence numbers may overlap.

A file written without a CWR EDI source follows the same positions: an `E` goes under each writer it represents. An `E` whose link to a writer is not known, for example because the sender holds only the publisher's total share, goes once at the top level of `parties[]`. See [`publisherShare`](/docs/header-metadata#publishershare) for how a publisher repeated under several writers is counted.

***

## Which parties to list

A work lists every writer and original publisher that owns a share, controlled or not, so that ownership adds up to 100% per right. A recipient needs the whole picture, not only the sender's part.

`controlled` describes the sender's control: `"yes"` for the parties the sender (or the publisher it submits for) controls, `"no"` for all others. It says nothing about the recipient. A recipient decides from its own data which parties it controls.

A writer with no IPI Name Number and no society, for example a public-domain writer, is listed with `"ipi": ""` and without `society` on its shares. Its `partyId` lets a recipient recognise it in later files.

## Party numbers

`partyId` is the sender's own number for the party (in CWR: the Interested Party Number). Senders should keep it the same for a party in every file. Recipients must not look it up as one of their own party numbers; they keep it as the sender's number for that party. Numbers that other systems gave the party have no field in format `1.0.2`. The IPI Name Number is the identifier that all systems share.

## Music and text split

`roleSplitM` and `roleSplitT` carry the split of the work between music and text under the GEMA rules, for example `64` / `36` or `50` / `50`. They appear only on `CA` writers. When a work has several `CA` writers, each carries the same values. The two values add up to 100.

A work with separate composers (`C`) and authors (`A`) has no split field; their ownership shares already show it. Format `1.0.2` has no field for a party's percentage within its role. Each party's share of the work is in its `own` shares (see [Territories & Shares](/docs/territories-shares)).

***

## Ownership vs collection territories

| Party | `own` in `territories[]` | `coll` in `territories[]` |
| ----- | ------------------------ | ------------------------- |
| Writer (`SWR`/`OWR`) | Yes, `territory.include` / `exclude` are `[]` | Yes, TIS from `SWT`/`OWT` |
| Original publisher (`E`) | Yes, empty TIS scope | Yes, TIS from `SPT`/`OPT` (if present) |
| Sub-publisher (`SE`/`AM`/`PA`) | **No** | Yes, TIS from `SPT`/`OPT` (if present) |

There is **no** default World (`2136`) row for ownership. If there are no `SPT`/`OPT`/`SWT`/`OWT` records, a party may have only an **`own`** entry with empty TIS arrays.

***

## Example

```json
"parties": [
  {
    "role": "C",
    "name": "FREDDIE MERCURY",
    "ipi": "00000000250",
    "partyId": "00000000250",
    "controlled": "yes",
    "territories": [
      {
        "territory": { "include": [], "exclude": [] },
        "shareTypes": [
          {
            "type": "own",
            "shares": [
              { "rightsType": "pr", "value": 50.00, "society": "021" },
              { "rightsType": "mr", "value": 50.00, "society": "044" },
              { "rightsType": "sr", "value": 0 }
            ]
          }
        ]
      },
      {
        "territory": { "include": ["2136"], "exclude": [] },
        "shareTypes": [
          {
            "type": "coll",
            "shares": [
              { "rightsType": "pr", "value": 50.00 },
              { "rightsType": "mr", "value": 50.00 },
              { "rightsType": "sr", "value": 0 }
            ]
          }
        ]
      }
    ],
    "representedBy": [
      {
        "role": "E",
        "name": "EMI MUSIC PUBLISHING LTD",
        "ipi": "00000223437",
        "controlled": "yes",
        "territories": [
          {
            "territory": { "include": [], "exclude": [] },
            "shareTypes": [
              {
                "type": "own",
                "shares": [
                  { "rightsType": "pr", "value": 50.00, "society": "052" },
                  { "rightsType": "mr", "value": 0 },
                  { "rightsType": "sr", "value": 0 }
                ]
              }
            ]
          }
        ],
        "representedBy": [
          {
            "role": "SE",
            "name": "WARNER CHAPPELL MUSIC FRANCE",
            "ipi": "00000285606",
            "controlled": "no",
            "territories": [
              {
                "territory": { "include": ["250"], "exclude": [] },
                "shareTypes": [
                  {
                    "type": "coll",
                    "shares": [
                      { "rightsType": "pr", "value": 50.00 },
                      { "rightsType": "mr", "value": 0 },
                      { "rightsType": "sr", "value": 0 }
                    ]
                  }
                ],
                "agreementNumber": { "source": "058", "value": "FR-9999" }
              }
            ]
          }
        ]
      }
    ]
  }
]
```

<br />