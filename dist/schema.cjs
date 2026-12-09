"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/entries/schema.ts
var schema_exports = {};
__export(schema_exports, {
  collectEdiFieldValues: () => collectEdiFieldValues,
  getEdiFieldLimit: () => getEdiFieldLimit,
  getEdiFieldLimits: () => getEdiFieldLimits,
  getLookupDataTypes: () => getLookupDataTypes,
  getLookupSet: () => getLookupSet,
  getSchemaAsset: () => getSchemaAsset,
  hasSocietyCode: () => hasSocietyCode,
  hasTisCode: () => hasTisCode,
  isPublisherRole: () => isPublisherRole,
  isRoleCode: () => isRoleCode,
  isSubPublisherRole: () => isSubPublisherRole,
  isWriterRole: () => isWriterRole,
  schemaAssetMap: () => schemaAssetMap
});
module.exports = __toCommonJS(schema_exports);

// src/cwr-sdk/json-schemas/cwr-json-schema-v1.0.schema.json
var cwr_json_schema_v1_0_schema_default = {
  $ref: "#/definitions/SchemaV1Output",
  $schema: "http://json-schema.org/draft-07/schema#",
  definitions: {
    AgreementNumber: {
      additionalProperties: false,
      properties: {
        source: {
          type: "string"
        },
        value: {
          type: "string"
        }
      },
      required: [
        "value"
      ],
      type: "object"
    },
    CanonicalParsedCwrFile: {
      $ref: "#/definitions/ParsedCwrFile"
    },
    CanonicalWork: {
      additionalProperties: false,
      properties: {
        flags: {
          $ref: "#/definitions/Flags"
        },
        identifiers: {
          type: "array",
          items: {
            oneOf: [
              {
                $ref: "#/definitions/WorkIdentifier"
              },
              {
                $ref: "#/definitions/IswcIdentifier"
              }
            ]
          }
        },
        messages: {
          $ref: "#/definitions/Messages"
        },
        parties: {
          items: {
            $ref: "#/definitions/Participant"
          },
          type: "array"
        },
        rawRecords: {
          items: {
            type: "string"
          },
          type: "array"
        },
        recordings: {
          items: {
            $ref: "#/definitions/Recording"
          },
          type: "array"
        },
        titles: {
          items: {
            $ref: "#/definitions/WorkTitle"
          },
          type: "array"
        }
      },
      type: "object"
    },
    Flags: {
      additionalProperties: {},
      properties: {
        aiUsage: {
          $ref: "#/definitions/AiUsageIndicator"
        },
        anomalous: {
          type: "boolean"
        },
        fraudulent: {
          type: "boolean"
        },
        anomalousReason: {
          $ref: "#/definitions/AnomalousWorkReasonCode"
        }
      },
      type: "object"
    },
    HdrRecord: {
      additionalProperties: false,
      properties: {
        characterSet: {
          $ref: "#/definitions/CharacterSetCode"
        },
        creationDate: {
          type: "string",
          pattern: "^\\d{8}$"
        },
        creationTime: {
          type: "string",
          pattern: "^\\d{6}$"
        },
        revision: {
          type: "string"
        },
        senderIdentifier: {
          type: "string"
        },
        senderName: {
          type: "string"
        },
        softwarePackage: {
          type: "string"
        },
        softwarePackageVersion: {
          type: "string"
        },
        transmissionDate: {
          type: "string",
          pattern: "^\\d{8}$"
        },
        version: {
          type: "string"
        },
        conventions: {
          $ref: "#/definitions/Conventions"
        },
        tags: {
          type: "array",
          items: {
            $ref: "#/definitions/Tag"
          }
        }
      },
      type: "object"
    },
    Messages: {
      additionalProperties: {
        description: "Preview / society layers may add labels here; parser may add more fields over time"
      },
      properties: {
        changeRequest: {
          additionalProperties: {},
          type: "object"
        },
        msgs: {
          items: {
            additionalProperties: false,
            properties: {
              message: {
                type: "string"
              },
              status: {
                type: "string"
              },
              originalRecordSequence: {
                type: "string"
              },
              recordType: {
                type: "string"
              },
              messageLevel: {
                type: "string"
              },
              validationNumber: {
                type: "string"
              }
            },
            type: "object"
          },
          type: "array"
        },
        creationDate: {
          type: "string"
        },
        creationTime: {
          type: "string"
        },
        originalGroupId: {
          type: "string"
        },
        originalTransactionSequence: {
          type: "string"
        },
        originalTransactionType: {
          type: "string"
        },
        creationTitle: {
          type: "string"
        },
        submitterCreationNumber: {
          type: "string"
        },
        recipientCreationNumber: {
          type: "string"
        },
        processingDate: {
          type: "string"
        },
        transactionStatus: {
          type: "string"
        },
        relinquishment: {
          additionalProperties: false,
          properties: {
            indicator: {
              type: "string"
            }
          },
          required: [
            "indicator"
          ],
          type: "object"
        },
        revocation: {
          additionalProperties: false,
          properties: {
            indicator: {
              type: "string"
            },
            reason: {
              $ref: "#/definitions/RevocationReasonCode"
            }
          },
          required: [
            "indicator"
          ],
          type: "object"
        },
        schema: {
          type: "string"
        },
        schemaDescription: {
          type: "string"
        },
        societySpecific: {
          additionalProperties: {},
          type: "object"
        },
        type: {
          $ref: "#/definitions/MessageType"
        },
        tags: {
          type: "array",
          items: {
            $ref: "#/definitions/Tag"
          }
        }
      },
      type: "object"
    },
    ParsedCwrFile: {
      additionalProperties: false,
      properties: {
        header: {
          $ref: "#/definitions/HdrRecord"
        },
        works: {
          items: {
            $ref: "#/definitions/CanonicalWork"
          },
          type: "array"
        }
      },
      required: [
        "works"
      ],
      type: "object"
    },
    Participant: {
      additionalProperties: false,
      properties: {
        agreementNumber: {
          $ref: "#/definitions/AgreementNumber"
        },
        controlled: {
          $ref: "#/definitions/ControlledFlag"
        },
        ipi: {
          type: "string",
          pattern: "^(\\d{11})?$"
        },
        name: {
          type: "string"
        },
        nameDomestic: {
          type: "string"
        },
        nameScript: {
          type: "string"
        },
        partyId: {
          type: "string"
        },
        relinquishment: {
          $ref: "#/definitions/Relinquishment"
        },
        representedBy: {
          items: {
            $ref: "#/definitions/Participant"
          },
          type: "array"
        },
        role: {
          $ref: "#/definitions/RoleCode"
        },
        roleName: {
          type: "string"
        },
        roleSplitM: {
          type: "number",
          minimum: 0,
          maximum: 100
        },
        roleSplitT: {
          type: "number",
          minimum: 0,
          maximum: 100
        },
        shares: {
          items: {
            $ref: "#/definitions/Share"
          },
          type: "array"
        },
        territories: {
          items: {
            $ref: "#/definitions/ParticipantTerritory"
          },
          type: "array"
        }
      },
      required: [
        "role"
      ],
      type: "object"
    },
    ParticipantTerritory: {
      additionalProperties: false,
      properties: {
        agreementNumber: {
          $ref: "#/definitions/AgreementNumber"
        },
        shareTypes: {
          items: {
            $ref: "#/definitions/TerritoryShareType"
          },
          type: "array"
        },
        territory: {
          additionalProperties: false,
          properties: {
            exclude: {
              type: "array",
              items: {
                $ref: "#/definitions/TisNumericCode"
              }
            },
            include: {
              type: "array",
              items: {
                $ref: "#/definitions/TisNumericCode"
              }
            }
          },
          required: [
            "include",
            "exclude"
          ],
          type: "object"
        }
      },
      required: [
        "territory",
        "shareTypes"
      ],
      type: "object",
      allOf: [
        {
          if: {
            properties: {
              shareTypes: {
                type: "array",
                contains: {
                  type: "object",
                  properties: {
                    type: {
                      const: "own"
                    }
                  },
                  required: [
                    "type"
                  ]
                }
              }
            }
          },
          then: {
            properties: {
              territory: {
                properties: {
                  include: {
                    maxItems: 0
                  },
                  exclude: {
                    maxItems: 0
                  }
                }
              },
              shareTypes: {
                maxItems: 1
              }
            }
          }
        }
      ]
    },
    Recording: {
      additionalProperties: false,
      properties: {
        isrc: {
          type: "array",
          items: {
            type: "string",
            pattern: "^[A-Z]{2}[A-Z0-9]{3}\\d{7}$"
          }
        },
        releases: {
          items: {
            $ref: "#/definitions/RecordingRelease"
          },
          type: "array"
        },
        title: {
          type: "string"
        },
        version: {
          type: "string"
        },
        identifiers: {
          type: "array",
          items: {
            $ref: "#/definitions/WorkIdentifier"
          }
        },
        tags: {
          type: "array",
          items: {
            $ref: "#/definitions/Tag"
          }
        }
      },
      type: "object"
    },
    RecordingRelease: {
      additionalProperties: false,
      properties: {
        catno: {
          type: "string"
        },
        ean: {
          type: "array",
          items: {
            type: "string",
            pattern: "^\\d{13}$"
          }
        },
        identifiers: {
          items: {
            $ref: "#/definitions/WorkIdentifier"
          },
          type: "array"
        },
        label: {
          type: "string"
        },
        releaseDate: {
          type: "string",
          pattern: "^(\\d{8})?$"
        },
        title: {
          type: "string"
        },
        tags: {
          type: "array",
          items: {
            $ref: "#/definitions/Tag"
          }
        }
      },
      type: "object"
    },
    Relinquishment: {
      additionalProperties: false,
      properties: {
        effectiveFrom: {
          type: "string",
          pattern: "^\\d{8}$"
        },
        note: {
          type: "string"
        },
        postTermCollectionUntil: {
          type: "string",
          pattern: "^\\d{8}$"
        },
        scope: {
          additionalProperties: false,
          properties: {
            rightsTypes: {
              items: {
                $ref: "#/definitions/RightsType"
              },
              type: "array"
            },
            territories: {
              additionalProperties: false,
              properties: {
                exclude: {
                  type: "array",
                  items: {
                    $ref: "#/definitions/TisNumericCode"
                  }
                },
                include: {
                  type: "array",
                  items: {
                    $ref: "#/definitions/TisNumericCode"
                  }
                }
              },
              required: [
                "include",
                "exclude"
              ],
              type: "object"
            }
          },
          required: [
            "rightsTypes",
            "territories"
          ],
          type: "object"
        }
      },
      required: [
        "effectiveFrom",
        "scope"
      ],
      type: "object"
    },
    RightsType: {
      type: "string",
      enum: [
        "pr",
        "mr",
        "sr"
      ]
    },
    RoleCode: {
      type: "string",
      enum: [
        "A",
        "AD",
        "AM",
        "AQ",
        "AR",
        "C",
        "CA",
        "E",
        "ES",
        "OP",
        "PA",
        "PRF",
        "SA",
        "SE",
        "SR",
        "TR",
        "WR"
      ]
    },
    SchemaV1Messages: {
      allOf: [
        {
          $ref: "#/definitions/Messages"
        },
        {
          additionalProperties: true,
          properties: {
            schema: {
              type: "string"
            },
            schemaDescription: {
              type: "string"
            }
          },
          required: [
            "schema",
            "schemaDescription"
          ],
          type: "object"
        }
      ]
    },
    SchemaV1Output: {
      additionalProperties: false,
      properties: {
        header: {
          $ref: "#/definitions/HdrRecord"
        },
        works: {
          items: {
            $ref: "#/definitions/SchemaV1WorkOutput"
          },
          type: "array"
        }
      },
      required: [
        "works"
      ],
      type: "object"
    },
    SchemaV1WorkOutput: {
      additionalProperties: false,
      properties: {
        flags: {
          $ref: "#/definitions/Flags"
        },
        identifiers: {
          type: "array",
          items: {
            oneOf: [
              {
                $ref: "#/definitions/WorkIdentifier"
              },
              {
                $ref: "#/definitions/IswcIdentifier"
              }
            ]
          }
        },
        messages: {
          $ref: "#/definitions/SchemaV1Messages"
        },
        parties: {
          items: {
            $ref: "#/definitions/Participant"
          },
          type: "array"
        },
        recordings: {
          items: {
            $ref: "#/definitions/Recording"
          },
          type: "array"
        },
        titles: {
          items: {
            $ref: "#/definitions/WorkTitle"
          },
          type: "array"
        }
      },
      required: [
        "messages"
      ],
      type: "object"
    },
    Share: {
      additionalProperties: false,
      properties: {
        rightsType: {
          $ref: "#/definitions/RightsType"
        },
        society: {
          $ref: "#/definitions/SocietyCode"
        },
        value: {
          type: "number",
          minimum: 0,
          maximum: 100
        }
      },
      required: [
        "rightsType",
        "value"
      ],
      type: "object"
    },
    TerritoryShareType: {
      additionalProperties: false,
      properties: {
        shares: {
          items: {
            $ref: "#/definitions/Share"
          },
          type: "array"
        },
        type: {
          enum: [
            "own",
            "coll"
          ],
          type: "string"
        }
      },
      required: [
        "type",
        "shares"
      ],
      type: "object"
    },
    WorkIdentifier: {
      additionalProperties: false,
      type: "object",
      required: [
        "type",
        "value"
      ],
      properties: {
        type: {
          type: "string",
          enum: [
            "publisherWorkId",
            "societyWorkId",
            "submitterWorkId",
            "assetId",
            "proprietary"
          ]
        },
        value: {
          type: "string"
        },
        source: {
          $ref: "#/definitions/IdentifierNamespace"
        }
      }
    },
    WorkTitle: {
      additionalProperties: false,
      properties: {
        language: {
          $ref: "#/definitions/LanguageCode"
        },
        type: {
          $ref: "#/definitions/TitleTypeCode"
        },
        value: {
          type: "string"
        }
      },
      required: [
        "value"
      ],
      type: "object"
    },
    TisNumericCode: {
      type: "string",
      enum: [
        "0004",
        "004",
        "4",
        "0008",
        "008",
        "8",
        "0012",
        "012",
        "12",
        "0020",
        "020",
        "20",
        "0024",
        "024",
        "24",
        "0028",
        "028",
        "28",
        "0031",
        "031",
        "31",
        "0032",
        "032",
        "32",
        "0036",
        "036",
        "36",
        "0040",
        "040",
        "40",
        "0044",
        "044",
        "44",
        "0048",
        "048",
        "48",
        "0050",
        "050",
        "50",
        "0051",
        "051",
        "51",
        "0052",
        "052",
        "52",
        "0056",
        "056",
        "56",
        "0064",
        "064",
        "64",
        "0068",
        "068",
        "68",
        "0070",
        "070",
        "70",
        "0072",
        "072",
        "72",
        "0076",
        "076",
        "76",
        "0084",
        "084",
        "84",
        "0090",
        "090",
        "90",
        "0096",
        "096",
        "96",
        "0100",
        "100",
        "0104",
        "104",
        "0108",
        "108",
        "0112",
        "112",
        "0116",
        "116",
        "0120",
        "120",
        "0124",
        "124",
        "0132",
        "132",
        "0140",
        "140",
        "0144",
        "144",
        "0148",
        "148",
        "0152",
        "152",
        "0156",
        "156",
        "0158",
        "158",
        "0170",
        "170",
        "0174",
        "174",
        "0178",
        "178",
        "0180",
        "180",
        "0188",
        "188",
        "0191",
        "191",
        "0192",
        "192",
        "0196",
        "196",
        "0203",
        "203",
        "0204",
        "204",
        "0208",
        "208",
        "0212",
        "212",
        "0214",
        "214",
        "0218",
        "218",
        "0222",
        "222",
        "0226",
        "226",
        "0231",
        "231",
        "0232",
        "232",
        "0233",
        "233",
        "0242",
        "242",
        "0246",
        "246",
        "0250",
        "250",
        "0258",
        "258",
        "0262",
        "262",
        "0266",
        "266",
        "0268",
        "268",
        "0270",
        "270",
        "0276",
        "276",
        "0288",
        "288",
        "0296",
        "296",
        "0300",
        "300",
        "0308",
        "308",
        "0320",
        "320",
        "0324",
        "324",
        "0328",
        "328",
        "0332",
        "332",
        "0336",
        "336",
        "0340",
        "340",
        "0344",
        "344",
        "0348",
        "348",
        "0352",
        "352",
        "0356",
        "356",
        "0360",
        "360",
        "0364",
        "364",
        "0368",
        "368",
        "0372",
        "372",
        "0376",
        "376",
        "0380",
        "380",
        "0384",
        "384",
        "0388",
        "388",
        "0392",
        "392",
        "0398",
        "398",
        "0400",
        "400",
        "0404",
        "404",
        "0408",
        "408",
        "0410",
        "410",
        "0414",
        "414",
        "0417",
        "417",
        "0418",
        "418",
        "0422",
        "422",
        "0426",
        "426",
        "0428",
        "428",
        "0430",
        "430",
        "0434",
        "434",
        "0438",
        "438",
        "0440",
        "440",
        "0442",
        "442",
        "0446",
        "446",
        "0450",
        "450",
        "0454",
        "454",
        "0458",
        "458",
        "0462",
        "462",
        "0466",
        "466",
        "0470",
        "470",
        "0478",
        "478",
        "0480",
        "480",
        "0484",
        "484",
        "0492",
        "492",
        "0496",
        "496",
        "0498",
        "498",
        "0499",
        "499",
        "0504",
        "504",
        "0508",
        "508",
        "0512",
        "512",
        "0516",
        "516",
        "0520",
        "520",
        "0524",
        "524",
        "0528",
        "528",
        "0540",
        "540",
        "0548",
        "548",
        "0554",
        "554",
        "0558",
        "558",
        "0562",
        "562",
        "0566",
        "566",
        "0578",
        "578",
        "0583",
        "583",
        "0584",
        "584",
        "0585",
        "585",
        "0586",
        "586",
        "0591",
        "591",
        "0598",
        "598",
        "0600",
        "600",
        "0604",
        "604",
        "0608",
        "608",
        "0616",
        "616",
        "0620",
        "620",
        "0624",
        "624",
        "0626",
        "626",
        "0630",
        "630",
        "0634",
        "634",
        "0642",
        "642",
        "0643",
        "643",
        "0646",
        "646",
        "0659",
        "659",
        "0662",
        "662",
        "0670",
        "670",
        "0674",
        "674",
        "0678",
        "678",
        "0682",
        "682",
        "0686",
        "686",
        "0688",
        "688",
        "0690",
        "690",
        "0694",
        "694",
        "0702",
        "702",
        "0703",
        "703",
        "0704",
        "704",
        "0705",
        "705",
        "0706",
        "706",
        "0710",
        "710",
        "0716",
        "716",
        "0724",
        "724",
        "0728",
        "728",
        "0729",
        "729",
        "0732",
        "732",
        "0740",
        "740",
        "0748",
        "748",
        "0752",
        "752",
        "0756",
        "756",
        "0760",
        "760",
        "0762",
        "762",
        "0764",
        "764",
        "0768",
        "768",
        "0776",
        "776",
        "0780",
        "780",
        "0784",
        "784",
        "0788",
        "788",
        "0792",
        "792",
        "0795",
        "795",
        "0798",
        "798",
        "0800",
        "800",
        "0804",
        "804",
        "0807",
        "807",
        "0818",
        "818",
        "0826",
        "826",
        "0834",
        "834",
        "0840",
        "840",
        "0854",
        "854",
        "0858",
        "858",
        "0860",
        "860",
        "0862",
        "862",
        "0882",
        "882",
        "0887",
        "887",
        "0894",
        "894",
        "2100",
        "2101",
        "2102",
        "2103",
        "2104",
        "2105",
        "2106",
        "2107",
        "2108",
        "2109",
        "2110",
        "2111",
        "2112",
        "2113",
        "2114",
        "2115",
        "2116",
        "2117",
        "2118",
        "2119",
        "2120",
        "2121",
        "2122",
        "2123",
        "2124",
        "2125",
        "2126",
        "2127",
        "2128",
        "2129",
        "2130",
        "2131",
        "2132",
        "2133",
        "2134",
        "2136"
      ]
    },
    ControlledFlag: {
      type: "string",
      enum: [
        "yes",
        "no"
      ]
    },
    TitleTypeCode: {
      type: "string",
      enum: [
        "AL",
        "ALT",
        "AT",
        "ET",
        "FT",
        "IT",
        "NAT",
        "OL",
        "OT",
        "PT",
        "RT",
        "TE",
        "TT",
        "UT"
      ]
    },
    IdentifierSource: {
      type: "string",
      enum: [
        "001",
        "002",
        "003",
        "004",
        "005",
        "006",
        "007",
        "008",
        "009",
        "010",
        "011",
        "012",
        "013",
        "014",
        "015",
        "016",
        "017",
        "018",
        "019",
        "020",
        "021",
        "022",
        "023",
        "024",
        "025",
        "026",
        "027",
        "028",
        "029",
        "030",
        "031",
        "032",
        "033",
        "034",
        "035",
        "036",
        "037",
        "038",
        "039",
        "040",
        "041",
        "042",
        "043",
        "044",
        "045",
        "046",
        "047",
        "048",
        "049",
        "050",
        "051",
        "052",
        "053",
        "054",
        "055",
        "056",
        "057",
        "058",
        "059",
        "060",
        "061",
        "062",
        "063",
        "064",
        "065",
        "066",
        "067",
        "068",
        "069",
        "070",
        "071",
        "072",
        "073",
        "074",
        "075",
        "076",
        "077",
        "078",
        "079",
        "080",
        "081",
        "082",
        "083",
        "084",
        "085",
        "086",
        "087",
        "088",
        "089",
        "090",
        "091",
        "092",
        "093",
        "094",
        "095",
        "096",
        "097",
        "098",
        "099",
        "1",
        "10",
        "101",
        "102",
        "103",
        "104",
        "105",
        "106",
        "107",
        "108",
        "109",
        "11",
        "110",
        "111",
        "112",
        "113",
        "114",
        "115",
        "116",
        "117",
        "118",
        "119",
        "12",
        "120",
        "121",
        "122",
        "123",
        "124",
        "125",
        "126",
        "127",
        "128",
        "129",
        "13",
        "130",
        "131",
        "132",
        "133",
        "134",
        "135",
        "136",
        "137",
        "138",
        "139",
        "14",
        "140",
        "141",
        "142",
        "143",
        "144",
        "145",
        "146",
        "147",
        "148",
        "149",
        "15",
        "150",
        "151",
        "152",
        "153",
        "154",
        "155",
        "156",
        "157",
        "158",
        "159",
        "16",
        "160",
        "161",
        "162",
        "163",
        "164",
        "166",
        "167",
        "168",
        "169",
        "17",
        "170",
        "171",
        "172",
        "173",
        "174",
        "175",
        "176",
        "177",
        "178",
        "179",
        "18",
        "180",
        "181",
        "182",
        "183",
        "184",
        "185",
        "186",
        "187",
        "188",
        "189",
        "19",
        "190",
        "191",
        "192",
        "193",
        "194",
        "195",
        "196",
        "197",
        "198",
        "199",
        "2",
        "20",
        "200",
        "201",
        "202",
        "203",
        "204",
        "205",
        "206",
        "207",
        "208",
        "209",
        "21",
        "210",
        "212",
        "213",
        "214",
        "215",
        "216",
        "217",
        "218",
        "219",
        "22",
        "220",
        "221",
        "222",
        "223",
        "224",
        "225",
        "226",
        "227",
        "228",
        "229",
        "23",
        "230",
        "231",
        "232",
        "233",
        "234",
        "235",
        "236",
        "237",
        "238",
        "239",
        "24",
        "240",
        "241",
        "242",
        "243",
        "244",
        "245",
        "246",
        "247",
        "248",
        "249",
        "25",
        "250",
        "251",
        "252",
        "253",
        "254",
        "255",
        "256",
        "257",
        "258",
        "259",
        "26",
        "260",
        "261",
        "262",
        "263",
        "264",
        "265",
        "266",
        "267",
        "268",
        "269",
        "27",
        "270",
        "271",
        "272",
        "273",
        "274",
        "275",
        "276",
        "277",
        "278",
        "279",
        "28",
        "280",
        "282",
        "283",
        "284",
        "285",
        "286",
        "287",
        "288",
        "289",
        "29",
        "290",
        "291",
        "292",
        "293",
        "294",
        "295",
        "296",
        "297",
        "298",
        "299",
        "3",
        "30",
        "300",
        "301",
        "302",
        "303",
        "304",
        "305",
        "306",
        "307",
        "308",
        "309",
        "31",
        "310",
        "311",
        "312",
        "313",
        "314",
        "315",
        "316",
        "317",
        "318",
        "319",
        "32",
        "320",
        "321",
        "322",
        "323",
        "324",
        "325",
        "326",
        "327",
        "328",
        "329",
        "33",
        "330",
        "331",
        "332",
        "333",
        "334",
        "335",
        "336",
        "337",
        "338",
        "339",
        "34",
        "340",
        "341",
        "342",
        "343",
        "344",
        "345",
        "346",
        "347",
        "348",
        "349",
        "35",
        "350",
        "351",
        "352",
        "353",
        "354",
        "355",
        "356",
        "357",
        "358",
        "359",
        "36",
        "360",
        "361",
        "362",
        "363",
        "37",
        "38",
        "39",
        "4",
        "40",
        "41",
        "42",
        "43",
        "44",
        "45",
        "46",
        "47",
        "48",
        "49",
        "5",
        "50",
        "51",
        "52",
        "53",
        "54",
        "55",
        "555",
        "56",
        "57",
        "58",
        "59",
        "590",
        "591",
        "592",
        "6",
        "60",
        "61",
        "62",
        "63",
        "635",
        "64",
        "65",
        "658",
        "66",
        "67",
        "672",
        "68",
        "69",
        "7",
        "70",
        "700",
        "701",
        "702",
        "703",
        "704",
        "705",
        "707",
        "708",
        "71",
        "710",
        "72",
        "73",
        "74",
        "75",
        "758",
        "76",
        "77",
        "775",
        "776",
        "777",
        "778",
        "779",
        "78",
        "780",
        "781",
        "782",
        "783",
        "784",
        "785",
        "786",
        "787",
        "788",
        "789",
        "79",
        "790",
        "791",
        "792",
        "793",
        "8",
        "80",
        "81",
        "82",
        "83",
        "84",
        "85",
        "86",
        "87",
        "88",
        "888",
        "89",
        "9",
        "90",
        "91",
        "92",
        "93",
        "94",
        "95",
        "96",
        "97",
        "98",
        "99",
        "catalogNumber",
        "ean",
        "isrc",
        "iswc",
        "proprietary",
        "submitterWorkNumber"
      ]
    },
    MessageType: {
      type: "string",
      enum: [
        "nwr",
        "rev",
        "ack"
      ]
    },
    AiUsageIndicator: {
      type: "string",
      enum: [
        "A",
        "B",
        "M",
        "N",
        "T",
        "U",
        "Y"
      ]
    },
    CharacterSetCode: {
      type: "string",
      enum: [
        "ISO-8859-1",
        "ISO-8859-10",
        "ISO-8859-2",
        "ISO-8859-3",
        "ISO-8859-4",
        "ISO-8859-5",
        "ISO-8859-6",
        "ISO-8859-7",
        "ISO-8859-8",
        "ISO-8859-9"
      ]
    },
    SocietyCode: {
      type: "string",
      enum: [
        "001",
        "002",
        "003",
        "004",
        "005",
        "006",
        "007",
        "008",
        "009",
        "010",
        "011",
        "012",
        "013",
        "014",
        "015",
        "016",
        "017",
        "018",
        "019",
        "020",
        "021",
        "022",
        "023",
        "024",
        "025",
        "026",
        "027",
        "028",
        "029",
        "030",
        "031",
        "032",
        "033",
        "034",
        "035",
        "036",
        "037",
        "038",
        "039",
        "040",
        "041",
        "042",
        "043",
        "044",
        "045",
        "046",
        "047",
        "048",
        "049",
        "050",
        "051",
        "052",
        "053",
        "054",
        "055",
        "056",
        "057",
        "058",
        "059",
        "060",
        "061",
        "062",
        "063",
        "064",
        "065",
        "066",
        "067",
        "068",
        "069",
        "070",
        "071",
        "072",
        "073",
        "074",
        "075",
        "076",
        "077",
        "078",
        "079",
        "080",
        "081",
        "082",
        "083",
        "084",
        "085",
        "086",
        "087",
        "088",
        "089",
        "090",
        "091",
        "092",
        "093",
        "094",
        "095",
        "096",
        "097",
        "098",
        "099",
        "1",
        "10",
        "101",
        "102",
        "103",
        "104",
        "105",
        "106",
        "107",
        "108",
        "109",
        "11",
        "110",
        "111",
        "112",
        "113",
        "114",
        "115",
        "116",
        "117",
        "118",
        "119",
        "12",
        "120",
        "121",
        "122",
        "123",
        "124",
        "125",
        "126",
        "127",
        "128",
        "129",
        "13",
        "130",
        "131",
        "132",
        "133",
        "134",
        "135",
        "136",
        "137",
        "138",
        "139",
        "14",
        "140",
        "141",
        "142",
        "143",
        "144",
        "145",
        "146",
        "147",
        "148",
        "149",
        "15",
        "150",
        "151",
        "152",
        "153",
        "154",
        "155",
        "156",
        "157",
        "158",
        "159",
        "16",
        "160",
        "161",
        "162",
        "163",
        "164",
        "166",
        "167",
        "168",
        "169",
        "17",
        "170",
        "171",
        "172",
        "173",
        "174",
        "175",
        "176",
        "177",
        "178",
        "179",
        "18",
        "180",
        "181",
        "182",
        "183",
        "184",
        "185",
        "186",
        "187",
        "188",
        "189",
        "19",
        "190",
        "191",
        "192",
        "193",
        "194",
        "195",
        "196",
        "197",
        "198",
        "199",
        "2",
        "20",
        "200",
        "201",
        "202",
        "203",
        "204",
        "205",
        "206",
        "207",
        "208",
        "209",
        "21",
        "210",
        "212",
        "213",
        "214",
        "215",
        "216",
        "217",
        "218",
        "219",
        "22",
        "220",
        "221",
        "222",
        "223",
        "224",
        "225",
        "226",
        "227",
        "228",
        "229",
        "23",
        "230",
        "231",
        "232",
        "233",
        "234",
        "235",
        "236",
        "237",
        "238",
        "239",
        "24",
        "240",
        "241",
        "242",
        "243",
        "244",
        "245",
        "246",
        "247",
        "248",
        "249",
        "25",
        "250",
        "251",
        "252",
        "253",
        "254",
        "255",
        "256",
        "257",
        "258",
        "259",
        "26",
        "260",
        "261",
        "262",
        "263",
        "264",
        "265",
        "266",
        "267",
        "268",
        "269",
        "27",
        "270",
        "271",
        "272",
        "273",
        "274",
        "275",
        "276",
        "277",
        "278",
        "279",
        "28",
        "280",
        "282",
        "283",
        "284",
        "285",
        "286",
        "287",
        "288",
        "289",
        "29",
        "290",
        "291",
        "292",
        "293",
        "294",
        "295",
        "296",
        "297",
        "298",
        "299",
        "3",
        "30",
        "300",
        "301",
        "302",
        "303",
        "304",
        "305",
        "306",
        "307",
        "308",
        "309",
        "31",
        "310",
        "311",
        "312",
        "313",
        "314",
        "315",
        "316",
        "317",
        "318",
        "319",
        "32",
        "320",
        "321",
        "322",
        "323",
        "324",
        "325",
        "326",
        "327",
        "328",
        "329",
        "33",
        "330",
        "331",
        "332",
        "333",
        "334",
        "335",
        "336",
        "337",
        "338",
        "339",
        "34",
        "340",
        "341",
        "342",
        "343",
        "344",
        "345",
        "346",
        "347",
        "348",
        "349",
        "35",
        "350",
        "351",
        "352",
        "353",
        "354",
        "355",
        "356",
        "357",
        "358",
        "359",
        "36",
        "360",
        "361",
        "362",
        "363",
        "37",
        "38",
        "39",
        "4",
        "40",
        "41",
        "42",
        "43",
        "44",
        "45",
        "46",
        "47",
        "48",
        "49",
        "5",
        "50",
        "51",
        "52",
        "53",
        "54",
        "55",
        "555",
        "56",
        "57",
        "58",
        "59",
        "590",
        "591",
        "592",
        "6",
        "60",
        "61",
        "62",
        "63",
        "635",
        "64",
        "65",
        "658",
        "66",
        "67",
        "672",
        "68",
        "69",
        "7",
        "70",
        "700",
        "701",
        "702",
        "703",
        "704",
        "705",
        "707",
        "708",
        "71",
        "710",
        "72",
        "73",
        "74",
        "75",
        "758",
        "76",
        "77",
        "775",
        "776",
        "777",
        "778",
        "779",
        "78",
        "780",
        "781",
        "782",
        "783",
        "784",
        "785",
        "786",
        "787",
        "788",
        "789",
        "79",
        "790",
        "791",
        "792",
        "793",
        "8",
        "80",
        "81",
        "82",
        "83",
        "84",
        "85",
        "86",
        "87",
        "88",
        "888",
        "89",
        "9",
        "90",
        "91",
        "92",
        "93",
        "94",
        "95",
        "96",
        "97",
        "98",
        "99"
      ]
    },
    LanguageCode: {
      type: "string",
      enum: [
        "AA",
        "AB",
        "AF",
        "AM",
        "AR",
        "AS",
        "AY",
        "AZ",
        "BA",
        "BE",
        "BG",
        "BH",
        "BI",
        "BN",
        "BO",
        "BR",
        "CA",
        "CO",
        "CS",
        "CY",
        "DA",
        "DE",
        "DZ",
        "EL",
        "EN",
        "EO",
        "ES",
        "ET",
        "EU",
        "FA",
        "FI",
        "FJ",
        "FO",
        "FR",
        "FY",
        "GA",
        "GD",
        "GL",
        "GN",
        "GU",
        "HA",
        "HI",
        "HR",
        "HU",
        "HW",
        "HY",
        "IA",
        "IE",
        "IK",
        "IN",
        "IS",
        "IT",
        "IW",
        "JA",
        "JI",
        "JW",
        "KA",
        "KK",
        "KL",
        "KM",
        "KN",
        "KO",
        "KS",
        "KU",
        "KY",
        "LA",
        "LN",
        "LO",
        "LT",
        "LV",
        "MG",
        "MI",
        "MK",
        "ML",
        "MN",
        "MO",
        "MR",
        "MS",
        "MT",
        "MY",
        "NA",
        "ND",
        "NE",
        "NL",
        "NO",
        "NS",
        "OC",
        "OM",
        "OR",
        "PA",
        "PL",
        "PM",
        "PS",
        "PT",
        "QU",
        "RM",
        "RN",
        "RO",
        "RU",
        "RW",
        "SA",
        "SD",
        "SG",
        "SH",
        "SI",
        "SK",
        "SL",
        "SM",
        "SN",
        "SO",
        "SQ",
        "SR",
        "SS",
        "ST",
        "SU",
        "SV",
        "SW",
        "TA",
        "TE",
        "TG",
        "TH",
        "TI",
        "TK",
        "TL",
        "TN",
        "TO",
        "TR",
        "TS",
        "TT",
        "TW",
        "UK",
        "UR",
        "UZ",
        "VE",
        "VI",
        "VO",
        "WO",
        "XH",
        "YO",
        "ZH",
        "ZU"
      ]
    },
    RevocationReasonCode: {
      type: "string",
      enum: [
        "AN",
        "NC",
        "NE",
        "NM"
      ]
    },
    AnomalousWorkReasonCode: {
      type: "string",
      enum: [
        "IPS",
        "UNA"
      ]
    },
    Conventions: {
      additionalProperties: false,
      properties: {
        publisherShare: {
          type: "string",
          enum: [
            "summed",
            "perWriterChain"
          ]
        },
        strictEdi: {
          type: "string",
          enum: [
            "yes",
            "no"
          ]
        },
        writerControl: {
          type: "string",
          enum: [
            "swrOnly",
            "swrOwr"
          ]
        }
      },
      required: [
        "publisherShare",
        "writerControl"
      ],
      type: "object"
    },
    IdentifierNamespace: {
      additionalProperties: false,
      type: "object",
      required: [
        "type",
        "value"
      ],
      properties: {
        type: {
          type: "string",
          enum: [
            "ipiNameNumber",
            "cisacSociety",
            "cwrSubmitter",
            "dpid"
          ]
        },
        value: {
          type: "string"
        },
        name: {
          type: "string"
        }
      }
    },
    Tag: {
      additionalProperties: false,
      type: "object",
      required: [
        "name",
        "value"
      ],
      properties: {
        name: {
          type: "string",
          minLength: 1
        },
        value: {
          type: "array",
          minItems: 1,
          items: {
            type: "string",
            minLength: 1
          }
        }
      }
    },
    IswcIdentifier: {
      additionalProperties: false,
      type: "object",
      required: [
        "iswc"
      ],
      properties: {
        iswc: {
          type: "array",
          items: {
            type: "string",
            pattern: "^(?:T-\\d{3}\\.\\d{3}\\.\\d{3}-\\d|T\\d{10}|T-\\d{9}-\\d)$"
          },
          minItems: 1
        }
      }
    }
  }
};

