---
name: multitab-form-edit
description: Multi-tab forms with shared submit — navigate by tab label, verify persistence
---

# Multi-tab forms with shared submit

For wizards or tabbed forms that share one save API:

- Navigate with **real tab labels** from the UI
- Use the correct save action per tab (`Continue`, `Save`, `Update`, …)
- Verify persistence via reload or API read — do not assume auto-save

## Cancel

Use `Cancel` only in scenarios that explicitly test cancel behavior.
