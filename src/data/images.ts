import type { ImageMetadata } from 'astro';

const images = import.meta.glob<{ default: ImageMetadata }>('../assets/*.{png,jpg,jpeg,webp,PNG,JPG,JPEG}', { eager: true });
const samples = import.meta.glob<string>('../assets/samples/*.svg', { eager: true, query: '?url', import: 'default' });

// Finds a picture in src/assets by its name without the ending, or undefined if it isn't there yet.
// Anything after the first dot is ignored, so a new version can be saved as e.g. work-8.v2.png: the new
// file name makes browsers load the new picture instead of showing the old one they saved.
export const findImage = (name: string) =>
	Object.entries(images).find(([path]) => path.split('/').pop()?.replace(/\..*$/, '') === name)?.[1].default;

// The drawing shown until the real picture is added.
export const findSample = (name: string) => samples[`../assets/samples/${name}.svg`];

// Software logos in src/assets/logos, found by name without the ending (e.g. "n8n" for n8n.svg).
const logos = import.meta.glob<string>('../assets/logos/*.{svg,png,jpg,jpeg,webp}', { eager: true, query: '?url', import: 'default' });
export const findLogo = (name: string) =>
	Object.entries(logos).find(([path]) => path.split('/').pop()?.replace(/\.\w+$/, '') === name)?.[1];
