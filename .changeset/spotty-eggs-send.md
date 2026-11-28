---
"@watergis/export-ui": minor
---

feat: show/hide the attribution and edit its text in the export dialog

- The export dialog has an **Attribution** switch, on by default, and a text box with the attribution the map shows. Editing the text replaces the attribution drawn on the exported map, and the preview is updated as it is typed.
- `attributionOptions.text` sets the initial plain text which replaces the attribution derived from the sources of the map.