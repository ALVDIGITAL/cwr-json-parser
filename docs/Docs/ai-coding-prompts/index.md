---
appearance:
  table_of_contents: default
category:
  uri: Docs
content:
  excerpt: >-
    Copy-paste prompts for coding agents that build a native CWR-JSON exporter
    or importer into the system that holds your musical works.
position: 10
privacy:
  view: public
slug: ai-coding-prompts
title: AI Coding Prompts
---
This page is informative. The prompts tell a coding agent (Claude Code, Cursor, Codex, …) to read the live specification and build from it; where a prompt and the specification pages differ, the specification pages win.

Each prompt runs inside the repository of the system that stores your musical works. The agent analyses the system, maps its data to CWR-JSON, asks the questions only a person can answer, and then builds, tests and documents the code. Neither prompt depends on a language or framework.

| Prompt | Builds | Status | Source |
| --- | --- | --- | --- |
| [Export prompt](#export-prompt) | An exporter that writes the system's works as CWR-JSON | Iteration 2, tested on one system | [GitHub](https://github.com/ALVDIGITAL/cwr-json-parser/blob/main/prompts/native-exporter-prompt.md) · [raw](https://raw.githubusercontent.com/ALVDIGITAL/cwr-json-parser/main/prompts/native-exporter-prompt.md) |
| [Import prompt](#import-prompt) | An importer that reads CWR-JSON files into the system | Iteration 2, tested on one system | [GitHub](https://github.com/ALVDIGITAL/cwr-json-parser/blob/main/prompts/native-importer-prompt.md) · [raw](https://raw.githubusercontent.com/ALVDIGITAL/cwr-json-parser/main/prompts/native-importer-prompt.md) |

---

## How to use

1. Open the prompt below and copy the code block (use the copy button in its top-right corner). An agent that can fetch URLs can be given the **raw** link from the table instead.
2. Optionally fill in the "Decisions already made" block at the top of the prompt.
3. Run it in a coding agent inside the repository of your system. Use a development copy of your data; the prompt tells the agent not to write to shared or production databases.

---

## Export prompt

Builds an exporter that maps the system's own data model straight to CWR-JSON, without producing CWR EDI as an intermediate step, so full-length titles, names in any script and the publisher-to-writer links are kept.

[View on GitHub](https://github.com/ALVDIGITAL/cwr-json-parser/blob/main/prompts/native-exporter-prompt.md) · [Raw file](https://raw.githubusercontent.com/ALVDIGITAL/cwr-json-parser/main/prompts/native-exporter-prompt.md)

<Accordion title="Show the full export prompt" icon="fa-file-export">

```text
# Task: build a native CWR-JSON exporter for this system

You are working inside the codebase of a system that stores musical works and their rights holders. Build an
exporter that writes those works as **CWR-JSON**, the JSON encoding of the CISAC Common Works Registration format.

"Native" means: map this system's own data model straight to CWR-JSON. Never produce CWR EDI (fixed-width `.V21` /
`.V22` text) and convert it, not even as an intermediate step. EDI cuts titles to 60 characters and names to 45,
allows only ASCII, cuts identifiers to fixed widths and links publishers to writers through sequence numbers.
The point of a native exporter is to lose none of that.

## Decisions already made (optional, filled in by the human)

If a line is filled in, treat it as an answer and don't ask again. If it is empty, ask when you get there.

- Architecture constraints (e.g. "existing exports must not be changed"):
- Validation approach (local JSON Schema validator, remote validation API, or both):
- Which works to export, and how the export is triggered (button, API, job, CLI):
- Sender identity for `header.senderIdentifier` / `senderName`:
- Stop after phase (e.g. "5" to get only the analysis and the design):

## Ground rules

1. **The live specification is the source of truth, not your memory.** CWR-JSON changes. Fetch it in phase 1 and
   cite the page you rely on whenever you make a mapping decision.
2. **Follow this repository's own rules.** Read `AGENTS.md`, `CLAUDE.md`, `CONTRIBUTING*`, `.cursor/rules`,
   linters and existing code before writing anything. Where house rules and this prompt conflict on how to write
   code, the house rules win. Where they conflict on what the output must contain, the specification wins.
3. **Reuse business rules, don't re-derive them.** If the system already calculates shares, controlled flags,
   territories or agreement numbers (for an existing CWR EDI export, statements or a UI), call that logic.
   A second implementation of a share rule will drift from the first.
4. **Never write to shared or production data** while analysing or testing. Read-only queries only, unless the
   human explicitly allows more.
5. **Stop and ask** when a decision belongs to the human (listed in phases 4 and 5). Ask few, concrete questions
   with options and your recommendation. Don't guess silently.
6. **Keep existing contracts.** If an export endpoint, file name or response already exists, keep its shape unless
   the human agrees to change it, and find its consumers first.

## Phase 1: Load the specification

1. Read the index: `https://cwr-json.readme.io/llms.txt`. Every page is also available as markdown by adding
   `.md` to its URL, e.g. `https://cwr-json.readme.io/docs/interested-parties.md`.
2. Read these pages completely: Introduction, Changelog (including "Version governance"), Header Metadata,
   Work Metadata, Titles/Identifiers/Messages/Flags, Interested Parties, Territories & Shares, Role Codes/Rights/
   Title types, TIS Territory Codes, Sound Recordings, CWR two-way conversion, Schema Validation, Examples,
   Developer FAQ.
3. Find the **current** schema and lookup files on the "CWR-JSON Schema" page and through the API catalogue
   `GET <api host>/api/v1/schemas/versions`. At the time of writing they were:
   - schema: `https://d7ap24707c.execute-api.eu-west-1.amazonaws.com/staging/api/v1/schemas/cwr-json-schema-v1.0.schema.json`
   - lookup: `https://d7ap24707c.execute-api.eu-west-1.amazonaws.com/staging/api/v1/lookups/cwr_lookup_data_types_v1.0_r0.json`
   - remote validator: `POST https://d7ap24707c.execute-api.eu-west-1.amazonaws.com/staging/api/v1/cwr-json/validate?mode=strict&normalize=false`
     (body: the CWR-JSON document; optional header `X-Api-Key`). A valid document returns HTTP 200
     `{ ok: true, data: { valid, errors[], warnings[] } }`. An invalid document returns HTTP 422
     `{ ok: false, error, details: { valid: false, errors[] } }`: treat that as a completed validation with result
     INVALID and log the errors. Only a network failure or a response without `data` / `details` is "not validated".
4. Download the schema and inspect its `definitions` yourself. The root object allows only `header` and `works`.
5. Write a **manifest** into the repository (format up to you, e.g. JSON next to the exporter code) with: format
   version (e.g. `1.0.2`), schema filename and URL, SHA-256 of the schema file, lookup filename and revision,
   the date of the newest changelog entry you read, and the fetch date. Phase 8 compares against it.

## Phase 2: Discover the system

Find out, by reading code and (read-only) data, and write it down as a **discovery report**:

- Language, framework, data stores, how the app is deployed, how background jobs and file downloads work.
- How the system models: works and their main/alternative/non-Roman titles; ISWC and other work identifiers
  (own work number, society work numbers, other publishers' numbers); writers and their roles; original
  publishers; sub-publishers, administrators and income participants; **which publisher represents which writer**
  (and which sub-publisher belongs to which original publisher); ownership shares per right (performing,
  mechanical, synchronisation); collection shares and their territories; agreement numbers; society affiliations
  per right; IPI name numbers; non-Roman names; recordings, ISRCs, releases, EANs, catalogue numbers, labels,
  release dates; registration status (new vs. revised); AI usage or anomaly flags if any.
- **Which name field is the party's name.** Find the field the system's UI and its existing EDI export show for
  writers and publishers, and use that one. Many systems also hold a company, group, management or stage name on
  the same record; that is not the publisher's name and must not win over it.
- **Whether links and shares exist per share basis.** Publisher-writer links, sub-publisher links and shares may be
  stored separately per basis (for example ownership vs. international). Use the links and shares of the basis
  being exported; don't mix bases.
- Existing exports: is there a CWR EDI export, an older CWR-JSON path, an Excel export? Where do they compute
  shares, controlled flags and territories? Which options do users pick when exporting? Also note data the EDI
  export leaves blank or fills with placeholders although the system holds it (for example release dates); a
  native export should write it.
- Existing importers of CWR or CWR-JSON: they contain the reverse mapping and are a valuable cross-check.
- Multi-tenancy and permissions: how every query must be scoped.
- Performance traps: ORMs or entity constructors that query per row (N+1), large tables.
- Test framework, how tests are run, fixtures, CI, and the documentation conventions.

## Phase 3: Map concepts

The specification describes CWR-JSON in terms of CWR EDI records. Use this crosswalk to translate each record
into the domain concept it stands for. Then map that concept to this system's data, not to EDI.

| Domain concept | CWR EDI term in the spec | CWR-JSON location | Rules |
|---|---|---|---|
| File and sender | `HDR` | `header` | `senderIdentifier`, `senderName` = who sends the file. `creationDate` `YYYYMMDD`, `creationTime` `HHMMSS` = export time. `softwarePackage` (and `softwarePackageVersion`) = your product. `version` is the CWR **EDI** version of a source file; a native file has none, so omit it unless the human decides otherwise. Omit `revision`. Omit `characterSet` and `transmissionDate` unless meaningful. `conventions.strictEdi`: `"yes"` only when the exporter actually keeps free text within the EDI lengths and the CIS character set (titles 60, writer first/last name 30/45, publisher name 45, non-Roman text in `NAT` / `nameDomestic`); `"no"` for full text. |
| One work registration | `NWR` / `REV` transaction | one item of `works[]` | `messages.type`: `nwr` for a new registration, `rev` for a revision if the system knows the work was registered before. `messages.schema` and `messages.schemaDescription` are **required** labels set by the exporter (use the wording from the Examples page). |
| Main title | `NWR.WorkTitle` | `titles[]` `{ value, type: "TT" }` | Full length, original spelling and script. |
| Alternative titles | `ALT` | `titles[]` `{ value, type: "ALT" }` | Deduplicate equal `{value, type}`. |
| Non-Roman titles | `NAT` | `titles[]` `{ value, type: "NAT", language }` | `language` from the schema's `LanguageCode` enum. |
| ISWC | `NWR.ISWC`, `XRF` org `ISW` | `identifiers[]` one `{ "iswc": ["T-NNN.NNN.NNN-C"] }` | One entry with all ISWCs, dotted form. |
| The sender's own work number | `NWR.SubmitterWorkNumber` | `identifiers[]` `{ type: "submitterWorkId", value, source: { type: "cwrSubmitter", value: <header.senderIdentifier>, name: <header.senderName> } }` | Full value, never cut. Unique per file (`ID_UNIQUE_SUBMITTER`). |
| Society work numbers | `XRF` with numeric org | `{ type: "societyWorkId", value, source: { type: "cisacSociety", value: "<3-digit society code>" } }` | Skip society `000` / `099`. |
| Other publishers' work numbers | `XRF` with 2-3 letter org | `{ type: "publisherWorkId", value, source: { type: "cwrSubmitter", value: "<code>" } }` | |
| Writer controlled by the sender | `SWR` | top-level `parties[]`, `controlled: "yes"` | `role` from `RoleCode`. `name` = first name + space + last name. `ipi` = 11-digit IPI name number, written as `""` when unknown or all zeros (never zero-filled). `partyId` = the id the system writes as the CWR Interested Party Number (or would write, untruncated), not a display code or formatted reference. |
| Writer not controlled | `OWR` | top-level `parties[]`, `controlled: "no"` | Same fields. When the system stores a link to its publishers, nest them in its `representedBy` like for a controlled writer. Many EDI exporters write no `PWR` after an `OWR`; that is a gap of the EDI export, not a rule to copy. |
| Performers | `PER` | none | Never put performers into `parties[]`, although `PRF` is in `RoleCode`: `parties[]` holds ownership only, and schema 1.0 has no performer field. |
| Writer's non-Roman name | `NWN` / `NOW` | `nameDomestic`, `nameScript` | |
| Original publisher | `SPU` / `OPU` with type `E` | inside `representedBy[]` of **each writer it represents** | Only an `E` that represents no writer may sit at the top level of `parties[]`. `name` = the publisher's own registered name (the one the system writes in `SPU`/`OPU`), not a group, management company or stage name it is filed under. |
| Sub-publisher, administrator, income participant | `SPU` / `OPU` with type `SE` / `AM` / `PA` | inside `representedBy[]` of **its original publisher** | Never at the top level. The same sub-publisher appears once per chain. |
| Which publisher represents which writer | `PWR` | the `representedBy` nesting | Use the system's explicit link. EDI sequence numbers don't exist in a native export. A writer may have several publishers; a controlled writer may be represented by a non-controlled publisher and vice versa. |
| Ownership shares | share fields of `SWR`/`OWR`/`SPU`/`OPU` | `territories[]` entry `{ territory: { include: [], exclude: [] }, shareTypes: [{ type: "own", shares: [...] }] }` | Only writers and `E` carry `own`. `value` = percentage 0-100 as a number (`50`, not `"05000"`). Always three shares, `pr`, `mr`, `sr` in that order, with `value: 0` for a right without a share. `society` = the affiliation society **of that right** (PR society on `pr`, MR society on `mr`, SR society on `sr`), also on a zero share, omitted when blank or `000`, copied as-is otherwise (also `099`). An `own` entry holds exactly one share type and empty territory arrays. |
| Collection shares per territory | `SWT` / `OWT` / `SPT` / `OPT` | separate `territories[]` entries `{ territory: { include: [TIS...], exclude: [TIS...] }, shareTypes: [{ type: "coll", shares: [...] }] }` | TIS numeric codes (`2136` = World). `coll` shares are always `pr`, `mr`, `sr`, zeros included, and carry no `society`. Sub-publishers carry only `coll`. Territories with the same shares merge into one entry. A territory with all-zero shares adds its code to the party's latest collection entry; only a party without one gets a new entry with three zero shares. Never put a code in both `include` and `exclude`. |
| Agreement numbers | agreement fields of `SPU`/`OPU`/`SPT`/`OPT` | `territories[].agreementNumber` `{ source?, value }` | On the territory entry, not on the party. `source` = the society that assigned it, when known. |
| Publisher stops representing a writer | `PWR` relinquishment (CWR 2.2 Rev3) | `relinquishment` on the publisher | Only if the system records it. |
| Recordings and releases | `REC` | `recordings[]` `{ title, version, isrc: [...], releases: [{ title, label, releaseDate, ean: [...], catno }] }` | One recording per ISRC (merge releases of the same ISRC). `releaseDate` `YYYYMMDD`, written as `""` when unknown. ISRC and EAN must match the schema patterns; leave invalid codes out and log them. |
| Free composer/lyricist split (GEMA) | `ARI` | `roleSplitM`, `roleSplitT` | Only on `CA` writers. |
| Revocation, anomalous work, AI usage | `NWR` indicators | `messages.revocation`, `flags.anomalous`, `flags.anomalousReason`, `flags.aiUsage` | `aiUsage` only `M`, `T` or `A`. |
| Society acknowledgements | `ACK` / `MSG` | `messages.type: "ack"`, `messages.msgs[]` | Only when exporting responses received from societies. |
| Sender-supplied extras | none | `header.conventions`, `tags` on header, messages, recordings, releases | Not mapped from EDI. `conventions` only when **every** work in the file uses the same representation (see Header Metadata). |

Data with **no place in the schema** (for example duration, work type, genre, instrumentation, performers in
format 1.0.2) must not be invented as new properties: the schema rejects unknown properties. List those fields in
the mapping table as "no CWR-JSON field" and ask the human whether to drop them or carry them as `tags`.

## Phase 4: Mapping table and questions

Produce a **mapping table** with one row per schema property you will write, from `header` down to
`recordings[].releases[]`: JSON path, source in this system (table/column, method or service), transformation,
and status (`mapped`, `not available`, `set by the sender`, `no CWR-JSON field`).

Then ask the human, with your recommendation, about what you couldn't decide from code and data. Typically:

- Sender identity (`senderIdentifier` / `senderName`) and the `submitterWorkId` source value.
- Which share basis the export uses (e.g. ownership vs. international/collection basis) when the system has more
  than one, and which collection territories apply by default.
- Which works are exported (all, a selection, by status) and whether a skipped work should stop the export.
- Whether to offer `strictEdi` as an export choice (recommended: a choice in the export dialog, default `"no"`),
  and whether an existing "no PWR" style option should keep removing publisher links (and from which writers).
- Whether to write `header.conventions` and any `tags`.
- How names are written (stored spelling or upper case).
- What to do with data that has no CWR-JSON field.

## Phase 5: Design

Present a short design before writing code:

1. **Two layers.** (a) Domain to neutral work model: loads data, applies the system's existing business rules,
   produces an in-memory tree of works, parties, links, shares, territories, titles, identifiers and recordings.
   (b) Model to a versioned projection: writes the exact JSON of one CWR-JSON format version and is registered
   under that version's id. A future format version adds a projection instead of rewriting (a).
2. **Where it plugs in:** the existing export entry point if there is one (same request options, same response
   shape), otherwise a new endpoint, job or CLI command following house conventions.
3. **Reuse:** name the existing functions that compute shares, controlled flags, territories and agreement numbers,
   and how you call them without changing their behaviour for existing exports.
4. **Performance:** load related data per batch of works, not per party; reuse caches the system already has.
5. **Per-work errors:** a work that can't be exported correctly is skipped with a reason in a log the user can see;
   one bad work must not break the whole file.
6. **Validation** (phase 7) and how its results reach the user.
7. **Rollout:** if an older CWR-JSON path exists, keep it switchable until the new output has been compared.

When there is more than one reasonable architecture (for example: refactor a shared model out of an existing EDI
exporter vs. build a separate exporter next to it), present the options with trade-offs and ask. If the human set
"Stop after phase 5", stop here and return the report.

## Phase 6: Implement

Output rules (check every one):

- UTF-8 JSON, no escaping of non-ASCII characters needed. Never truncate or transliterate titles and names.
- Omit optional properties that have no value. Never write `null`, `""` or empty optional objects. Empty arrays
  for `parties`, `recordings` and the territory `include`/`exclude` arrays are fine. Exception: write `ipi` on
  every party and `releaseDate` on every release, as `""` when unknown (the spec asks for it). Never zero-fill them.
- No root `$schema` property; the root holds only `header` and `works`.
- Every work has `messages.type`, `messages.schema` and `messages.schemaDescription`.
- Dates `YYYYMMDD`, times `HHMMSS`, IPI exactly 11 digits (or `""`), ISWC dotted `T-NNN.NNN.NNN-C`, ISRC
  `^[A-Z]{2}[A-Z0-9]{3}\d{7}$`, EAN 13 digits, TIS codes from the lookup, society codes from the lookup.
- Percentages as numbers in 0-100; every share block lists `pr`, `mr`, `sr`, zeros included.
- `own` and `coll` never in the same territory entry; sub-publishers and non-`E` publishers never carry `own`.
- Deterministic output: same data, same file (stable ordering of works, parties, titles, identifiers, recordings).
- Every database query scoped to the current tenant/account.
- Code style, layering, naming and comments as in the surrounding code.

## Phase 7: Validate and compare

1. **Structural validation** against the schema from phase 1: with a JSON Schema draft-07 validator available in
   the stack, or the remote validator with `mode=strict&normalize=false`. Never validate your own output with
   `normalize=true`; that hides errors.
2. **Semantic rules** the schema alone doesn't cover (Schema Validation page): `TIS_OVERLAP`, `OWN_EMPTY_TIS`,
   `SUBPUB_NO_OWN`, `PUB_OWN_E_ONLY`, `ID_UNIQUE_SUBMITTER`, `TIS_UNKNOWN`. Also check share totals per right
   (ownership and collection) at application level and log suspicious works.
3. **Tests:** unit tests for the mapping (nesting of publishers under writers and sub-publishers under original
   publishers, unlinked original publishers at the top level, controlled/non-controlled mixes, `own`/`coll`
   separation, zero shares written for every right, long titles and non-Roman names preserved, identifier formats, omitted
   optionals). Golden fixtures for a few representative works.
4. **Comparison:** if an older export exists (EDI or EDI-converted JSON), export the same works both ways and diff
   them work by work. Classify every difference as an expected improvement (e.g. full titles, correct publisher
   nesting) or a regression, and fix the regressions.
5. **Acceptance by the human.** Automated checks can't tell a wrong but well-formed name or link from a right one.
   Ask the human to export 2-3 real works of their choice, including one with co-publishers, one with a
   non-controlled writer and one on the non-default share basis. Have them compare every party's `name`,
   `partyId` and `representedBy` link in the output against the system's own UI for that work, and fix what they
   find before delivering. On the first run this step caught a publisher exported under its management company's
   name and a performer exported as a party.

## Phase 8: Deliver, and upgrade later

Deliver: the exporter code, tests, the manifest, a mapping document (the phase 4 table plus the decisions taken),
and a short note on how to run the export.

**Upgrade mode.** When this prompt is run on a system that already has a CWR-JSON exporter and a manifest:

1. Fetch the live index, changelog, `/api/v1/schemas/versions`, schema and lookup again.
2. Compare with the manifest: format version, schema SHA-256, lookup revision, changelog entries newer than the
   recorded date.
3. Classify each change with the spec's version governance: documentation only (no code change, update the
   manifest); validation or lookup revision (re-run validation and tests, fix output that is now rejected);
   MINOR (new optional fields or enum values: map them if the system has the data); MAJOR (new schema file:
   add a new projection next to the old one and keep both while both versions are in circulation).
4. Change the projection layer, not the domain model, unless new data must be loaded.
5. Validate again, update fixtures and the manifest, and report what changed and why.

## Corrections from the first execution

These are gaps the first time this prompt was carried out. Apply them on every run.

- Collection percentages are often calculated inside the existing EDI writer, not stored on the work. Call that procedure. Do not invent a second share formula.
- A sub-publisher may be created from a contract at export time. Nest it under its original publisher. Do not give it a chain of its own, and do not give it ownership shares, even if an EDI publisher record has ownership fields.
- Existing name getters may transliterate or cut the text. Read the stored name fields. A non-Latin writer name stays in `nameDomestic`; `name` is the romanized form when the system has one.
- Drop territory codes that are not in the lookup, including placeholders such as `0000`. If that leaves the include list empty, use the system's usual default (World, `2136`) only then.
- Put agreement numbers on `territories[]`, not on the party. `source` is the society the number was resolved for.
- One publisher share stored once and linked to several writers is `header.conventions.publisherShare = "summed"`. Repeat that same share under each writer. Do not divide it unless the system already stores a per-writer share.
- Keep empty `include` and `exclude` on ownership entries. Omit other empty optional arrays, `null` and `""`, except `ipi` and `releaseDate`, which are written as `""` when unknown.
- An ISWC is `{ "iswc": ["T-NNN.NNN.NNN-C"] }`, not a `{ type, value, source }` row. `submitterWorkId` is a separate row whose `source` repeats the header sender.
- A network failure of the remote validator must not fail the export. Write "not validated" and the reason into the export log. Call the validator with `mode=strict` and `normalize=false`. An HTTP 422 with `details` is an INVALID result, not a network failure; log its errors.
- A split of one writer into several EDI lines can stay an option. The JSON tree can put several publishers in one writer's `representedBy`. When that option is off, `writerControl` is `swrOnly`. When it is on, do not write `conventions` unless every work in the file uses the same representation.
- Non-Latin alternate titles use title type `NAT` and a language code. A non-Latin domestic title uses title type `OT` and a language code. Do not copy an EDI title type that was only there to fit a fixed record.
- The host system's skip rules still apply when the schema has no field for the data (for example a serious-music work with no instrumentation).
- `partyId` is the Interested Party Number the EDI export writes for that party, untruncated. Not a display code with prefixes or check letters that the system's own importer can't resolve.
- Publisher `name` comes from the publisher's registered name field, not from a company, group or management field on the same record. Performers never go into `parties[]`. Omit `header.revision`.
- Re-read the live schema and the changelog before finishing. The schema can change while you build (on the first run, empty `ipi` and `releaseDate` became valid mid-build); update the pinned copy and the manifest if it did.

## Report

End with a report containing: the discovery report, the mapping table, the questions asked and the answers,
the design, what was implemented (files), validation and comparison results, open issues, and **feedback on this
prompt**: steps that were unclear, missing or wrong for this system.
```

</Accordion>

---

## Import prompt

Builds an importer that reads CWR-JSON files straight into the system's own data model, reusing its existing rules for matching works, finding parties and storing shares. It treats `controlled`, `partyId` and `submitterWorkId` as values from the sender's system, not the receiver's.

[View on GitHub](https://github.com/ALVDIGITAL/cwr-json-parser/blob/main/prompts/native-importer-prompt.md) · [Raw file](https://raw.githubusercontent.com/ALVDIGITAL/cwr-json-parser/main/prompts/native-importer-prompt.md)

<Accordion title="Show the full import prompt" icon="fa-file-import">

```text
# Task: build a native CWR-JSON importer for this system

You are working inside the codebase of a system that stores musical works and their rights holders. Build an
importer that reads **CWR-JSON** files, the JSON encoding of the CISAC Common Works Registration format, and writes
their works, parties, shares, identifiers and recordings into this system's own data model.

"Native" means: read the JSON tree straight into this system's model. Never convert CWR-JSON to CWR EDI (fixed-width
`.V21` / `.V22` text) and feed it to an existing EDI importer, not even as an intermediate step. EDI cuts titles to
60 characters and names to 45, allows only ASCII and links publishers to writers through sequence numbers; the
full-length text and the `representedBy` nesting of a CWR-JSON file would be lost. Do reuse the business rules an
existing importer already has (work matching, party lookup, share storage) by calling them with the data you read
from JSON.

## Decisions already made (optional, filled in by the human)

If a line is filled in, treat it as an answer and don't ask again. If it is empty, ask when you get there.

- Architecture constraints (e.g. "existing imports must not be changed"):
- Validation approach (local JSON Schema validator, remote validation API, or both):
- How files arrive and how the import is triggered (upload in the UI, API, watched folder, job, CLI):
- The receiver: which party in incoming files, if any, is this system's own publisher (name, IPI or `partyId`):
- Share basis to import (`own` ownership shares, `coll` collection shares, or both) and where each is stored:
- Territory filter (e.g. import collection shares only for these TIS territories):
- When a work already exists (update it, add a new version, skip it, ask per file):
- When a party can't be matched (create it, hold the work for review, skip the party):
- On a validation error (reject the whole file, or skip only the invalid works):
- Dry run (a preview report without writing) before the first real import:
- Stop after phase (e.g. "5" to get only the analysis and the design):

## Ground rules

1. **The live specification is the source of truth, not your memory.** CWR-JSON changes. Fetch it in phase 1 and
   cite the page you rely on whenever you make a mapping decision.
2. **Follow this repository's own rules.** Read `AGENTS.md`, `CLAUDE.md`, `CONTRIBUTING*`, `.cursor/rules`,
   linters and existing code before writing anything. Where house rules and this prompt conflict on how to write
   code, the house rules win. Where they conflict on how to read the file, the specification wins.
3. **Reuse business rules, don't re-derive them.** If the system already matches works, looks up or creates
   parties, stores shares, converts territories or records import logs (for a CWR EDI import, an Excel import or
   the UI), call that logic. A second implementation of a matching or share rule will drift from the first.
4. **Never write to shared or production data** while analysing or testing. Read-only queries only. Test imports
   run against a local or disposable database, or as a dry run, unless the human explicitly allows more.
5. **Stop and ask** when a decision belongs to the human (listed in phases 3 and 4). Ask few, concrete questions
   with options and your recommendation. Don't guess silently.
6. **Keep existing contracts.** If an import endpoint, upload dialog, option set or log format already exists,
   keep its shape unless the human agrees to change it, and find its consumers first.
7. **The file describes the sender's world.** `controlled: "yes"` means controlled by the sender of the file, not
   by this system. `partyId` and `submitterWorkId` are numbers in the sender's system. Never write them into this
   system's own id fields and never look them up as if they were; store them as external ids tied to the sender.
8. **Validate before you write.** Nothing reaches the database before the file has passed validation (phase 7,
   step 1) under the policy the human chose.

## Phase 1: Load the specification

1. Read the index: `https://cwr-json.readme.io/llms.txt`. Every page is also available as markdown by adding
   `.md` to its URL, e.g. `https://cwr-json.readme.io/docs/interested-parties.md`.
2. Read these pages completely: Introduction, Changelog (including "Version governance"), Header Metadata,
   Work Metadata, Titles/Identifiers/Messages/Flags, Interested Parties, Territories & Shares, Role Codes/Rights/
   Title types, TIS Territory Codes, Sound Recordings, CWR two-way conversion, Schema Validation, Examples,
   Developer FAQ.
3. Find the **current** schema and lookup files on the "CWR-JSON Schema" page and through the API catalogue
   `GET <api host>/api/v1/schemas/versions`. At the time of writing they were:
   - schema: `https://d7ap24707c.execute-api.eu-west-1.amazonaws.com/staging/api/v1/schemas/cwr-json-schema-v1.0.schema.json`
   - lookup: `https://d7ap24707c.execute-api.eu-west-1.amazonaws.com/staging/api/v1/lookups/cwr_lookup_data_types_v1.0_r0.json`
   - remote validator: `POST https://d7ap24707c.execute-api.eu-west-1.amazonaws.com/staging/api/v1/cwr-json/validate?mode=strict&normalize=false`
     (body: the CWR-JSON document; optional header `X-Api-Key`). A valid document returns HTTP 200
     `{ ok: true, data: { valid, errors[], warnings[] } }`. An invalid document returns HTTP 422
     `{ ok: false, error, details: { valid: false, errors[] } }`: treat that as a completed validation with result
     INVALID and log the errors. Only a network failure or a response without `data` / `details` is "not validated".
4. Download the schema and inspect its `definitions` yourself. The root object allows only `header` and `works`.
5. Keep the complete documents from the Examples page. They are valid CWR-JSON and become test fixtures in phase 7.
6. Write a **manifest** into the repository (format up to you, e.g. JSON next to the importer code) with: format
   version (e.g. `1.0.2`), schema filename and URL, SHA-256 of the schema file, lookup filename and revision,
   the date of the newest changelog entry you read, and the fetch date. Phase 8 compares against it.

## Phase 2: Discover the system

Find out, by reading code and (read-only) data, and write it down as a **discovery report**:

- Language, framework, data stores, how the app is deployed, how uploads, background jobs and long-running imports
  work.
- How the system models: works and their main/alternative/non-Roman titles; ISWC and other work identifiers;
  writers and their roles; original publishers; sub-publishers, administrators and income participants; **which
  publisher represents which writer** (and which sub-publisher belongs to which original publisher); ownership
  shares per right (performing, mechanical, synchronisation); collection shares and their territories; agreement
  numbers; society affiliations per right; IPI name numbers; non-Roman names; recordings, ISRCs, releases, EANs,
  catalogue numbers, labels, release dates; registration status; AI usage or anomaly flags if any.
- **External ids.** Where the system can store another party's numbers: work numbers per source (other publishers,
  societies, submitters) and party numbers per source. Incoming `submitterWorkId` and `partyId` go there.
- **Control.** How the system decides that it controls a writer or publisher (a flag on the share row, contracts,
  the account's own catalogue). That decides whether the sender's `controlled` can be copied or must be re-derived.
- **Share storage.** Whether ownership and collection shares are stored separately, per share basis, per writer
  row or per publisher row, and with which precision. Whether one publisher row can be linked to several writers.
- **Party master data.** How parties are found (IPI, internal number, name) and created; how names are stored
  (one field or first and last name, upper case or as written); how duplicates are handled.
- **Work matching.** Any existing logic that finds a work that is already in the system (ISWC, own number,
  society numbers, title plus writers). Reuse it rather than writing a new one.
- Existing importers and exporters: is there a CWR EDI import, an older CWR-JSON path, an Excel import? Which options
  do users pick? How are results logged and shown? An existing CWR or CWR-JSON **exporter** contains the reverse
  mapping and makes a round-trip test possible.
- Transactions: can one work be written atomically, and what happens to a half-written work today?
- Multi-tenancy and permissions: how every query and every insert must be scoped.
- Performance traps: ORMs or entity constructors that query per row (N+1), lookups per party instead of per batch,
  large tables.
- Test framework, how tests are run, fixtures, CI, and the documentation conventions.

## Phase 3: Map concepts

The specification describes CWR-JSON in terms of CWR EDI records. Use this crosswalk to translate each JSON location
into the domain concept it stands for. Then map that concept to this system's data, not to EDI.

| CWR-JSON location | Domain concept | Rules when reading |
|---|---|---|
| `header.senderIdentifier`, `senderName` | Who sent the file | Provenance for every external id in the file. Store it with the import record. |
| `header.creationDate`, `creationTime` | When the sender wrote the file | Orders files from the same sender. A file older than the last one imported from that sender must not overwrite newer data unless the human decides otherwise. |
| `header.version` | CWR **EDI** version of the source file the JSON was converted from | Absent in files exported natively. `"2.1"` and `"2.2"` can represent co-publishing differently (see Known pitfalls). |
| `header.conventions` | How the sender represented writers and publisher shares, and whether text follows EDI limits | See "Header conventions" below. |
| `works[]`, `messages.type` | One work registration | `nwr` new registration, `rev` revision (CWR re-submits the work in full), `ack` society acknowledgement. Import `ack` only if the system stores registration responses; otherwise skip and log it. `messages.revocation.indicator` marks a revoked work: ask what to do. |
| `messages.schema`, `messages.schemaDescription` | Labels set by the sender's converter | Not work data. Log them, don't store them as titles. |
| `titles[]` type `TT` | Main title | Full length, original spelling and script. |
| `titles[]` type `ALT` and other title types | Alternative titles | Keep the title type if the system stores one. Deduplicate equal `{ value, type }`. |
| `titles[]` type `NAT` / `OT` with `language` | Non-Roman title, title in the original language | `language` from the schema's `LanguageCode` enum. |
| `identifiers[]` `{ "iswc": [...] }` | ISWCs | Dotted form `T-NNN.NNN.NNN-C`. Convert to the system's stored form. |
| `identifiers[]` `submitterWorkId`, `source.type: cwrSubmitter` | The sender's own work number | External id keyed by `source.value` (the sender) and `value`. The primary match key for later files from the same sender. |
| `identifiers[]` `societyWorkId`, `source.type: cisacSociety` | A society's work number | Keyed by the 3-digit society code. |
| `identifiers[]` `publisherWorkId`, `source.type: cwrSubmitter` | Another publisher's work number | Keyed by the 2-3 letter submitter code. |
| `identifiers[]` `proprietary`, no `source` | A number from an unknown organisation | Store only if the system has a place for it. Don't match on it. |
| Top-level `parties[]` with a writer role | Writer | `role` from `RoleCode`. `name` = first name + space + last name: if the system stores the parts separately, splitting on a space is a guess, so flag those writers. `ipi` is 11 digits or `""` (unknown). `nameDomestic` / `nameScript` hold a non-Roman name. |
| `controlled` | Controlled **by the sender** | See ground rule 7. |
| A writer's `representedBy[]` with role `E` | Original publisher, and its link to that writer | One publisher-writer link per `E` under the writer. A writer may have several publishers. A controlled writer may be represented by a non-controlled publisher and the reverse. |
| An `E`'s `representedBy[]` with role `SE` / `AM` / `PA` | Sub-publisher, administrator or income participant of that original publisher | Attach to the original publisher, never to the writer. Appears once per chain. Carries collection shares only. |
| Top-level `parties[]` with role `E` | Original publisher linked to no writer | Import it without a writer link. Don't invent one. |
| `territories[]` with `shareTypes[].type: "own"` | Ownership share per right | Empty `include` / `exclude`. `rightsType` `pr`, `mr` or `sr`; `value` a number 0-100; files list all three rights, also at 0, and a right that is missing (older files) is 0. `society` is the affiliation of that right; missing means not stated. A zero share with a society states an affiliation, not a share. Only writers and `E` carry `own`. |
| `territories[]` with `shareTypes[].type: "coll"` | Collection share per territory | TIS numeric codes, `include` minus `exclude`; `2136` = World. Codes come padded or unpadded (`"0276"` / `"276"`). `coll` shares carry no `society`. |
| `territories[].agreementNumber` | Agreement behind that territory entry | `source` = the society that assigned it, when present. |
| `relinquishment` on a publisher | The publisher stopped representing the writer | Import only if the system records it. |
| `roleSplitM`, `roleSplitT` | Free composer/lyricist split (GEMA) | Only on `CA` writers. |
| `flags.anomalous`, `anomalousReason`, `aiUsage` | Anomalous work, AI usage | `aiUsage` is `M`, `T` or `A`. |
| `recordings[]` `{ title, version, isrc[] }` | Recordings | A recording with only a title, only an ISRC, or only a release with an EAN is valid. Match existing recordings by ISRC first. |
| `recordings[].releases[]` `{ title, label, releaseDate, ean[], catno }` | Releases of a recording | Optional. `releaseDate` is `YYYYMMDD` or `""` (unknown). |
| `tags` on header, messages, recordings, releases | Sender-supplied extras | Import only those the human agrees on with the sender. |

### Header conventions

- `publisherShare: "summed"`: one publisher share can cover several writers. An `E` that appears under several
  writers with the same `own` values is **one** share, counted once per work. A publisher at 50% listed under three
  writers holds 50%, not 150%. Store it once and link it to each writer. `"perWriterChain"`: each occurrence is its
  own share; add them up.
- No `conventions`: the file makes no claim. Read each work as it is. If the same `E` (same `partyId` or IPI)
  appears under several writers with equal `own` values and the occurrences add up to more than 100% for a right,
  treat them as summed and log the work for review. Ask the human how to handle other ambiguous cases.
- `writerControl: "swrOwr"`: the same writer may appear twice, once controlled and once not. Ask whether to merge
  the two into one writer or keep both, if the system can model that. `"swrOnly"`: one entry per writer.
- `strictEdi: "yes"`: the sender kept free text within CWR EDI limits, so titles and names may be cut, in upper
  case or transliterated. Never overwrite a longer or richer value the system already holds with such text, and
  flag main titles of exactly 60 characters as possibly cut. `"no"`: full text in any script. It may exceed the
  system's own column sizes; never truncate silently. Missing: no claim; store the text as it is.

Data with **no place in this system** (for example agreement numbers, relinquishment, `aiUsage`, non-Roman names,
releases) must not be dropped silently. List those fields in the mapping table as "no place in this system" and ask
the human whether to drop them, store them as notes, or extend the model.

## Phase 4: Mapping table and questions

Produce a **mapping table** with one row per schema property you will read, from `header` down to
`recordings[].releases[]`: JSON path, target in this system (table/column, method or service), transformation,
and status (`mapped`, `provenance only`, `no place in this system`, `ignored by decision`).

Then ask the human, with your recommendation, about what you couldn't decide from code and data. Typically:

- The receiver: which party in incoming files is this system's own publisher, and whether `controlled` is copied
  from the file or re-derived from this system's own data (recommended: re-derive when the system has contracts or
  a control flag of its own).
- Which share basis to import (`own`, `coll` or both) and into which of the system's share bases, and whether a
  territory filter applies to collection shares.
- Work matching: the order of keys (recommended: `submitterWorkId` with its sender, then ISWC, then society work
  numbers; title plus writers only as a suggestion for review) and what happens on a match.
- Revisions: a `rev` re-submits the work in full. Does it replace the stored shares, links, titles and recordings,
  or merge with them? May an older file overwrite data from a newer one?
- Party matching: the order of keys (recommended: the stored mapping of the sender's `partyId`, then IPI, then the
  normalised name) and what happens to a party that can't be matched. A match on name alone should be reviewed.
- How to treat summed publisher shares when the file has no `conventions`.
- Whether to import recordings and releases, and whether that may create records outside the works area (for
  example label or product data).
- What to do with `ack` works and revoked works.
- Whether an invalid file is rejected whole or only its invalid works are skipped, and whether a dry run is required
  before the first real import.
- What to do with data that has no place in this system.

## Phase 5: Design

Present a short design before writing code:

1. **Two layers.** (a) A reader for one CWR-JSON format version: file to a neutral in-memory model of works,
   parties, publisher links, sub-publisher chains, shares, territories, titles, identifiers and recordings. It
   touches no database and is registered under that version's schema id. (b) A writer: neutral model into this
   system, through the system's existing matching, lookup and storage rules. A future format version adds a reader
   instead of rewriting (b).
2. **Pipeline:** validate the file, read it, match works and parties in batches, plan each work (create, update,
   unchanged, skip, with reasons), then either write the dry-run report or write the data, and log the result.
3. **Where it plugs in:** the existing import entry point if there is one (same upload, same options, same result
   shape), otherwise a new endpoint, job or CLI command following house conventions.
4. **Reuse:** name the existing functions that match works, find or create parties, store shares and links, and
   convert territories, and how you call them without changing their behaviour for existing imports.
5. **One transaction per work.** One bad work is skipped with a reason in a log the user can see; it must not break
   the whole file or leave half a work behind.
6. **Idempotent.** Importing the same file twice changes nothing the second time: compare before writing, and never
   append a duplicate share, link, title, identifier or recording.
7. **Provenance:** keep the sender, file name, `creationDate`, import time and user with the import record, and the
   sender's external ids with each work and party.
8. **Performance:** look up parties and works per batch, not per party; reuse caches the system already has.
9. **The report to the user:** per work created, updated, unchanged or skipped with the reason; per party matched
   (by which key), created, or held for review.

When there is more than one reasonable architecture (for example: extend an existing CWR importer with a JSON
reader vs. build a separate importer next to it), present the options with trade-offs and ask. If the human set
"Stop after phase 5", stop here and return the report.

## Phase 6: Implement

Reading rules (check every one):

- Parse the file as UTF-8 JSON. Don't rely on property order.
- An omitted optional property means "not stated". It never clears a stored value, unless the human decided that a
  `rev` replaces the work in full.
- `ipi: ""` and `releaseDate: ""` mean unknown. Don't overwrite a known IPI or date with them, and never store
  zeros instead.
- Percentages are numbers 0-100. Round only to the system's storage precision and log works where rounding changes
  a total.
- `own` entries have no territory; `coll` entries have no society. Never store a collection share as ownership or
  the reverse.
- Sub-publishers (`SE`, `AM`, `PA`) carry only collection shares and belong to their original publisher.
- TIS codes: accept padded and unpadded forms, convert to the system's form, check them against the lookup and log
  unknown codes. Apply `include` and `exclude` together.
- Society codes: 3 digits from the lookup; `099` is kept as it is.
- IPI exactly 11 digits, ISWC dotted `T-NNN.NNN.NNN-C`, ISRC `^[A-Z]{2}[A-Z0-9]{3}\d{7}$`, EAN 13 digits. An invalid
  value is logged and left out; it doesn't fail the work.
- Text longer than a target column is never cut silently: log it, or ask the human for a rule.
- Same file, same result: deterministic matching and ordering.
- Every database query and insert scoped to the current tenant/account.
- Code style, layering, naming and comments as in the surrounding code.

## Phase 7: Validate and test

1. **File validation** before anything is written: against the schema from phase 1, with a JSON Schema draft-07
   validator available in the stack, or the remote validator with `mode=strict&normalize=false`. Never validate
   incoming files with `normalize=true`; that hides errors. Also apply the semantic rules from the Schema Validation
   page: `TIS_OVERLAP`, `OWN_EMPTY_TIS`, `SUBPUB_NO_OWN`, `PUB_OWN_E_ONLY`, `ID_UNIQUE_SUBMITTER`, `TIS_UNKNOWN`.
   Errors follow the human's policy (reject the file or skip the works). Warnings such as `STRICT_EDI_LENGTH` and
   `STRICT_EDI_CHARSET` are logged, not rejected.
2. **Application checks** after reading: ownership totals per right and per work (after summed shares are counted
   once), collection totals per right and territory, writers without shares, publishers with `own` that are not
   `E`. Log suspicious works.
3. **Tests:** unit tests for the reader and the writer, using the Examples documents as fixtures plus small
   crafted files: summed vs. per-writer-chain publisher shares, an `E` repeated under several writers, a top-level
   `E`, a sub-publisher chain, a non-controlled writer with publishers, a controlled writer represented by a
   non-controlled publisher, collection entries with `include` and `exclude`, padded and unpadded TIS codes,
   `ipi: ""`, recordings with only a title or only an ISRC, long titles and non-Roman names, `strictEdi` `yes` and
   `no`, a `rev` of an existing work, and the same file imported twice.
4. **Round trip:** if the system has a CWR-JSON exporter, export a few works, import them into an empty test
   account, export them again and diff the two files work by work. Classify every difference as a known limit of
   the system's model or a bug, and fix the bugs.
5. **Acceptance by the human.** Automated checks can't tell a wrong but well-formed match from a right one. Ask the
   human to import 2-3 real files on a test account, dry run first: one with a publisher repeated under several
   writers, one with a non-controlled writer and its publishers, and one with sub-publishers. Have them compare every
   work in the system's UI against the file: party names and IPIs, which publisher represents which writer, the
   ownership totals per right, and the collection territories. Fix what they find before delivering.

## Phase 8: Deliver, and upgrade later

Deliver: the importer code, tests, the manifest, a mapping document (the phase 4 table plus the decisions taken),
a sample dry-run report, and a short note on how to run the import.

**Upgrade mode.** When this prompt is run on a system that already has a CWR-JSON importer and a manifest:

1. Fetch the live index, changelog, `/api/v1/schemas/versions`, schema and lookup again.
2. Compare with the manifest: format version, schema SHA-256, lookup revision, changelog entries newer than the
   recorded date.
3. Classify each change with the spec's version governance: documentation only (no code change, update the
   manifest); validation or lookup revision (re-run validation and tests); MINOR (new optional fields or enum
   values: read them if the system has a place for them, otherwise list them as "no place in this system"); MAJOR
   (new schema file: add a new reader next to the old one, so files in both versions can be imported while both
   are in circulation).
