---
'@watergis/maplibre-gl-export': minor
'@watergis/mapbox-gl-export': minor
---

feat: show/hide the attribution and edit its text in the export dialog

The attribution is drawn under the **Attribution** switch of the export dialog, which is on by
default. Its text starts as the attribution the map shows, and can be shortened or replaced in the text box below
the switch before saving. Set `attributionOptions.visibility: 'none'` to turn the switch off at first,
and `attributionOptions.text` to start from your own plain text:

```ts
map.addControl(new MaplibreExportControl({ attributionOptions: { text: '© OpenStreetMap contributors' } }));
```
