---
appearance:
  table_of_contents: default
category:
  uri: Docs
content:
  excerpt: >-
    Short answers for systems that write or read CWR-JSON, with links to the
    sections that define each rule.
parent:
  uri: ai-coding-prompts
position: 0
privacy:
  view: public
slug: faq
title: Developer FAQ
---
This page is informative. Each answer links to the section that defines the rule; where the two differ, the linked section wins.

---

## File and header

### What goes in `senderIdentifier`?

The sender's identity as in CWR 2.2 Revision 3: a publisher's or writer's 11-digit IPI Name Number, or `SO` / `AA` followed by `000000` and a society code. It is not an account number in a receiving system. One file has one sender. See [Sender identifier](/docs/header-metadata#sender-identifier).

### Do I have to set `header.conventions`?

No, it is optional. If you set it, `writerControl` and `publisherShare` are both required, and `strictEdi` is optional. Leave it out if the works in the file are represented in different ways. See [`header.conventions`](/docs/header-metadata#headerconventions).

### Is `strictEdi` fixed per sender?

No. It describes one file, and a sender may send different values in different files. Read it from each file. See [`strictEdi`](/docs/header-metadata#strictedi).

### What should `messages.schema` and `messages.schemaDescription` contain?

Both are required free-text labels. For format `1.0.2` we recommend `"CWR-JSON Schema v1.0"` and `"CWR-JSON format 1.0.2"`. See [Messages](/docs/titles-identifiers-messages-flags#messages).

### When is a work `nwr` and when `rev`?

`nwr` is the first registration of the work with a recipient, and `rev` is any later one. A `rev` contains the complete work, not only the changes. If you don't know whether the recipient already holds the work, `nwr` is acceptable. See [`nwr` and `rev`](/docs/titles-identifiers-messages-flags#nwr-and-rev).

### Which title type does the main title get?

`TT`, exactly one per work. Alternate titles are `ALT`. Use `OT` only for a title in the work's original language. See [Title Types](/docs/role-codes-rights-title-types#title-types).

---

## Identifiers

### Which number should a recipient use to recognise a work across files?

The `submitterWorkId` together with its `source.value` (the sender). Senders keep it the same for a work in every file, including after edits, and never reuse it for another work. See [Which number goes where](/docs/titles-identifiers-messages-flags#which-number-goes-where).

### A work has numbers in several other systems. Can each be a `submitterWorkId`?

No. A work has one `submitterWorkId`, the sender's own number. Numbers from other publishers or administrators are `publisherWorkId` entries with that organisation as `source`, and society numbers are `societyWorkId`. See [Which number goes where](/docs/titles-identifiers-messages-flags#which-number-goes-where).

### A work has no number in any other system. What do I send?

Only your own number, as `submitterWorkId`. `proprietary` is for numbers whose assigner is unknown. See [Which number goes where](/docs/titles-identifiers-messages-flags#which-number-goes-where).

### Whose number goes in `partyId`?

The sender's own number for the party, kept the same in every file. A recipient keeps it as the sender's number and does not look it up among its own. Numbers from other systems have no field in format `1.0.2`; the IPI Name Number is the shared identifier. See [Party numbers](/docs/interested-parties#party-numbers).

---

## Parties

### Should non-controlled writers and publishers be in the file?

Yes. List every party that owns a share, so that ownership adds up to 100% per right. `controlled` says what the sender controls, not what the recipient controls. See [Which parties to list](/docs/interested-parties#which-parties-to-list).

### How do I send a writer without an IPI or society, such as a public-domain writer?

With `"ipi": ""` and no `society` on its shares. Send its `partyId` so that recipients can recognise it in later files. See [Which parties to list](/docs/interested-parties#which-parties-to-list).

### Which role code fits a national role, such as a writer who adapts the lyrics?

Use the closest CISAC code. A writer who adapts the text of an existing work, such as the GEMA Spezialtextdichter, is `AD`. Local lyrics written for a sub-publishing territory are `SA`, and a translator is `TR`. See [Choosing a writer role](/docs/role-codes-rights-title-types#choosing-a-writer-role-for-adapted-text-and-music).

### What do `roleSplitM` and `roleSplitT` mean, and where do they go?

They carry the work's music and text split under the GEMA rules, for example 64 / 36. They appear only on `CA` writers, with the same values on each, and add up to 100. Format `1.0.2` has no field for a party's percentage within its role. See [Music and text split](/docs/interested-parties#music-and-text-split).

### Is there a sample with a sub-publishing chain?

Yes. Example 2 on the [Examples](/docs/examples) page has original publishers with sub-publishers, and the [Interested Parties example](/docs/interested-parties#example) shows an `SE` under an `E`.

---

## Shares and territories

### A publisher appears under several writers with the same share. Is that one share or several?

That depends on `header.conventions.publisherShare`. With `summed` it is one share, counted once per work. With `perWriterChain` each copy is its own share. See [`publisherShare`](/docs/header-metadata#publishershare).

### I only know a publisher's total share, not which writer it belongs to. Where does it go?

Once, at the top level of `parties[]`, without a writer link. That is valid under either `publisherShare` value, because the publisher appears only once. See [Publisher nesting rules](/docs/interested-parties#publisher-nesting-rules).

### Can a file contain only ownership (`own`) or only collection (`coll`) shares?

Yes, the schema accepts both. Senders should include `own`, because a file without ownership cannot be written back to CWR EDI. See [Files with only one share type](/docs/territories-shares#files-with-only-one-share-type).

### How do I send different collection shares for one country and for the rest of the world?

Send two `coll` entries for the party: World `2136` with that country excluded, and the country on its own. See [Example: different collection shares in one country](/docs/territories-shares#example-different-collection-shares-in-one-country).

### Should shares carry a society?

Yes, on `own` shares: the 3-digit CISAC code (for example `"035"`), with the performing-rights society on `pr` and the mechanical-rights society on `mr`. `coll` shares never carry one. Leave the field out when the society is unknown. See [Share Object](/docs/territories-shares#share-object).

### Do I write a share whose value is 0?

Yes. Every `own` and `coll` block lists `pr`, `mr` and `sr`, with `value: 0` for a right without a share, and a zero `own` share keeps its society. Files written to format `1.0.1` leave zeros out, so read a missing right as `0`. See [Zero shares](/docs/territories-shares#zero-shares).

---

## Recordings

### Can a recording have a title but no ISRC, or an ISRC but no title?

Yes. Recordings, releases and all their fields are optional. A file written directly from a sender's system can therefore list more recordings than a CWR EDI file of the same works. See [What a recording must contain](/docs/sound-recordings#what-a-recording-must-contain).

### Where are performers?

Format `1.0.2` has no performer field. A file without performers is no reason to delete performers a recipient already holds. See [Performers](/docs/sound-recordings#performers).

---

## Where is each field described?

Every object has a field table:

| Object | Page |
| --- | --- |
| `header`, `conventions`, `tags` on the header | [Header Metadata](/docs/header-metadata) |
| `titles`, `identifiers`, `messages`, `flags`, `tags` on messages | [Titles, Identifiers, Messages, Flags](/docs/titles-identifiers-messages-flags) |
| `parties`, `representedBy`, `roleSplitM` / `roleSplitT` | [Interested Parties](/docs/interested-parties) |
| `territories`, `shareTypes`, shares | [Territories & Shares](/docs/territories-shares) |
| Role, rights and title type codes | [Role Codes, Rights & Title types](/docs/role-codes-rights-title-types) |
| `recordings`, `releases`, `relinquishment` | [Sound Recordings](/docs/sound-recordings) |
| Validation rules | [Schema Validation](/docs/schema-validation) |