4. Change the reader, not the writer, unless new data must be stored.
5. Validate again, update fixtures and the manifest, and report what changed and why.

Between upgrades, an incoming file that fails validation only because of properties the pinned schema doesn't know
is reported to the user as "newer CWR-JSON format, importer upgrade needed", not as a generic invalid file.

## Known pitfalls

These come from a CWR-JSON importer in production use and from questions integrators asked. Check each one.

- Summed publisher shares imported as one row per writer: the publisher's total rises above 100%. Count a summed
  share once per work.
- Files converted from CWR 2.1 and from CWR 2.2 can represent the same co-publishing differently (one publisher
  share covering several writers vs. one chain per writer). Check `header.version` and `conventions.publisherShare`,
  and test both shapes.
- A non-controlled publisher often has no collection entries, because the source had no `OPT` record. That is not
  an error. Don't invent collection shares or territories for it.
- An empty collection `include` list is not World. Use `2136` only when the file says so.
- The sender's `controlled` flag copied as this system's own control: works then claim rights the receiver doesn't
  hold.
- The sender's `partyId` looked up as this system's own party number: it matches the wrong party. Use it only
  through a stored mapping for that sender.
- Matching parties on name alone creates duplicates or merges different people. Normalise case, spaces and accents,
  and mark name-only matches for review.
