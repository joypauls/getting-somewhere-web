/**
 * Sample content for the feature trio. Pages pass their own props; these
 * defaults only make <FeatureTrio /> render on its own.
 */
import type { Feature } from './FeatureTrio.astro';

export const defaultItems: Feature[] = [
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
];
