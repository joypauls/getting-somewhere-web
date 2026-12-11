/**
 * Types and sample content for the site header. Pages pass their own menu (see
 * src/data/site.ts); these defaults only make <SiteHeader /> render on its own.
 */

export interface Link {
  label: string;
  href: string;
}

export const defaultNav: Link[] = [
  { label: 'What it does', href: '/#what' },
  { label: 'How it works', href: '/#how' },
  { label: 'Principles', href: '/#principles' },
];
