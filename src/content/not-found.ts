// Page not found: all copy of the page, one object per section, in page order.
// Brand, menu and footer links live in src/data/site.ts.
import type { ComponentProps } from 'astro/types';
import type NotFound from '../sections/not-found/NotFound.astro';

export const seo = { title: 'Page not found', description: 'The page you are looking for has moved or no longer exists.', noindex: true };

export const main = {
  title: 'Nothing recorded here',
  text: 'This page does not exist, or it has moved somewhere else.',
} satisfies ComponentProps<typeof NotFound>; // @fill not-found
