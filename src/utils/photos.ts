import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>(
  '/images/photography/*.{avif,AVIF,jpg,JPG,jpeg,JPEG,png,PNG,webp,WEBP}',
  { eager: true },
);

export const photos = Object.entries(files)
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
  .map(([, file]) => file.default);