- Administrator (`AM`) and income participant (`PA`) roles may have no equivalent in the system. Ask; don't map
  them to original publishers silently.
- Collection shares written into ownership rows, or the reverse, corrupt both.
- `strictEdi: "yes"` text (cut, upper case, transliterated) overwriting full titles and names already stored.
- Performers are not in format `1.0.2`. A file without performers is no reason to delete performers the system
  already holds.
- Recordings: one with only a title and one with only an ISRC can describe the same recording. Match by ISRC first,
  and don't create a second recording when the ISRC already exists. The same ISRC can belong to several works.
- A `rev` that omits recordings or alternative titles: apply the replace-or-merge decision from phase 4 the same
  way to every part of the work.

## Corrections from the first execution

These are gaps the first time this prompt was carried out. Apply them on every run.

- Send the raw uploaded text to the validator, not a decoded and re-encoded copy. Re-encoding can turn an empty
  object `{}` into an empty array `[]` (PHP does), and the validator then rejects a valid file.
- The versions endpoint lists the schema id as `cwr-json-v1-0`; the schema filename and other places use `v1.0`.
  Register the reader under both ids.
- A sub-publisher repeated under a second `E` may have an empty `territories[]`, because its collection was already
  merged into its first occurrence (Examples page, Example 2). Use that party's collection entries from elsewhere in
  the same work. Don't give it a zero share and don't create a second row for it.
