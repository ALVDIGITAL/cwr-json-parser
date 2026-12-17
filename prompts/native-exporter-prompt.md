# Agent prompt: build a native CWR-JSON exporter

Status: iteration 2, 2026-12-08. Tested on one publishing system (PHP/MySQL); corrections from that run are included.

**How to use.** Copy everything between `PROMPT START` and `PROMPT END` into a coding agent (Claude Code, Cursor,
Codex, ...) that runs inside the repository of the system that holds your musical works. Optionally fill in the
"Decisions already made" block first. The agent analyses your system, maps your data to CWR-JSON, asks you the
questions only you can answer, and then builds, tests and documents the exporter. Run the same prompt again later
to upgrade the exporter when the CWR-JSON format changes (phase 8).

<!-- PROMPT START -->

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

<!-- PROMPT END -->