// src/cwr-sdk/json-schemas/cwr-edi-field-limits-v1.0.json
var cwr_edi_field_limits_v1_0_default = {
  id: "cwr-edi-field-limits-v1.0",
  schemaId: "cwr-json-v1.0",
  cwrVersion: "2.2",
  cwrRevision: 3,
  description: 'CWR EDI length and character class of each CWR-JSON free-text field. A file with header.conventions.strictEdi = "yes" keeps every value within these limits.',
  pathSyntax: 'Dot path from the file root. "name[]" steps into every item of an array. "where" / "whereNot" match properties of the item of the last array step before the value. "nested" adds the items found under that key, at any depth, to every array step. Lengths count characters, not bytes.',
  partsRule: 'When "parts" is present the JSON value is the EDI parts joined with one space (first name, then last name). maxLength is the sum of the parts plus the spaces.',
  charsets: {
    titles: "Titles section of the CIS character set (SR06-1311) named in header.characterSet; ASCII when omitted.",
    names: "Names section of the CIS character set named in header.characterSet; ASCII when omitted.",
    ascii: "The CIS character set named in header.characterSet; ASCII when omitted.",
    any: "Any UTF-8 text (non-Roman records)."
  },
  fields: [
    {
      id: "senderIdentifier",
      path: "header.senderIdentifier",
      maxLength: 11,
      charset: "ascii",
      source: [
        {
          records: [
            "HDR"
          ],
          field: "SenderIdentifier",
          length: 11
        }
      ]
    },
    {
      id: "senderName",
      path: "header.senderName",
      maxLength: 45,
      charset: "ascii",
      source: [
        {
          records: [
            "HDR"
          ],
          field: "SenderName",
          length: 45
        }
      ]
    },
    {
      id: "characterSet",
      path: "header.characterSet",
      maxLength: 15,
      charset: "ascii",
      source: [
        {
          records: [
            "HDR"
          ],
          field: "CharacterSet",
          length: 15
        }
      ]
    },
    {
      id: "softwarePackage",
      path: "header.softwarePackage",
      maxLength: 30,
      charset: "ascii",
      source: [
        {
          records: [
            "HDR"
          ],
          field: "SoftwarePackage",
          length: 30
        }
      ]
    },
    {
      id: "softwarePackageVersion",
      path: "header.softwarePackageVersion",
      maxLength: 30,
      charset: "ascii",
      source: [
        {
          records: [
            "HDR"
          ],
          field: "SoftwarePackageVersion",
          length: 30
        }
      ]
    },
    {
      id: "workTitle",
      path: "works[].titles[].value",
      where: {
        type: [
          "TT"
        ]
      },
      maxLength: 60,
      charset: "titles",
      source: [
        {
          records: [
            "NWR",
            "REV"
          ],
          field: "WorkTitle",
          length: 60
        }
      ]
    },
    {
      id: "alternateTitle",
      path: "works[].titles[].value",
      whereNot: {
        type: [
          "TT",
          "NAT",
          "OT"
        ]
      },
      maxLength: 60,
      charset: "titles",
      source: [
        {
          records: [
            "ALT"
          ],
          field: "AlternateTitle",
          length: 60
        }
      ]
    },
    {
      id: "nonRomanTitle",
      path: "works[].titles[].value",
      where: {
        type: [
          "NAT",
          "OT"
        ]
      },
      maxLength: 640,
      charset: "any",
      source: [
        {
          records: [
            "NAT"
          ],
          field: "Title",
          length: 640
        }
      ],
      note: "OT is written to CWR EDI as a NAT record with title type OT."
    },
    {
      id: "writerName",
      path: "works[].parties[].name",
      where: {
        role: [
          "A",
          "AD",
          "AR",
          "C",
          "CA",
          "PRF",
          "SA",
          "SR",
          "TR",
          "WR"
        ]
      },
      nested: "representedBy",
      maxLength: 76,
      parts: [
        30,
        45
      ],
      charset: "names",
      source: [
        {
          records: [
            "SWR",
            "OWR"
          ],
          field: "WriterFirstName",
          length: 30
        },
        {
          records: [
            "SWR",
            "OWR"
          ],
          field: "WriterLastName",
          length: 45
        }
      ],
      note: "First name and last name are separate EDI fields. A converter that still has both checks each part."
    },
    {
      id: "publisherName",
      path: "works[].parties[].name",
      where: {
        role: [
          "AM",
          "AQ",
          "E",
          "ES",
          "OP",
          "PA",
          "SE"
        ]
      },
      nested: "representedBy",
      maxLength: 45,
      charset: "names",
      source: [
        {
          records: [
            "SPU",
            "OPU",
            "PWR"
          ],
          field: "PublisherName",
          length: 45
        }
      ],
      note: "PA is both a writer designation and a publisher type; it is checked as a publisher."
    },
    {
      id: "writerNameDomestic",
      path: "works[].parties[].nameDomestic",
      where: {
        role: [
          "A",
          "AD",
          "AR",
          "C",
          "CA",
          "PRF",
          "SA",
          "SR",
          "TR",
          "WR"
        ]
      },
      nested: "representedBy",
      maxLength: 321,
      parts: [
        160,
        160
      ],
      charset: "any",
      source: [
        {
          records: [
            "NWN"
          ],
          field: "WriterFirstName",
          length: 160
        },
        {
          records: [
            "NWN"
          ],
          field: "WriterLastName",
          length: 160
        }
      ]
    },
    {
      id: "publisherNameDomestic",
      path: "works[].parties[].nameDomestic",
      where: {
        role: [
          "AM",
          "AQ",
          "E",
          "ES",
          "OP",
          "PA",
          "SE"
        ]
      },
      nested: "representedBy",
      maxLength: 480,
      charset: "any",
      source: [
        {
          records: [
            "NPN"
          ],
          field: "PublisherName",
          length: 480
        }
      ]
    },
    {
      id: "partyId",
      path: "works[].parties[].partyId",
      nested: "representedBy",
      maxLength: 9,
      charset: "ascii",
      source: [
        {
          records: [
            "SPU",
            "OPU",
            "SWR",
            "OWR"
          ],
          field: "InterestedPartyNumber",
          length: 9
        }
      ]
    },
    {
      id: "partyAgreementNumber",
      path: "works[].parties[].agreementNumber.value",
      nested: "representedBy",
      maxLength: 14,
      charset: "ascii",
      source: [
        {
          records: [
            "SPU",
            "OPU"
          ],
          field: "SubmitterAgreementNumber",
          length: 14
        }
      ],
      note: "The society-assigned agreement number has the same length."
    },
    {
      id: "territoryAgreementNumber",
      path: "works[].parties[].territories[].agreementNumber.value",
      nested: "representedBy",
      maxLength: 14,
      charset: "ascii",
      source: [
        {
          records: [
            "SPU",
            "OPU"
          ],
          field: "SubmitterAgreementNumber",
          length: 14
        }
      ],
      note: "The society-assigned agreement number has the same length."
    },
    {
      id: "submitterWorkId",
      path: "works[].identifiers[].value",
      where: {
        type: [
          "submitterWorkId"
        ]
      },
      maxLength: 14,
      charset: "ascii",
      source: [
        {
          records: [
            "NWR",
            "REV"
          ],
          field: "SubmitterWorkNumber",
          length: 14
        }
      ]
    },
    {
      id: "workIdentifier",
      path: "works[].identifiers[].value",
      whereNot: {
        type: [
          "submitterWorkId"
        ]
      },
      maxLength: 14,
      charset: "ascii",
      source: [
        {
          records: [
            "XRF"
          ],
          field: "Identifier",
          length: 14
        }
      ]
    },
    {
      id: "identifierSourceName",
      path: "works[].identifiers[].source.name",
      maxLength: 45,
      charset: "ascii",
      source: [
        {
          records: [
            "HDR"
          ],
          field: "SenderName",
          length: 45
        }
      ]
    },
    {
      id: "recordingTitle",
      path: "works[].recordings[].title",
      maxLength: 60,
      charset: "titles",
      source: [
        {
          records: [
            "REC"
          ],
          field: "RecordingTitle",
          length: 60
        }
      ]
    },
    {
      id: "recordingVersion",
      path: "works[].recordings[].version",
      maxLength: 60,
      charset: "titles",
      source: [
        {
          records: [
            "REC"
          ],
          field: "VersionTitle",
          length: 60
        }
      ]
    },
    {
      id: "isrc",
      path: "works[].recordings[].isrc[]",
      maxLength: 12,
      charset: "ascii",
      source: [
        {
          records: [
            "REC"
          ],
          field: "ISRC",
          length: 12
        }
      ]
    },
    {
      id: "releaseTitle",
      path: "works[].recordings[].releases[].title",
      maxLength: 60,
      charset: "titles",
      source: [
        {
          records: [
            "REC"
          ],
          field: "AlbumTitle",
          length: 60
        }
      ]
    },
    {
      id: "releaseLabel",
      path: "works[].recordings[].releases[].label",
      maxLength: 60,
      charset: "ascii",
      source: [
        {
          records: [
            "REC"
          ],
          field: "RecordLabel",
          length: 60
        }
      ],
      note: "Album Label has the same length."
    },
    {
      id: "releaseCatno",
      path: "works[].recordings[].releases[].catno",
      maxLength: 18,
      charset: "ascii",
      source: [
        {
          records: [
            "REC"
          ],
          field: "ReleaseCatalogNumber",
          length: 18
        }
      ]
    },
    {
      id: "ean",
      path: "works[].recordings[].releases[].ean[]",
      maxLength: 13,
      charset: "ascii",
      source: [
        {
          records: [
            "REC"
          ],
          field: "EAN",
          length: 13
        }
      ]
    },
    {
      id: "ackCreationTitle",
      path: "works[].messages.creationTitle",
      maxLength: 60,
      charset: "titles",
      context: "ack",
      source: [
        {
          records: [
            "ACK"
          ],
          field: "CreationTitle",
          length: 60
        }
      ]
    },
    {
      id: "ackSubmitterCreationNumber",
      path: "works[].messages.submitterCreationNumber",
      maxLength: 20,
      charset: "ascii",
      context: "ack",
      source: [
        {
          records: [
            "ACK"
          ],
          field: "SubmitterCreationNumber",
          length: 20
        }
      ]
    },
    {
      id: "ackRecipientCreationNumber",
      path: "works[].messages.recipientCreationNumber",
      maxLength: 20,
      charset: "ascii",
      context: "ack",
      source: [
        {
          records: [
            "ACK"
          ],
          field: "RecipientCreationNumber",
          length: 20
        }
      ]
    },
    {
      id: "messageText",
      path: "works[].messages.msgs[].message",
      maxLength: 150,
      charset: "ascii",
      context: "ack",
      source: [
        {
          records: [
            "MSG"
          ],
          field: "MessageText",
          length: 150
        }
      ]
    }
  ]
};

