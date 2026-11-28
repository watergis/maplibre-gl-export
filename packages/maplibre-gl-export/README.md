# maplibre-gl-export

[![version](https://img.shields.io/npm/v/@watergis/maplibre-gl-export.svg)](https://www.npmjs.com/package/@watergis/maplibre-gl-export)

This module adds control which can export PDF and images. It was forked from [mapbox-gl-export](https://github.com/watergis/mapbox-gl-export).

This module is using source code of [mpetroff/print-maps](https://github.com/mpetroff/print-maps). I just adopted this library to normal Mapbox GL Plugin. Thanks so much to develop this library!

## Demo & usage

See the [documentation](https://maplibre-gl-export.water-gis.com/). The demos use
MapLibre GL JS v6 by default, with a separate v5 example.

## MapLibre GL JS compatibility

Supported peer range: `^5.21.1 || >=6.0.0-0 <7.0.0`.

```sh
pnpm add @watergis/maplibre-gl-export maplibre-gl
```

- **v5:** ESM or UMD.
- **v6:** ESM only; bundlers require one-time worker setup. See the
  [v6 migration guide](https://github.com/maplibre/maplibre-gl-js/blob/main/docs/guides/v5-to-v6-migration-guide.md).

CDN examples: [stable default](./index_cdn.html), [v5](./index_cdn_v5.html), and
[v6](./index_cdn_v6.html).

## North icon

The symbol, the colour and the size of the north icon are chosen under the **North icon** switch
of the export dialog. The symbol is one of the compass icons of [Font-GIS](https://viglino.github.io/font-gis/) (Apache-2.0, by
Jean-Marc Viglino), or an SVG file. The colour is written into the SVG, where it replaces
`currentColor`. The size is set from 0% to 300% of the default size (5% of the page width). The icon shown first
is set with `northIconOptions.image`, and its size (a fraction of the page width) with
`northIconOptions.imageSizeFraction`:

```ts
map.addControl(new MaplibreExportControl({ northIconOptions: { image: '<svg ...>...</svg>', imageSizeFraction: 0.08 } }));
```

## Attribution

The attribution is drawn under the **Attribution** switch of the export dialog, which is on by
default. Its text starts as the attribution the map shows, and can be shortened or replaced in the text box below
the switch before saving. Set `attributionOptions.visibility: 'none'` to turn the switch off at first,
and `attributionOptions.text` to start from your own plain text:

```ts
map.addControl(new MaplibreExportControl({ attributionOptions: { text: '© OpenStreetMap contributors' } }));
```

## Vector export (experimental)

By default `svg` and `pdf` wrap an image of the map. Turn on **Export as vector** in the export dialog,
which is shown while SVG or PDF is selected, or set `svgVectorOptions: { enabled: true }` to try exporting
the fill, line and point layers as real vector paths:

```ts
map.addControl(new MaplibreExportControl({ Format: Format.SVG, svgVectorOptions: { enabled: true } }));
```

Layers which have no vector counterpart (raster, hillshade, heatmap, fill-extrusion, ...) are
embedded as images at their place in the layer order, and so are labels unless **Export labels as vector**
is turned on (`labels: 'vector'`), which writes them as editable text at an approximated position. The map is exported as an image as before when
it cannot be converted at all. See [maplibre2svg](../maplibre2svg) for what is supported.
