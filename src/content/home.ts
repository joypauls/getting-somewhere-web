// Home (the one page): all copy of the page, one object per section, in page order.
// Brand, menu and footer links live in src/data/site.ts.
import type { ComponentProps } from 'astro/types';
import { repo } from '../data/site';
import type HeroPhone from '../sections/hero-phone/HeroPhone.astro';
import type FeatureTrio from '../sections/feature-trio/FeatureTrio.astro';
import type MockupSplit from '../sections/mockup-split/MockupSplit.astro';
import type StatsBand from '../sections/stats-band/StatsBand.astro';
import type StepsAccordion from '../sections/steps-accordion/StepsAccordion.astro';
import type QuoteSingle from '../sections/quote-single/QuoteSingle.astro';
import type CtaBand from '../sections/cta-band/CtaBand.astro';

export const seo = {};

export const hero = {
  eyebrow: 'An iOS prototype, built in the open',
  title: ['See how your', 'body changes'],
  text: 'Your devices already measure you every day. Getting Somewhere turns that record into personal baselines, trends across months and years, and figures that say which days they were computed from.',
  cta: { label: 'Read the vision', href: `${repo}/blob/main/VISION.md` },
  floatCard: { title: '87 of 90 days', text: 'Every figure carries the coverage behind it' },
} satisfies ComponentProps<typeof HeroPhone>; // @fill hero-phone

export const what = {
  id: 'what',
  layout: 'dot',
  srTitle: 'What Getting Somewhere does',
  items: [
    {
      icon: 'chart',
      title: 'Your own baselines',
      text: 'Rolling means and period-over-period comparisons are drawn from your record, not from a round number picked for everybody.',
    },
    {
      icon: 'sliders',
      title: 'Months, not mornings',
      text: 'Weeks, months and years are the default view. A single day is context for the trend around it, never a verdict on it.',
    },
    {
      icon: 'pie',
      title: 'Gaps stay gaps',
      text: 'A day your phone never measured is not a day of zero. Unrecorded days are left out of every statistic, and the coverage is always shown.',
    },
  ],
} satisfies ComponentProps<typeof FeatureTrio>; // @fill feature-trio

export const metric = {
  mockup: 'summary',
  tone: 'white',
  brand: 'Movement',
  title: ['One metric,', 'read properly'],
  text: 'Movement is the first metric in the prototype: daily step count, read from Apple Health and summarised the way a careful reader would want it. Resting heart rate, cardiovascular fitness, walking speed and weight follow the same vocabulary.',
  items: [
    {
      title: 'A median, with its coverage',
      text: 'Averages and peaks are computed over the days that were recorded, and the count comes with them.',
    },
    {
      title: 'Compared against you, earlier',
      text: 'A twelve-week rolling baseline is the reference, so a change is read against your own history.',
    },
  ],
} satisfies ComponentProps<typeof MockupSplit>; // @fill mockup-split

export const facts = {
  srTitle: 'Getting Somewhere in numbers',
  stats: [
    { value: '0', label: 'Accounts, servers and trackers' },
    { value: '100%', label: 'Of your data stays on the device' },
    { value: '2 yrs', label: 'Of history read in one view' },
  ],
} satisfies ComponentProps<typeof StatsBand>; // @fill stats-band

export const how = {
  id: 'how',
  title: ['How it', 'works'],
  text: 'No logging, no onboarding questionnaire, no goal to pick. The app reads what your phone and watch already record, and gets out of the way.',
  steps: [
    {
      title: 'Give it read access to Apple Health',
      text: 'One permission request, read-only. Daily totals are reconciled by HealthKit, so a phone and a watch measuring the same walk are not counted twice. Nothing is written back and nothing is uploaded.',
    },
    {
      title: 'Your baselines build from your own record',
      text: 'Rolling means, medians and distributions are computed over the days that carry samples. Missing days are never zero-filled, carried forward or interpolated.',
    },
    {
      title: 'Explore the change, at the scale it happens on',
      text: 'Move between weeks, months and years, compare a period against the one before it, and see how far the usual range has shifted since you started.',
    },
  ],
} satisfies ComponentProps<typeof StepsAccordion>; // @fill steps-accordion

export const principles = {
  id: 'principles',
  layout: 'tile',
  srTitle: 'Principles',
  items: [
    {
      icon: 'chart',
      title: 'Understanding over optimisation',
      text: 'No streaks, badges, rings or confetti. Curiosity is the point; there is no score to keep.',
    },
    {
      icon: 'bolt',
      title: 'Useful without upkeep',
      text: 'Everything works from data the device already collects. Manual logging is never required.',
    },
    {
      icon: 'apps',
      title: 'Private by design',
      text: 'Local-first, with no accounts and no analytics. Your health record stays on your phone.',
    },
  ],
} satisfies ComponentProps<typeof FeatureTrio>; // @fill feature-trio

export const quote = {
  quote:
    'The aim is not to tell people how fit they should be. It is to give them better instruments for understanding where they have been, how they are changing, and what their bodies are becoming capable of.',
} satisfies ComponentProps<typeof QuoteSingle>; // @fill quote-single

export const cta = {
  title: ['Built in the', 'open'],
  text: 'An early prototype: one metric, a handful of screens, and a vision document that is longer than the feature list. The code, the architecture notes and the reasoning are all public while it takes shape.',
  cta: { label: 'View the repository', href: repo },
  note: 'SwiftUI · Swift Charts · HealthKit · no accounts, no backend',
} satisfies ComponentProps<typeof CtaBand>; // @fill cta-band