// src/cwr-sdk/edi/ediFieldLimits.ts
var document = cwr_edi_field_limits_v1_0_default;
function getEdiFieldLimits() {
  return document;
}
__name(getEdiFieldLimits, "getEdiFieldLimits");
function getEdiFieldLimit(id) {
  return document.fields.find((field) => field.id === id);
}
__name(getEdiFieldLimit, "getEdiFieldLimit");
function isObject(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
__name(isObject, "isObject");
function expandNested(item, pointer, key, out, owner) {
  out.push({ node: item, pointer, item: isObject(item) ? item : owner.item });
  if (!key || !isObject(item) || !Array.isArray(item[key])) return;
  item[key].forEach((child, i) => expandNested(child, `${pointer}/${key}/${i}`, key, out, owner));
}
__name(expandNested, "expandNested");
function matches(item, filter, wanted) {
  return Object.entries(filter).every(([key, values]) => {
    const value = item?.[key];
    return (typeof value === "string" && values.includes(value)) === wanted;
  });
}
__name(matches, "matches");
function collectEdiFieldValues(document2, limit) {
  let cursors = [{ node: document2, pointer: "", item: null }];
  for (const step of limit.path.split(".")) {
    const isArray = step.endsWith("[]");
    const key = isArray ? step.slice(0, -2) : step;
    const next = [];
    for (const cursor of cursors) {
      if (!isObject(cursor.node) || !(key in cursor.node)) continue;
      const value = cursor.node[key];
      const pointer = `${cursor.pointer}/${key}`;
      if (!isArray) {
        next.push({ node: value, pointer, item: cursor.item });
      } else if (Array.isArray(value)) {
        value.forEach((item, i) => expandNested(item, `${pointer}/${i}`, limit.nested, next, cursor));
      }
    }
    cursors = next;
  }
  return cursors.filter((c) => typeof c.node === "string").filter((c) => !limit.where || matches(c.item, limit.where, true)).filter((c) => !limit.whereNot || matches(c.item, limit.whereNot, false)).map((c) => ({ pointer: c.pointer, value: c.node }));
}
__name(collectEdiFieldValues, "collectEdiFieldValues");

// src/cwr-sdk/json-schemas/schemaAssetMap.ts
var schemaAssetMap = {
  "cwr-json-v1-0": cwr_json_schema_v1_0_schema_default
};
function getSchemaAsset(schemaId) {
  const schema = schemaAssetMap[schemaId];
  if (!schema) {
    throw new Error(`Missing generated schema asset for id: ${schemaId}`);
  }
  return schema;
}
__name(getSchemaAsset, "getSchemaAsset");

// src/cwr-sdk/lookups/cwr_lookup_data_types_v1.0.json
var cwr_lookup_data_types_v1_0_default = {
  $id: "cwr_lookup_data_types_v1.0",
  version: "1.0.0",
  revision: "r1",
  source: "CISAC TIS database export (CISAC-TIS.xlsx, sheet en, 241 territories)",
  cisacSource: "CWR08-3615R2_CWR_2x_Lookup_Table_2026-03-31_EN.xml",
  cisacGeneratedAt: "2026-06-15",
  generatedAt: "2026-07-26",
  tisEntryCount: 241,
  sets: {
    roleCodes: [
      "A",
      "AD",
      "AM",
      "AQ",
      "AR",
      "C",
      "CA",
      "E",
      "ES",
      "OP",
      "PA",
      "PRF",
      "SA",
      "SE",
      "SR",
      "TR",
      "WR"
    ],
    titleTypes: [
      "AL",
      "ALT",
      "AT",
      "ET",
      "FT",
      "IT",
      "NAT",
      "OL",
      "OT",
      "PT",
      "RT",
      "TE",
      "TT",
      "UT"
    ],
    aiUsageIndicators: [
      "A",
      "B",
      "M",
      "N",
      "T",
      "U",
      "Y"
    ],
    characterSets: [
      "ISO-8859-1",
      "ISO-8859-10",
      "ISO-8859-2",
      "ISO-8859-3",
      "ISO-8859-4",
      "ISO-8859-5",
      "ISO-8859-6",
      "ISO-8859-7",
      "ISO-8859-8",
      "ISO-8859-9"
    ],
    revocationReasons: [
      "AN",
      "NC",
      "NE",
      "NM"
    ],
    anomalousWorkReasons: [
      "IPS",
      "UNA"
    ],
    societyCodes: [
      "001",
      "002",
      "003",
      "004",
      "005",
      "006",
      "007",
      "008",
      "009",
      "010",
      "011",
      "012",
      "013",
      "014",
      "015",
      "016",
      "017",
      "018",
      "019",
      "020",
      "021",
      "022",
      "023",
      "024",
      "025",
      "026",
      "027",
      "028",
      "029",
      "030",
      "031",
      "032",
      "033",
      "034",
      "035",
      "036",
      "037",
      "038",
      "039",
      "040",
      "041",
      "042",
      "043",
      "044",
      "045",
      "046",
      "047",
      "048",
      "049",
      "050",
      "051",
      "052",
      "053",
      "054",
      "055",
      "056",
      "057",
      "058",
      "059",
      "060",
      "061",
      "062",
      "063",
      "064",
      "065",
      "066",
      "067",
      "068",
      "069",
      "070",
      "071",
      "072",
      "073",
      "074",
      "075",
      "076",
      "077",
      "078",
      "079",
      "080",
      "081",
      "082",
      "083",
      "084",
      "085",
      "086",
      "087",
      "088",
      "089",
      "090",
      "091",
      "092",
      "093",
      "094",
      "095",
      "096",
      "097",
      "098",
      "099",
      "1",
      "10",
      "101",
      "102",
      "103",
      "104",
      "105",
      "106",
      "107",
      "108",
      "109",
      "11",
      "110",
      "111",
      "112",
      "113",
      "114",
      "115",
      "116",
      "117",
      "118",
      "119",
      "12",
      "120",
      "121",
      "122",
      "123",
      "124",
      "125",
      "126",
      "127",
      "128",
      "129",
      "13",
      "130",
      "131",
      "132",
      "133",
      "134",
      "135",
      "136",
      "137",
      "138",
      "139",
      "14",
      "140",
      "141",
      "142",
      "143",
      "144",
      "145",
      "146",
      "147",
      "148",
      "149",
      "15",
      "150",
      "151",
      "152",
      "153",
      "154",
      "155",
      "156",
      "157",
      "158",
      "159",
      "16",
      "160",
      "161",
      "162",
      "163",
      "164",
      "166",
      "167",
      "168",
      "169",
      "17",
      "170",
      "171",
      "172",
      "173",
      "174",
      "175",
      "176",
      "177",
      "178",
      "179",
      "18",
      "180",
      "181",
      "182",
      "183",
      "184",
      "185",
      "186",
      "187",
      "188",
      "189",
      "19",
      "190",
      "191",
      "192",
      "193",
      "194",
      "195",
      "196",
      "197",
      "198",
      "199",
      "2",
      "20",
      "200",
      "201",
      "202",
      "203",
      "204",
      "205",
      "206",
      "207",
      "208",
      "209",
      "21",
      "210",
      "212",
      "213",
      "214",
      "215",
      "216",
      "217",
      "218",
      "219",
      "22",
      "220",
      "221",
      "222",
      "223",
      "224",
      "225",
      "226",
      "227",
      "228",
      "229",
      "23",
      "230",
      "231",
      "232",
      "233",
      "234",
      "235",
      "236",
      "237",
      "238",
      "239",
      "24",
      "240",
      "241",
      "242",
      "243",
      "244",
      "245",
      "246",
      "247",
      "248",
      "249",
      "25",
      "250",
      "251",
      "252",
      "253",
      "254",
      "255",
      "256",
      "257",
      "258",
      "259",
      "26",
      "260",
      "261",
      "262",
      "263",
      "264",
      "265",
      "266",
      "267",
      "268",
      "269",
      "27",
      "270",
      "271",
      "272",
      "273",
      "274",
      "275",
      "276",
      "277",
      "278",
      "279",
      "28",
      "280",
      "282",
      "283",
      "284",
      "285",
      "286",
      "287",
      "288",
      "289",
      "29",
      "290",
      "291",
      "292",
      "293",
      "294",
      "295",
      "296",
      "297",
      "298",
      "299",
      "3",
      "30",
      "300",
      "301",
      "302",
      "303",
      "304",
      "305",
      "306",
      "307",
      "308",
      "309",
      "31",
      "310",
      "311",
      "312",
      "313",
      "314",
      "315",
      "316",
      "317",
      "318",
      "319",
      "32",
      "320",
      "321",
      "322",
      "323",
      "324",
      "325",
      "326",
      "327",
      "328",
      "329",
      "33",
      "330",
      "331",
      "332",
      "333",
      "334",
      "335",
      "336",
      "337",
      "338",
      "339",
      "34",
      "340",
      "341",
      "342",
      "343",
      "344",
      "345",
      "346",
      "347",
      "348",
      "349",
      "35",
      "350",
      "351",
      "352",
      "353",
      "354",
      "355",
      "356",
      "357",
      "358",
      "359",
      "36",
      "360",
      "361",
      "362",
      "363",
      "37",
      "38",
      "39",
      "4",
      "40",
      "41",
      "42",
      "43",
      "44",
      "45",
      "46",
      "47",
      "48",
      "49",
      "5",
      "50",
      "51",
      "52",
      "53",
      "54",
      "55",
      "555",
      "56",
      "57",
      "58",
      "59",
      "590",
      "591",
      "592",
      "6",
      "60",
      "61",
      "62",
      "63",
      "635",
      "64",
      "65",
      "658",
      "66",
      "67",
      "672",
      "68",
      "69",
      "7",
      "70",
      "700",
      "701",
      "702",
      "703",
      "704",
      "705",
      "707",
      "708",
      "71",
      "710",
      "72",
      "73",
      "74",
      "75",
      "758",
      "76",
      "77",
      "775",
      "776",
      "777",
      "778",
      "779",
      "78",
      "780",
      "781",
      "782",
      "783",
      "784",
      "785",
      "786",
      "787",
      "788",
      "789",
      "79",
      "790",
      "791",
      "792",
      "793",
      "8",
      "80",
      "81",
      "82",
      "83",
      "84",
      "85",
      "86",
      "87",
      "88",
      "888",
      "89",
      "9",
      "90",
      "91",
      "92",
      "93",
      "94",
      "95",
      "96",
      "97",
      "98",
      "99"
    ],
    languageCodes: [
      "AA",
      "AB",
      "AF",
      "AM",
      "AR",
      "AS",
      "AY",
      "AZ",
      "BA",
      "BE",
      "BG",
      "BH",
      "BI",
      "BN",
      "BO",
      "BR",
      "CA",
      "CO",
      "CS",
      "CY",
      "DA",
      "DE",
      "DZ",
      "EL",
      "EN",
      "EO",
      "ES",
      "ET",
      "EU",
      "FA",
      "FI",
      "FJ",
      "FO",
      "FR",
      "FY",
      "GA",
      "GD",
      "GL",
      "GN",
      "GU",
      "HA",
      "HI",
      "HR",
      "HU",
      "HW",
      "HY",
      "IA",
      "IE",
      "IK",
      "IN",
      "IS",
      "IT",
      "IW",
      "JA",
      "JI",
      "JW",
      "KA",
      "KK",
      "KL",
      "KM",
      "KN",
      "KO",
      "KS",
      "KU",
      "KY",
      "LA",
      "LN",
      "LO",
      "LT",
      "LV",
      "MG",
      "MI",
      "MK",
      "ML",
      "MN",
      "MO",
      "MR",
      "MS",
      "MT",
      "MY",
      "NA",
      "ND",
      "NE",
      "NL",
      "NO",
      "NS",
      "OC",
      "OM",
      "OR",
      "PA",
      "PL",
      "PM",
      "PS",
      "PT",
      "QU",
      "RM",
      "RN",
      "RO",
      "RU",
      "RW",
      "SA",
      "SD",
      "SG",
      "SH",
      "SI",
      "SK",
      "SL",
      "SM",
      "SN",
      "SO",
      "SQ",
      "SR",
      "SS",
      "ST",
      "SU",
      "SV",
      "SW",
      "TA",
      "TE",
      "TG",
      "TH",
      "TI",
      "TK",
      "TL",
      "TN",
      "TO",
      "TR",
      "TS",
      "TT",
      "TW",
      "UK",
      "UR",
      "UZ",
      "VE",
      "VI",
      "VO",
      "WO",
      "XH",
      "YO",
      "ZH",
      "ZU"
    ],
    rightsTypes: [
      "pr",
      "mr",
      "sr"
    ],
    shareTypes: [
      "own",
      "coll"
    ],
    controlled: [
      "yes",
      "no"
    ],
    identifierSources: [
      "001",
      "002",
      "003",
      "004",
      "005",
      "006",
      "007",
      "008",
      "009",
      "010",
      "011",
      "012",
      "013",
      "014",
      "015",
      "016",
      "017",
      "018",
      "019",
      "020",
      "021",
      "022",
      "023",
      "024",
      "025",
      "026",
      "027",
      "028",
      "029",
      "030",
      "031",
      "032",
      "033",
      "034",
      "035",
      "036",
      "037",
      "038",
      "039",
      "040",
      "041",
      "042",
      "043",
      "044",
      "045",
      "046",
      "047",
      "048",
      "049",
      "050",
      "051",
      "052",
      "053",
      "054",
      "055",
      "056",
      "057",
      "058",
      "059",
      "060",
      "061",
      "062",
      "063",
      "064",
      "065",
      "066",
      "067",
      "068",
      "069",
      "070",
      "071",
      "072",
      "073",
      "074",
      "075",
      "076",
      "077",
      "078",
      "079",
      "080",
      "081",
      "082",
      "083",
      "084",
      "085",
      "086",
      "087",
      "088",
      "089",
      "090",
      "091",
      "092",
      "093",
      "094",
      "095",
      "096",
      "097",
      "098",
      "099",
      "1",
      "10",
      "101",
      "102",
      "103",
      "104",
      "105",
      "106",
      "107",
      "108",
      "109",
      "11",
      "110",
      "111",
      "112",
      "113",
      "114",
      "115",
      "116",
      "117",
      "118",
      "119",
      "12",
      "120",
      "121",
      "122",
      "123",
      "124",
      "125",
      "126",
      "127",
      "128",
      "129",
      "13",
      "130",
      "131",
      "132",
      "133",
      "134",
      "135",
      "136",
      "137",
      "138",
      "139",
      "14",
      "140",
      "141",
      "142",
      "143",
      "144",
      "145",
      "146",
      "147",
      "148",
      "149",
      "15",
      "150",
      "151",
      "152",
      "153",
      "154",
      "155",
      "156",
      "157",
      "158",
      "159",
      "16",
      "160",
      "161",
      "162",
      "163",
      "164",
      "166",
      "167",
      "168",
      "169",
      "17",
      "170",
      "171",
      "172",
      "173",
      "174",
      "175",
      "176",
      "177",
      "178",
      "179",
      "18",
      "180",
      "181",
      "182",
      "183",
      "184",
      "185",
      "186",
      "187",
      "188",
      "189",
      "19",
      "190",
      "191",
      "192",
      "193",
      "194",
      "195",
      "196",
      "197",
      "198",
      "199",
      "2",
      "20",
      "200",
      "201",
      "202",
      "203",
      "204",
      "205",
      "206",
      "207",
      "208",
      "209",
      "21",
      "210",
      "212",
      "213",
      "214",
      "215",
      "216",
      "217",
      "218",
      "219",
      "22",
      "220",
      "221",
      "222",
      "223",
      "224",
      "225",
      "226",
      "227",
      "228",
      "229",
      "23",
      "230",
      "231",
      "232",
      "233",
      "234",
      "235",
      "236",
      "237",
      "238",
      "239",
      "24",
      "240",
      "241",
      "242",
      "243",
      "244",
      "245",
      "246",
      "247",
      "248",
      "249",
      "25",
      "250",
      "251",
      "252",
      "253",
      "254",
      "255",
      "256",
      "257",
      "258",
      "259",
      "26",
      "260",
      "261",
      "262",
      "263",
      "264",
      "265",
      "266",
      "267",
      "268",
      "269",
      "27",
      "270",
      "271",
      "272",
      "273",
      "274",
      "275",
      "276",
      "277",
      "278",
      "279",
      "28",
      "280",
      "282",
      "283",
      "284",
      "285",
      "286",
      "287",
      "288",
      "289",
      "29",
      "290",
      "291",
      "292",
      "293",
      "294",
      "295",
      "296",
      "297",
      "298",
      "299",
      "3",
      "30",
      "300",
      "301",
      "302",
      "303",
      "304",
      "305",
      "306",
      "307",
      "308",
      "309",
      "31",
      "310",
      "311",
      "312",
      "313",
      "314",
      "315",
      "316",
      "317",
      "318",
      "319",
      "32",
      "320",
      "321",
      "322",
      "323",
      "324",
      "325",
      "326",
      "327",
      "328",
      "329",
      "33",
      "330",
      "331",
      "332",
      "333",
      "334",
      "335",
      "336",
      "337",
      "338",
      "339",
      "34",
      "340",
      "341",
      "342",
      "343",
      "344",
      "345",
      "346",
      "347",
      "348",
      "349",
      "35",
      "350",
      "351",
      "352",
      "353",
      "354",
      "355",
      "356",
      "357",
      "358",
      "359",
      "36",
      "360",
      "361",
      "362",
      "363",
      "37",
      "38",
      "39",
      "4",
      "40",
      "41",
      "42",
      "43",
      "44",
      "45",
      "46",
      "47",
      "48",
      "49",
      "5",
      "50",
      "51",
      "52",
      "53",
      "54",
      "55",
      "555",
      "56",
      "57",
      "58",
      "59",
      "590",
      "591",
      "592",
      "6",
      "60",
      "61",
      "62",
      "63",
      "635",
      "64",
      "65",
      "658",
      "66",
      "67",
      "672",
      "68",
      "69",
      "7",
      "70",
      "700",
      "701",
      "702",
      "703",
      "704",
      "705",
      "707",
      "708",
      "71",
      "710",
      "72",
      "73",
      "74",
      "75",
      "758",
      "76",
      "77",
      "775",
      "776",
      "777",
      "778",
      "779",
      "78",
      "780",
      "781",
      "782",
      "783",
      "784",
      "785",
      "786",
      "787",
      "788",
      "789",
      "79",
      "790",
      "791",
      "792",
      "793",
      "8",
      "80",
      "81",
      "82",
      "83",
      "84",
      "85",
      "86",
      "87",
      "88",
      "888",
      "89",
      "9",
      "90",
      "91",
      "92",
      "93",
      "94",
      "95",
      "96",
      "97",
      "98",
      "99",
      "catalogNumber",
      "ean",
      "isrc",
      "iswc",
      "proprietary",
      "submitterWorkNumber"
    ],
    messageTypes: [
      "nwr",
      "rev",
      "ack"
    ],
    writerRoles: [
      "A",
      "AD",
      "AR",
      "C",
      "CA",
      "PA",
      "PRF",
      "SA",
      "SR",
      "TR",
      "WR"
    ],
    publisherRoles: [
      "AM",
      "AQ",
      "E",
      "ES",
      "OP",
      "PA",
      "SE"
    ],
    subPublisherRoles: [
      "AM",
      "PA",
      "SE"
    ],
    agreementRoleCodeCodes: [
      "AC",
      "AS"
    ],
    agreementTypeCodes: [
      "OG",
      "OS",
      "PG",
      "PS"
    ],
    biemCisacMediaTypeCodes: [
      "CD",
      "CD2",
      "CDM",
      "CDS",
      "CE",
      "CE2",
      "CEP",
      "CES",
      "CXM",
      "CXS",
      "DC",
      "DC2",
      "DL",
      "DM",
      "DMC",
      "DS",
      "DV1",
      "DV2",
      "DV3",
      "DV4",
      "DW",
      "EMC",
      "EP",
      "EPM",
      "LP",
      "LP2",
      "LP3",
      "LP4",
      "MC",
      "MC2",
      "MC3",
      "MC4",
      "MCP",
      "MD",
      "MD2",
      "MDP",
      "MDR",
      "MDS",
      "MLP",
      "MMC",
      "RCD",
      "RCE",
      "RDS",
      "RMC",
      "RMS",
      "S",
      "SA",
      "SA2",
      "SCD",
      "SM2",
      "SMC"
    ],
    biemCisacMediaTypeExtendedCodes: [
      "CD",
      "CD2",
      "CDM",
      "CDS",
      "CE",
      "CE2",
      "CEP",
      "CES",
      "CXM",
      "CXS",
      "DC",
      "DC2",
      "DL",
      "DM",
      "DMC",
      "DS",
      "DV1",
      "DV2",
      "DV3",
      "DV4",
      "DW",
      "EMC",
      "EP",
      "EPM",
      "LP",
      "LP2",
      "LP3",
      "LP4",
      "MC",
      "MC2",
      "MC3",
      "MC4",
      "MCP",
      "MD",
      "MD2",
      "MDP",
      "MDR",
      "MDS",
      "MLP",
      "MMC",
      "RCD",
      "RCE",
      "RDS",
      "RMC",
      "RMS",
      "S",
      "SA",
      "SA2",
      "SCD",
      "SM2",
      "SMC"
    ],
    bltvrBackgroundLogoThemeVisualRolledUpCueCodes: [
      "B",
      "L",
      "R",
      "T",
      "V"
    ],
    compositeTypeCodes: [
      "[blank]",
      "COS",
      "MED",
      "POT",
      "UCO"
    ],
    cwrWorkTypeCodes: [
      "AC",
      "AL",
      "AM",
      "AR",
      "BD",
      "BG",
      "BL",
      "CC",
      "CD",
      "CL",
      "CT",
      "DN",
      "FK",
      "FM",
      "JG",
      "JZ",
      "LA",
      "LN",
      "NA",
      "OP",
      "PK",
      "PP",
      "RB",
      "RK",
      "RP",
      "SD",
      "SG",
      "SY",
      "TA"
    ],
    excerptTypeCodes: [
      "[blank]",
      "MOV",
      "UEX"
    ],
    instrumentCodes: [
      "ACC",
      "ACL",
      "AFL",
      "AHN",
      "ALP",
      "ALT",
      "AMP",
      "ARC",
      "ASX",
      "BAG",
      "BAR",
      "BAS",
      "BBF",
      "BBT",
      "BCL",
      "BDN",
      "BDR",
      "BEL",
      "BFT",
      "BGL",
      "BGT",
      "BHN",
      "BKA",
      "BNG",
      "BNJ",
      "BOB",
      "BOY",
      "BQF",
      "BRC",
      "BRT",
      "BSN",
      "BSP",
      "BSS",
      "BSX",
      "BTN",
      "CAL",
      "CAR",
      "CBC",
      "CBN",
      "CCL",
      "CEL",
      "CHM",
      "CIM",
      "CLR",
      "CNB",
      "CNG",
      "CNT",
      "COM",
      "CST",
      "CTN",
      "CVD",
      "CYM",
      "DIJ",
      "DIZ",
      "DJM",
      "DRK",
      "DRM",
      "DUL",
      "EBG",
      "EFC",
      "EGT",
      "EHN",
      "ELL",
      "ELP",
      "EOG",
      "ERH",
      "EUP",
      "FLG",
      "FLT",
      "FRN",
      "GHM",
      "GHP",
      "GLS",
      "GNG",
      "GTR",
      "HAR",
      "HBL",
      "HCK",
      "HPS",
      "HRM",
      "HRN",
      "HRP",
      "HUR",
      "KAZ",
      "KEY",
      "KLV",
      "KOT",
      "LUT",
      "LYR",
      "MAN",
      "MAR",
      "MBR",
      "MCS",
      "MEL",
      "MEZ",
      "MID",
      "MSB",
      "NAF",
      "NAR",
      "NHN",
      "OBD",
      "OBO",
      "OND",
      "ORG",
      "PER",
      "PIA",
      "PIC",
      "PPA",
      "PRO",
      "PRP",
      "PWH",
      "REC",
      "RUA",
      "SAM",
      "SAX",
      "SDM",
      "SEQ",
      "SHK",
      "SHM",
      "SHO",
      "SHW",
      "SIT",
      "SNR",
      "SNS",
      "SOP",
      "SOU",
      "SPO",
      "SRC",
      "SSX",
      "STD",
      "SYN",
      "TAB",
      "TAM",
      "TAP",
      "TBA",
      "TEN",
      "THE",
      "THN",
      "TIM",
      "TMB",
      "TMN",
      "TRC",
      "TRI",
      "TRM",
      "TSX",
      "TTM",
      "TYP",
      "UKE",
      "VCL",
      "VDG",
      "VIB",
      "VID",
      "VLA",
      "VLN",
      "VOC",
      "WBK",
      "WHS",
      "WTB",
      "XYL",
      "YQN",
      "ZHG",
      "ZIT"
    ],
    intendedPurposeCodes: [
      "COM",
      "FIL",
      "GEN",
      "LIB",
      "MUL",
      "RAD",
      "TEL",
      "THR",
      "VID"
    ],
    lyricAdaptationCodes: [
      "ADL",
      "MOD",
      "NEW",
      "NON",
      "ORI",
      "REP",
      "TRA",
      "UNS"
    ],
    musicArrangementCodes: [
      "ADM",
      "ARR",
      "NEW",
      "ORI",
      "UNS"
    ],
    musicalWorkDistributionCategoryCodes: [
      "JAZ",
      "POP",
      "SER",
      "UNC"
    ],
    recordingTechniqueCodes: [
      "A",
      "D",
      "U"
    ],
    specialAgreementIndicatorCodes: [
      "B",
      "L",
      "N",
      "R",
      "U",
      "Y"
    ],
    standardInstrumentationCodes: [
      "AUD",
      "BBA",
      "BCH",
      "BND",
      "BQN",
      "BQU",
      "BRC",
      "BTR",
      "BXT",
      "CAO",
      "CBA",
      "CCH",
      "CEN",
      "CHO",
      "CLC",
      "COR",
      "CQN",
      "DCH",
      "FLC",
      "GML",
      "GQT",
      "HNC",
      "JZE",
      "MCH",
      "MXC",
      "OQU",
      "ORC",
      "PCE",
      "PDU",
      "PFH",
      "PQN",
      "PQU",
      "PTR",
      "SBA",
      "SGT",
      "SOC",
      "SOR",
      "SQN",
      "SQT",
      "SQU",
      "TBC",
      "TCH",
      "TPC",
      "TUC",
      "UCH",
      "WCH",
      "WEN",
      "WQN",
      "WQR",
      "YCH"
    ],
    subjectCodes: [
      "DL",
      "DW",
      "EW",
      "GW",
      "IQ",
      "RQ",
      "SC"
    ],
    textMusicRelationshipCodes: [
      "MTN",
      "MTX",
      "MUS",
      "TXT"
    ],
    transactionStatusCodes: [
      "AC",
      "AS",
      "CO",
      "DI",
      "DU",
      "NP",
      "RA",
      "RC",
      "RJ"
    ],
    transactionTypeCodes: [
      "ACK",
      "AGR",
      "COP",
      "EXC",
      "ISW",
      "NWR",
      "REV"
    ],
    typeOfRightCodes: [
      "MEC",
      "PER",
      "SYN"
    ],
    usaLicenseIndicatorCodes: [
      "A",
      "B",
      "G",
      "M",
      "S"
    ],
    versionTypeCodes: [
      "MOD",
      "ORI"
    ],
    tisNumericCodes: [
      "0004",
      "004",
      "4",
      "0008",
      "008",
      "8",
      "0012",
      "012",
      "12",
      "0020",
      "020",
      "20",
      "0024",
      "024",
      "24",
      "0028",
      "028",
      "28",
      "0031",
      "031",
      "31",
      "0032",
      "032",
      "32",
      "0036",
      "036",
      "36",
      "0040",
      "040",
      "40",
      "0044",
      "044",
      "44",
      "0048",
      "048",
      "48",
      "0050",
      "050",
      "50",
      "0051",
      "051",
      "51",
      "0052",
      "052",
      "52",
      "0056",
      "056",
      "56",
      "0064",
      "064",
      "64",
      "0068",
      "068",
      "68",
      "0070",
      "070",
      "70",
      "0072",
      "072",
      "72",
      "0076",
      "076",
      "76",
      "0084",
      "084",
      "84",
      "0090",
      "090",
      "90",
      "0096",
      "096",
      "96",
      "0100",
      "100",
      "0104",
      "104",
      "0108",
      "108",
      "0112",
      "112",
      "0116",
      "116",
      "0120",
      "120",
      "0124",
      "124",
      "0132",
      "132",
      "0140",
      "140",
      "0144",
      "144",
      "0148",
      "148",
      "0152",
      "152",
      "0156",
      "156",
      "0158",
      "158",
      "0170",
      "170",
      "0174",
      "174",
      "0178",
      "178",
      "0180",
      "180",
      "0188",
      "188",
      "0191",
      "191",
      "0192",
      "192",
      "0196",
      "196",
      "0203",
      "203",
      "0204",
      "204",
      "0208",
      "208",
      "0212",
      "212",
      "0214",
      "214",
      "0218",
      "218",
      "0222",
      "222",
      "0226",
      "226",
      "0231",
      "231",
      "0232",
      "232",
      "0233",
      "233",
      "0242",
      "242",
      "0246",
      "246",
      "0250",
      "250",
      "0258",
      "258",
      "0262",
      "262",
      "0266",
      "266",
      "0268",
      "268",
      "0270",
      "270",
      "0276",
      "276",
      "0288",
      "288",
      "0296",
      "296",
      "0300",
      "300",
      "0308",
      "308",
      "0320",
      "320",
      "0324",
      "324",
      "0328",
      "328",
      "0332",
      "332",
      "0336",
      "336",
      "0340",
      "340",
      "0344",
      "344",
      "0348",
      "348",
      "0352",
      "352",
      "0356",
      "356",
      "0360",
      "360",
      "0364",
      "364",
      "0368",
      "368",
      "0372",
      "372",
      "0376",
      "376",
      "0380",
      "380",
      "0384",
      "384",
      "0388",
      "388",
      "0392",
      "392",
      "0398",
      "398",
      "0400",
      "400",
      "0404",
      "404",
      "0408",
      "408",
      "0410",
      "410",
      "0414",
      "414",
      "0417",
      "417",
      "0418",
      "418",
      "0422",
      "422",
      "0426",
      "426",
      "0428",
      "428",
      "0430",
      "430",
      "0434",
      "434",
      "0438",
      "438",
      "0440",
      "440",
      "0442",
      "442",
      "0446",
      "446",
      "0450",
      "450",
      "0454",
      "454",
      "0458",
      "458",
      "0462",
      "462",
      "0466",
      "466",
      "0470",
      "470",
      "0478",
      "478",
      "0480",
      "480",
      "0484",
      "484",
      "0492",
      "492",
      "0496",
      "496",
      "0498",
      "498",
      "0499",
      "499",
      "0504",
      "504",
      "0508",
      "508",
      "0512",
      "512",
      "0516",
      "516",
      "0520",
      "520",
      "0524",
      "524",
      "0528",
      "528",
      "0540",
      "540",
      "0548",
      "548",
      "0554",
      "554",
      "0558",
      "558",
      "0562",
      "562",
      "0566",
      "566",
      "0578",
      "578",
      "0583",
      "583",
      "0584",
      "584",
      "0585",
      "585",
      "0586",
      "586",
      "0591",
      "591",
      "0598",
      "598",
      "0600",
      "600",
      "0604",
      "604",
      "0608",
      "608",
      "0616",
      "616",
      "0620",
      "620",
      "0624",
      "624",
      "0626",
      "626",
      "0630",
      "630",
      "0634",
      "634",
      "0642",
      "642",
      "0643",
      "643",
      "0646",
      "646",
      "0659",
      "659",
      "0662",
      "662",
      "0670",
      "670",
      "0674",
      "674",
      "0678",
      "678",
      "0682",
      "682",
      "0686",
      "686",
      "0688",
      "688",
      "0690",
      "690",
      "0694",
      "694",
      "0702",
      "702",
      "0703",
      "703",
      "0704",
      "704",
      "0705",
      "705",
      "0706",
      "706",
      "0710",
      "710",
      "0716",
      "716",
      "0724",
      "724",
      "0728",
      "728",
      "0729",
      "729",
      "0732",
      "732",
      "0740",
      "740",
      "0748",
      "748",
      "0752",
      "752",
      "0756",
      "756",
      "0760",
      "760",
      "0762",
      "762",
      "0764",
      "764",
      "0768",
      "768",
      "0776",
      "776",
      "0780",
      "780",
      "0784",
      "784",
      "0788",
      "788",
      "0792",
      "792",
      "0795",
      "795",
      "0798",
      "798",
      "0800",
      "800",
      "0804",
      "804",
      "0807",
      "807",
      "0818",
      "818",
      "0826",
      "826",
      "0834",
      "834",
      "0840",
      "840",
      "0854",
      "854",
      "0858",
      "858",
      "0860",
      "860",
      "0862",
      "862",
      "0882",
      "882",
      "0887",
      "887",
      "0894",
      "894",
      "2100",
      "2101",
      "2102",
      "2103",
      "2104",
      "2105",
      "2106",
      "2107",
      "2108",
      "2109",
      "2110",
      "2111",
      "2112",
      "2113",
      "2114",
      "2115",
      "2116",
      "2117",
      "2118",
      "2119",
      "2120",
      "2121",
      "2122",
      "2123",
      "2124",
      "2125",
      "2126",
      "2127",
      "2128",
      "2129",
      "2130",
      "2131",
      "2132",
      "2133",
      "2134",
      "2136"
    ]
  }
};

// src/cwr-sdk/lookups/index.ts
var sets = cwr_lookup_data_types_v1_0_default.sets;
var tisSet = new Set(sets.tisNumericCodes);
var roleSet = new Set(sets.roleCodes);
var publisherRoleSet = new Set(sets.publisherRoles);
var subPublisherRoleSet = new Set(sets.subPublisherRoles);
var writerRoleSet = new Set(sets.writerRoles);
var societySet = new Set(sets.societyCodes);
function getLookupDataTypes() {
  return cwr_lookup_data_types_v1_0_default;
}
__name(getLookupDataTypes, "getLookupDataTypes");
function getLookupSet(name) {
  return sets[name];
}
__name(getLookupSet, "getLookupSet");
function hasTisCode(code) {
  const trimmed = code.trim();
  if (tisSet.has(trimmed)) return true;
  if (/^\d+$/.test(trimmed)) {
    const n = parseInt(trimmed, 10);
    return tisSet.has(String(n)) || tisSet.has(String(n).padStart(3, "0")) || tisSet.has(String(n).padStart(4, "0"));
  }
  return false;
}
__name(hasTisCode, "hasTisCode");
function isRoleCode(role) {
  return roleSet.has(role);
}
__name(isRoleCode, "isRoleCode");
function isPublisherRole(role) {
  return publisherRoleSet.has(role);
}
__name(isPublisherRole, "isPublisherRole");
function isSubPublisherRole(role) {
  return subPublisherRoleSet.has(role);
}
__name(isSubPublisherRole, "isSubPublisherRole");
function isWriterRole(role) {
  return writerRoleSet.has(role);
}
__name(isWriterRole, "isWriterRole");
function hasSocietyCode(code) {
  const trimmed = code.trim();
  if (societySet.has(trimmed)) return true;
  if (/^\d+$/.test(trimmed)) {
    const n = parseInt(trimmed, 10);
    return societySet.has(String(n)) || societySet.has(String(n).padStart(3, "0"));
  }
  return false;
}
__name(hasSocietyCode, "hasSocietyCode");
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  collectEdiFieldValues,
  getEdiFieldLimit,
  getEdiFieldLimits,
  getLookupDataTypes,
  getLookupSet,
  getSchemaAsset,
  hasSocietyCode,
  hasTisCode,
  isPublisherRole,
  isRoleCode,
  isSubPublisherRole,
  isWriterRole,
  schemaAssetMap
});
//# sourceMappingURL=schema.cjs.map