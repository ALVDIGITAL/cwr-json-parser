---
appearance:
  table_of_contents: default
category:
  uri: Docs
content:
  excerpt: >-
    Download the current CWR-JSON schema. Format 1.0.1, file
    cwr-json-schema-v1.0.schema.json.
position: 9
privacy:
  view: public
slug: cwr-json-schema
title: CWR-JSON Schema
---
<Callout icon="📥" theme="info">
  ### Latest schema
  Format `1.0.1`. Download [`cwr-json-schema-v1.0.schema.json`](https://d7ap24707c.execute-api.eu-west-1.amazonaws.com/staging/api/v1/schemas/cwr-json-schema-v1.0.schema.json).

  This file is the current published schema. The filename stays `v1.0` for every `1.0.x` release.
</Callout>

Validate every complete CWR-JSON file against that file. Rules and a validator example: [Schema Validation](/docs/schema-validation).

The schema file starts with `"$schema": "http://json-schema.org/draft-07/schema#"`. That line names the JSON Schema language version. Ajv 8 supports it. It is not a draft of CWR-JSON, and it is not a property of a CWR-JSON data file. A data file contains only `header` and `works`.

When the format version changes, this page, [Overview](/docs/overview), and [Introduction](/docs/introduction) list the new current file. Which level changes the filename: [Version governance](/docs/changelog#version-governance).

Lookup table (the schema already embeds these values): [`cwr_lookup_data_types_v1.0_r0.json`](https://d7ap24707c.execute-api.eu-west-1.amazonaws.com/staging/api/v1/lookups/cwr_lookup_data_types_v1.0_r0.json).
