// Site-wide settings in one place.
export const SITE = {
  name: 'Skog & Sisu',
  // Where the site lives. Change this (and `site`/`base` in astro.config.mjs) when a domain is bought.
  url: 'https://olandmail.github.io',
  town: 'South Dakota and Minnesota',
  townShort: 'SD & MN',
  pickup: 'South Dakota or Minnesota',
  makerName: 'Eivind Oland',
  firstName: 'Eivind',
  // Inquiries go straight to this inbox as a plain email. No form service, no account needed.
  email: 'eivmail56@gmail.com',
  description: 'Handmade wooden art, boards and bowls by Eivind Oland, a Norwegian-Finnish woodworker building in South Dakota and Minnesota.',
};

// Prefix a site path ("/work") with the base path the site is served from.
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');
export const u = (path: string) => (path.startsWith('/') ? `${BASE}${path}` : path);
// Full address of a page, for sharing previews and search engines.
export const abs = (path: string) => new URL(u(path), SITE.url).href;

// A plain email link with a ready-made subject line.
export const mailto = (subject: string, body = '') =>
  `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ''}`;
export const askAbout = (title: string) =>
  mailto(`Skog & Sisu: ${title}`, `Hi Eivind,\n\nI saw the ${title} on your website and I'd like to ask about it.\n\n`);

export type Photo = {
  src: string; base: string; widths: number[]; width: number; height: number;
  alt: string; blur?: string; placeholder?: boolean;
};

export type Project = {
  slug: string; title: string; folder?: string;
  status?: 'for_sale' | 'sold' | 'gallery'; price?: number;
  category?: string; wood?: string; finish?: string; dimensions?: string; year?: number;
  description?: string; stripeUrl?: string;
  photos: Photo[]; addedAt: string;
};

import raw from '../data/projects.json';

export const projects: Project[] = (raw as Project[])
  .filter((p) => p.photos?.length)
  .map((p) => ({
    ...p,
    photos: p.photos.map((ph) => ({ ...ph, src: u(ph.src), base: u(ph.base), blur: ph.blur ? u(ph.blur) : ph.blur })),
  }))
  .sort((a, b) => b.addedAt.localeCompare(a.addedAt));

// "Available" means not sold yet. Nothing is sold through the site: people email to ask.
export const forSale = projects.filter((p) => p.status === 'for_sale');

export const categories = [...new Set(projects.map((p) => p.category).filter(Boolean))] as string[];

export const catSlug = (c: string) => c.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export function related(p: Project, n = 3) {
  const same = projects.filter((q) => q.slug !== p.slug && q.category === p.category);
  const other = projects.filter((q) => q.slug !== p.slug && q.category !== p.category);
  return [...same, ...other].slice(0, n);
}
