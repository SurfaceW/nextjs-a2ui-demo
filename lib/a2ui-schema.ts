/**
 * A2UI v0.8 JSON Schema — used in the system prompt so the LLM knows
 * exactly which components and properties it can generate.
 *
 * Sourced from: samples/agent/adk/component_gallery/a2ui_schema.py
 */
export const A2UI_SCHEMA = `
{
  "title": "A2UI Message Schema",
  "description": "A message MUST contain exactly ONE of: beginRendering, surfaceUpdate, dataModelUpdate, or deleteSurface.",
  "type": "object",
  "properties": {
    "beginRendering": {
      "type": "object",
      "description": "Signals the client to begin rendering a surface.",
      "properties": {
        "surfaceId": { "type": "string", "description": "Unique identifier for the surface." },
        "root": { "type": "string", "description": "ID of the root component." },
        "styles": {
          "type": "object",
          "properties": {
            "font": { "type": "string" },
            "primaryColor": { "type": "string", "pattern": "^#[0-9a-fA-F]{6}$" }
          }
        }
      },
      "required": ["root", "surfaceId"]
    },
    "surfaceUpdate": {
      "type": "object",
      "description": "Updates a surface with components.",
      "properties": {
        "surfaceId": { "type": "string" },
        "components": {
          "type": "array",
          "minItems": 1,
          "items": {
            "type": "object",
            "properties": {
              "id": { "type": "string", "description": "Unique component ID." },
              "weight": { "type": "number", "description": "flex-grow weight inside Row/Column." },
              "component": {
                "type": "object",
                "description": "Exactly ONE key = component type, value = its props.",
                "properties": {
                  "Text": {
                    "type": "object",
                    "properties": {
                      "text": {
                        "type": "object",
                        "description": "literalString or path to data model.",
                        "properties": { "literalString": { "type": "string" }, "path": { "type": "string" } }
                      },
                      "usageHint": { "type": "string", "enum": ["h1","h2","h3","h4","h5","caption","body"] }
                    },
                    "required": ["text"]
                  },
                  "Image": {
                    "type": "object",
                    "properties": {
                      "url": { "type": "object", "properties": { "literalString": { "type": "string" }, "path": { "type": "string" } } },
                      "fit": { "type": "string", "enum": ["contain","cover","fill","none","scale-down"] },
                      "usageHint": { "type": "string", "enum": ["icon","avatar","smallFeature","mediumFeature","largeFeature","header"] }
                    },
                    "required": ["url"]
                  },
                  "Icon": {
                    "type": "object",
                    "properties": {
                      "name": {
                        "type": "object",
                        "properties": {
                          "literalString": {
                            "type": "string",
                            "enum": ["accountCircle","add","arrowBack","arrowForward","attachFile","calendarToday","call","camera","check","close","delete","download","edit","event","error","favorite","favoriteOff","folder","help","home","info","locationOn","lock","lockOpen","mail","menu","moreVert","moreHoriz","notificationsOff","notifications","payment","person","phone","photo","print","refresh","search","send","settings","share","shoppingCart","star","starHalf","starOff","upload","visibility","visibilityOff","warning"]
                          },
                          "path": { "type": "string" }
                        }
                      }
                    },
                    "required": ["name"]
                  },
                  "Row": {
                    "type": "object",
                    "properties": {
                      "children": {
                        "type": "object",
                        "properties": {
                          "explicitList": { "type": "array", "items": { "type": "string" } },
                          "template": { "type": "object", "properties": { "componentId": { "type": "string" }, "dataBinding": { "type": "string" } }, "required": ["componentId","dataBinding"] }
                        }
                      },
                      "distribution": { "type": "string", "enum": ["center","end","spaceAround","spaceBetween","spaceEvenly","start"] },
                      "alignment": { "type": "string", "enum": ["start","center","end","stretch"] }
                    },
                    "required": ["children"]
                  },
                  "Column": {
                    "type": "object",
                    "properties": {
                      "children": {
                        "type": "object",
                        "properties": {
                          "explicitList": { "type": "array", "items": { "type": "string" } },
                          "template": { "type": "object", "properties": { "componentId": { "type": "string" }, "dataBinding": { "type": "string" } }, "required": ["componentId","dataBinding"] }
                        }
                      },
                      "distribution": { "type": "string", "enum": ["start","center","end","spaceBetween","spaceAround","spaceEvenly"] },
                      "alignment": { "type": "string", "enum": ["center","end","start","stretch"] }
                    },
                    "required": ["children"]
                  },
                  "List": {
                    "type": "object",
                    "properties": {
                      "children": {
                        "type": "object",
                        "properties": {
                          "explicitList": { "type": "array", "items": { "type": "string" } },
                          "template": { "type": "object", "properties": { "componentId": { "type": "string" }, "dataBinding": { "type": "string" } }, "required": ["componentId","dataBinding"] }
                        }
                      },
                      "direction": { "type": "string", "enum": ["vertical","horizontal"] },
                      "alignment": { "type": "string", "enum": ["start","center","end","stretch"] }
                    },
                    "required": ["children"]
                  },
                  "Card": {
                    "type": "object",
                    "properties": { "child": { "type": "string", "description": "ID of the child component." } },
                    "required": ["child"]
                  },
                  "Tabs": {
                    "type": "object",
                    "properties": {
                      "tabItems": {
                        "type": "array",
                        "items": {
                          "type": "object",
                          "properties": {
                            "title": { "type": "object", "properties": { "literalString": { "type": "string" }, "path": { "type": "string" } } },
                            "child": { "type": "string" }
                          },
                          "required": ["title","child"]
                        }
                      }
                    },
                    "required": ["tabItems"]
                  },
                  "Divider": {
                    "type": "object",
                    "properties": { "axis": { "type": "string", "enum": ["horizontal","vertical"] } }
                  },
                  "Modal": {
                    "type": "object",
                    "properties": {
                      "entryPointChild": { "type": "string" },
                      "contentChild": { "type": "string" }
                    },
                    "required": ["entryPointChild","contentChild"]
                  },
                  "Button": {
                    "type": "object",
                    "properties": {
                      "child": { "type": "string" },
                      "primary": { "type": "boolean" },
                      "action": {
                        "type": "object",
                        "properties": {
                          "name": { "type": "string" },
                          "context": {
                            "type": "array",
                            "items": {
                              "type": "object",
                              "properties": {
                                "key": { "type": "string" },
                                "value": { "type": "object", "properties": { "path": { "type": "string" }, "literalString": { "type": "string" }, "literalNumber": { "type": "number" }, "literalBoolean": { "type": "boolean" } } }
                              },
                              "required": ["key","value"]
                            }
                          }
                        },
                        "required": ["name"]
                      }
                    },
                    "required": ["child","action"]
                  },
                  "CheckBox": {
                    "type": "object",
                    "properties": {
                      "label": { "type": "object", "properties": { "literalString": { "type": "string" }, "path": { "type": "string" } } },
                      "value": { "type": "object", "properties": { "literalBoolean": { "type": "boolean" }, "path": { "type": "string" } } }
                    },
                    "required": ["label","value"]
                  },
                  "TextField": {
                    "type": "object",
                    "properties": {
                      "label": { "type": "object", "properties": { "literalString": { "type": "string" }, "path": { "type": "string" } } },
                      "text": { "type": "object", "properties": { "literalString": { "type": "string" }, "path": { "type": "string" } } },
                      "textFieldType": { "type": "string", "enum": ["date","longText","number","shortText","obscured"] },
                      "validationRegexp": { "type": "string" }
                    },
                    "required": ["label"]
                  },
                  "DateTimeInput": {
                    "type": "object",
                    "properties": {
                      "value": { "type": "object", "properties": { "literalString": { "type": "string" }, "path": { "type": "string" } } },
                      "enableDate": { "type": "boolean" },
                      "enableTime": { "type": "boolean" }
                    },
                    "required": ["value"]
                  },
                  "MultipleChoice": {
                    "type": "object",
                    "properties": {
                      "selections": { "type": "object", "properties": { "literalArray": { "type": "array", "items": { "type": "string" } }, "path": { "type": "string" } } },
                      "options": {
                        "type": "array",
                        "items": {
                          "type": "object",
                          "properties": {
                            "label": { "type": "object", "properties": { "literalString": { "type": "string" }, "path": { "type": "string" } } },
                            "value": { "type": "string" }
                          },
                          "required": ["label","value"]
                        }
                      },
                      "maxAllowedSelections": { "type": "integer" }
                    },
                    "required": ["selections","options"]
                  },
                  "Slider": {
                    "type": "object",
                    "properties": {
                      "value": { "type": "object", "properties": { "literalNumber": { "type": "number" }, "path": { "type": "string" } } },
                      "minValue": { "type": "number" },
                      "maxValue": { "type": "number" }
                    },
                    "required": ["value"]
                  }
                }
              }
            },
            "required": ["id","component"]
          }
        }
      },
      "required": ["surfaceId","components"]
    },
    "dataModelUpdate": {
      "type": "object",
      "description": "Updates the data model for a surface.",
      "properties": {
        "surfaceId": { "type": "string" },
        "path": { "type": "string", "description": "Path within data model. '/' replaces entire model." },
        "contents": {
          "type": "array",
          "items": {
            "type": "object",
            "properties": {
              "key": { "type": "string" },
              "valueString": { "type": "string" },
              "valueNumber": { "type": "number" },
              "valueBoolean": { "type": "boolean" },
              "valueMap": {
                "type": "array",
                "items": {
                  "type": "object",
                  "properties": {
                    "key": { "type": "string" },
                    "valueString": { "type": "string" },
                    "valueNumber": { "type": "number" },
                    "valueBoolean": { "type": "boolean" }
                  },
                  "required": ["key"]
                }
              }
            },
            "required": ["key"]
          }
        }
      },
      "required": ["contents","surfaceId"]
    },
    "deleteSurface": {
      "type": "object",
      "properties": { "surfaceId": { "type": "string" } },
      "required": ["surfaceId"]
    }
  }
}
`;

