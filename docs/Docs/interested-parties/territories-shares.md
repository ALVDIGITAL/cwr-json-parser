---
appearance:
  table_of_contents: default
category:
  uri: Docs
parent:
  uri: interested-parties
position: 0
privacy:
  view: public
slug: territories-shares
title: Territories & Shares
---
Territory entries appear in `parties[].territories[]` (v1.0). **Collection** shares are tied to TIS codes; **ownership** shares are not.

***

## Ownership vs collection (important)

| `shareTypes[].type` | CWR source records | TIS on `territory` |
| ------------------- | ------------------ | ------------------ |
| `"own"`             | `SWR`, `OWR`, `SPU`, `OPU` | **None**. Always `include: []`, `exclude: []` |
| `"coll"`            | `SWT`, `OWT`, `SPT`, `OPT` | **Yes**. `include` / `exclude` from the territory record |

Converters must keep these in **separate** `territories[]` entries when both exist. Do not merge `own` into a collection row that carries TIS codes such as `2136` (World).

**Sub-publishers** (`SE`, `AM`, `PA`) carry only **`coll`** territories (from `SPT` / `OPT`). They must not carry `shareTypes[].type: "own"` in v1.0. Only **original publishers** (`role: "E"`) and **writers** carry ownership shares.

***

## Territory Entry Object

| Field               | Type      | Req | Description                                                                                                                                           |
| ------------------- | --------- | --- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| `territory.include` | string\[] | M   | TIS Numeric Codes for **collection** scope. For an **`own`** entry, both `include` and `exclude` are `[]`. `["2136"]` = World when used for `coll`. |
| `territory.exclude` | string\[] | M   | TIS Numeric Codes excluded from **collection** scope. Use `[]` when nothing is excluded                                                              |
| `shareTypes`        | array     | M   | An entry with `"own"` must contain only that one share type (enforced by the schema). Converters should write one share type per entry             |
| `agreementNumber`   | object    | O   | Agreement number for this territory: `{ source?, value }`. From CWR: take `SubmitterAgreementNumber`, else `SocietyAssignedAgreementNumber`, from `SPU`/`OPU` (own entry and new collection entries of that publisher) or `SPT`/`OPT` (that entry). For `SPU`/`OPU`, `source` is the publisher's affiliation society; `SPT`/`OPT` have no society field, so `source` is omitted |

TIS codes may be copied as they appear in the EDI field (usually 4 digits, zero-padded, e.g. `"0276"`). The schema accepts both the padded and unpadded form (`"0276"` and `"276"`).

**Merging collection rows.** Converters should combine `SPT` / `OPT` / `SWT` / `OWT` rows for the same party when they carry the same share values: the TIS codes accumulate in one entry's `include` / `exclude`. A territory row with all shares `0` should add its TIS code to the party's most recent collection entry. Only when the party has no collection entry yet does it create one, with all three shares at `0`.

***

## shareTypes Entry

| Field    | Type   | Req | Description                                     |
| -------- | ------ | --- | ----------------------------------------------- |
| `type`   | string | M   | `"own"` (ownership) or `"coll"` (collection)    |
| `shares` | array  | M   | One entry per rights type: `pr`, `mr`, `sr`, in that order. A right without a share has `value: 0` |

### Zero shares

Write all three rights in every `own` and `coll` block, also when the value is `0`. Most `sr` values are `0`; write them anyway. A zero `own` share keeps its `society`: a writer affiliated with a mechanical society but holding no mechanical share has `{ "rightsType": "mr", "value": 0, "society": "..." }`. Files written to format `1.0.1` omit zero shares, so readers must treat a missing right as `0`.

***

## Share Object

