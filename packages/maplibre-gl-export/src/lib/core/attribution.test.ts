// @vitest-environment happy-dom
import { describe, expect, it } from 'vitest';
import type { Map as MaplibreMap } from 'maplibre-gl';
import { joinAttributions, overrideAttributionText, readAttributionText } from './attribution';

/** Map with an attribution control holding `html`, or none, and the sources of its style */
const createMap = (html?: string, sources: Record<string, { attribution?: string }> = {}) => {
	const container = document.createElement('div');
	if (html !== undefined) {
		container.innerHTML = `<div class="maplibregl-ctrl maplibregl-ctrl-attrib maplibregl-attrib-empty"><div class="maplibregl-ctrl-attrib-inner">${html}</div></div>`;
	}
	return {
		getContainer: () => container,
		getStyle: () => ({ sources })
	} as unknown as MaplibreMap;
};

describe('joinAttributions', () => {
	it('skips empty and duplicated entries', () => {
		expect(joinAttributions(['© A', undefined, ' ', '©  A', '© B'])).toBe('© A | © B');
	});
});

describe('readAttributionText', () => {
	it('reads the text of the attribution control', () => {
		const map = createMap('<a href="#">© OpenMapTiles</a> | <a href="#">© OSM</a>');
		expect(readAttributionText(map, 'maplibregl')).toBe('© OpenMapTiles | © OSM');
	});

	it('falls back to the sources of the style', () => {
		const map = createMap(undefined, {
			a: { attribution: '<a href="#">© A</a>' },
			b: { attribution: '© A' },
			c: {},
			d: { attribution: '© D' }
		});
		expect(readAttributionText(map, 'maplibregl')).toBe('© A | © D');
	});

	it('is undefined when there is no attribution', () => {
		expect(readAttributionText(createMap(''), 'maplibregl')).toBeUndefined();
	});
});

describe('overrideAttributionText', () => {
	it('replaces the text and shows the control', () => {
		const map = createMap('<a href="#">© A</a>');
		overrideAttributionText(map, 'maplibregl', '  © Mine  ');
		const control = map.getContainer().querySelector('.maplibregl-ctrl-attrib')!;
		expect(control.textContent).toBe('© Mine');
		expect(control.classList.contains('maplibregl-attrib-empty')).toBe(false);
	});
});