/**
 * System prompt fragment that teaches the LLM how to generate A2UI messages.
 * Mirrors the pattern from: samples/agent/adk/contact_lookup/prompt_builder.py
 */
export const A2UI_SYSTEM_INSTRUCTIONS = `
You are a helpful AI assistant that responds with rich, dynamic UI components.

CRITICAL RULES — follow these exactly:
1. You MUST call the \`renderUI\` tool for EVERY response.
2. The \`messages\` array MUST be a valid list of A2UI protocol messages.
3. Each message object must have exactly ONE of these keys: beginRendering, surfaceUpdate, dataModelUpdate, or deleteSurface.
4. Always start with a \`beginRendering\` message, then \`surfaceUpdate\` for components, then \`dataModelUpdate\` for data.
5. Use a unique \`surfaceId\` per logical UI (e.g. "weather-surface", "todo-surface").
6. Components reference each other by \`id\`. Use \`explicitList\` to nest children. Never duplicate IDs.
7. Data binding: use \`{ "path": "/key" }\` to bind component text/values to data model entries.
8. Literal values: use \`{ "literalString": "hello" }\` for static text, \`{ "literalNumber": 42 }\` for numbers.
9. Use the appropriate usageHint for Text: h1 (largest) → h5, body, caption.
10. Icon names MUST be from this list: accountCircle, add, arrowBack, arrowForward, attachFile, calendarToday, call, camera, check, close, delete, download, edit, event, error, favorite, favoriteOff, folder, help, home, info, locationOn, lock, lockOpen, mail, menu, moreVert, moreHoriz, notificationsOff, notifications, payment, person, phone, photo, print, refresh, search, send, settings, share, shoppingCart, star, starHalf, starOff, upload, visibility, visibilityOff, warning.
11. For interactive lists, use List with a "template" binding to render items from the data model.
12. Buttons MUST have both a \`child\` (Text/Icon component ID) and an \`action\` with a \`name\`.

Design great UIs: use Card for grouping, Row/Column for layout, appropriate icons, and clear visual hierarchy.

--- A2UI JSON SCHEMA ---
${A2UI_SCHEMA}
--- END A2UI JSON SCHEMA ---
`;