- `PA` is both a writer and a publisher role. Decide by position: a top-level party with a writer role is a writer,
  a party inside `representedBy[]` is a publisher.
- Long `include` / `exclude` lists may not fit the system's territory column. Ask the human how to store them; never
  cut them silently.
- An existing import dialog may already decide the share basis, the target share set and the territory filter.
  Reuse those options and ask before adding new ones.
- An existing importer and its test fixtures may use an older identifier shape (for example
  `{ "source": "iswc", "value": ... }`). Validate every existing fixture against the current schema before reusing
  it, and convert it to the current shape.
- Check whether the existing save path opens its own transaction before wrapping a work in one. A nested begin can
  commit the outer transaction early (MySQL does).
- A dry run writes nothing, not even new parties or import records. Report "would create" instead.
- The file-age rule needs the last imported `creationDate` per sender and work. If the system has nowhere to keep
  it, propose a small provenance table and ask before adding a migration.
- Keep the existing entry point working for callers that don't know the dry-run step: a call without it still
  imports in one go.

## Report

End with a report containing: the discovery report, the mapping table, the questions asked and the answers,
the design, what was implemented (files), validation and test results, a sample dry-run report, open issues, and
**feedback on this prompt**: steps that were unclear, missing or wrong for this system.
```

</Accordion>

---

## Upgrades

Both prompts write a manifest that pins the CWR-JSON schema they were built against. Run the same prompt again on a system that already has the exporter or importer, and it switches to upgrade mode: it compares the live specification with the manifest, classifies the change under [Version governance](/docs/changelog#version-governance) and updates only what the change requires.

## Feedback

Each prompt ends with a report that includes feedback on the prompt itself. Please [open an issue on GitHub](https://github.com/ALVDIGITAL/cwr-json-parser/issues) with that feedback, so the next version of the prompt can include it.

## Developer FAQ

Short answers to questions that come up when a system writes or reads CWR-JSON are on the [Developer FAQ](/docs/faq) page.
