---
name: api-field-vs-ui-label
description: Map UI labels to API/DTO field names in helpers and assertions
---

# API field vs UI label mapping

When UI labels differ from API/DTO field names:

- **Actions** follow rendered labels (`getByLabel`, `getByRole`)
- **Assertions** on request payloads use API keys

Document mismatches in this file or next to the helper:

| UI label                          | API field |
| --------------------------------- | --------- |
| _(add rows as you discover them)_ |           |

Keep API keys explicit in helpers when names diverge.