| Field        | Type   | Req | Description                                                                                                          |
| ------------ | ------ | --- | -------------------------------------------------------------------------------------------------------------------- |
| `rightsType` | string | M   | `"pr"`, `"mr"`, or `"sr"`                                                                                            |
| `value`      | number | M   | Share as a decimal percentage (0–100). Raw CWR share field divided by 100, e.g. CWR `05000` → `50`. A blank CWR share field is `0`. Zero shares are written, not omitted |
| `society`    | string | O   | Affiliation society code for this share (e.g., `"035"` = GEMA, `"052"` = PRS). Present on `own` shares from `SWR`/`OWR`/`SPU`/`OPU`; `coll` shares carry none because territory records have no society fields. Each share takes the field for its own rights type: `pr` from `PR Affiliation Society #`, `mr` from `MR Society`, `sr` from `SR Society`. Never fill it from another rights type's field. Blank and `000` are omitted; other codes, including `099`, are copied as they appear |

***

## own vs coll

| Type     | Source records             | Meaning                                               |
| -------- | -------------------------- | ----------------------------------------------------- |
| `"own"`  | `SPU`, `OPU`, `SWR`, `OWR` | Declared **ownership** percentage (not territory-scoped in JSON) |
| `"coll"` | `SPT`, `OPT`, `SWT`, `OWT` | **Collection** right in the TIS scope on that entry     |

### Files with only one share type

A file may carry `own` and `coll` shares, only `own`, or only `coll`. The schema accepts each. Senders should always include `own`: ownership is the core of a registration (every `SWR`, `OWR`, `SPU` and `OPU` record carries it), and a file without `own` shares cannot be written back to CWR EDI. `coll` entries are added where collection differs from ownership or must be stated per territory.

A party without `coll` entries is not an error. A non-controlled publisher often has none.

***

## Example: different collection shares in one country

A party collects one share in Germany (`0276`) and another everywhere else. Write two `coll` entries: World (`2136`) excluding Germany, and Germany alone. The entries don't overlap, and together they cover the world. The `own` entry stays without TIS codes.

```json
"territories": [
  {
    "territory": { "include": [], "exclude": [] },
    "shareTypes": [
      {
        "type": "own",
        "shares": [
          { "rightsType": "pr", "value": 33.33, "society": "035" },
          { "rightsType": "mr", "value": 33.33, "society": "035" },
          { "rightsType": "sr", "value": 0 }
        ]
      }
    ]
  },
  {
    "territory": { "include": ["2136"], "exclude": ["0276"] },
    "shareTypes": [
      {
        "type": "coll",
        "shares": [
          { "rightsType": "pr", "value": 50 },
          { "rightsType": "mr", "value": 50 },
          { "rightsType": "sr", "value": 0 }
        ]
      }
    ]
  },
  {
    "territory": { "include": ["0276"], "exclude": [] },
    "shareTypes": [
      {
        "type": "coll",
        "shares": [
          { "rightsType": "pr", "value": 33.33 },
          { "rightsType": "mr", "value": 33.33 },
          { "rightsType": "sr", "value": 0 }
        ]
      }
    ]
  }
]
```

A recipient that imports collection shares for selected territories picks the entry whose `include` minus `exclude` covers them.

***

## Example (writer + E publisher + SE sub-publisher)

```json
"territories": [
  {
    "territory": { "include": [], "exclude": [] },
    "shareTypes": [
      {
        "type": "own",
        "shares": [
          { "rightsType": "pr", "value": 50, "society": "010" },
          { "rightsType": "mr", "value": 0 },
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
          { "rightsType": "pr", "value": 50 },
          { "rightsType": "mr", "value": 0 },
          { "rightsType": "sr", "value": 0 }
        ]
      }
    ],
    "agreementNumber": { "source": "010", "value": "AG-0042" }
  }
]
```

Sub-publisher (`SE`), collection only:

```json
"territories": [
  {
    "territory": { "include": ["250"], "exclude": [] },
    "shareTypes": [
      {
        "type": "coll",
        "shares": [
          { "rightsType": "pr", "value": 50 },
          { "rightsType": "mr", "value": 0 },
          { "rightsType": "sr", "value": 0 }
        ]
      }
    ]
  }
]
```

***

## TIS codes

Territory codes follow the CISAC TIS standard. They apply to **`coll`** entries, not to **`own`** ownership rows.