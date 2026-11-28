import type { Map as MaplibreMap } from 'maplibre-gl';
import type { Map as MapboxMap } from 'mapbox-gl';

/** Convert an HTML attribution, such as the one of a source, to plain text */
export const htmlToText = (html: string) =>
	new DOMParser().parseFromString(html, 'text/html').body.textContent ?? '';

/** Collapse the white space of an attribution */
const normalize = (text: string) => text.replace(/\s+/g, ' ').trim();

/**
 * Join attributions as the attribution control does: empty and duplicated entries are skipped
 * and the others are separated by ` | `.
 */
export function joinAttributions(attributions: (string | undefined)[]) {
	return attributions
		.map((attribution) => normalize(attribution ?? ''))
		.filter((attribution, i, all) => attribution && all.indexOf(attribution) === i)
		.join(' | ');
}

/**
 * Read the attribution of a map as plain text, as it is shown by its attribution control.
 * The sources of the style are used when the map has no attribution control.
 * @param map map to read the attribution of
 * @param cssPrefix prefix of the class names of the controls, `maplibregl` or `mapboxgl`
 * @returns undefined when the map has no attribution
 */
export function readAttributionText(map: MaplibreMap | MapboxMap, cssPrefix: string) {
	const element = map
		.getContainer()
		.getElementsByClassName(`${cssPrefix}-ctrl-attrib-inner`)
		.item(0);
	const fromElement = (() => {
		if (!element) return undefined;
		const clone = element.cloneNode(true) as HTMLElement;
		// Mapbox appends a link to its map feedback page, which is no attribution
		clone.querySelectorAll(`.mapbox-improve-map`).forEach((link) => link.remove());
		return clone.textContent ?? undefined;
	})();
	const text =
		fromElement ??
		joinAttributions(
			Object.values(map.getStyle()?.sources ?? {})
				.map((source) => (source as { attribution?: string }).attribution)
				.filter((attribution): attribution is string => !!attribution)
				.map(htmlToText)
		);
	return normalize(text) || undefined;
}

/**
 * Replace the text of the attribution control of a map, so that the attribution drawn on the
 * exported map is the text given by the user instead of the one derived from the sources.
 * @param map hidden map of the export
 * @param cssPrefix prefix of the class names of the controls, `maplibregl` or `mapboxgl`
 * @param text plain text of the attribution
 */
export function overrideAttributionText(
	map: MaplibreMap | MapboxMap,
	cssPrefix: string,
	text: string
) {
	const element = map
		.getContainer()
		.getElementsByClassName(`${cssPrefix}-ctrl-attrib-inner`)
		.item(0);
	if (!element) return;
	element.textContent = normalize(text);
	// the control is hidden while the sources have no attribution, but the text is shown anyway
	element.closest(`.${cssPrefix}-ctrl-attrib`)?.classList.remove(`${cssPrefix}-attrib-empty`);
}
