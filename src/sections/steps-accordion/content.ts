/**
 * Sample content for the steps accordion. Pages pass their own props; these
 * defaults only make <StepsAccordion /> render on its own.
 */
import type { Step } from './StepsAccordion.astro';

export const defaultTitle = ['How it', 'works'];

export const defaultText =
  'No logging, no onboarding questionnaire, no goal to pick. The app reads what your phone and watch already record, and gets out of the way.';

export const defaultSteps: Step[] = [
  {
    title: 'Give it read access to Apple Health',
    text: 'One permission request, read-only. Daily totals are reconciled by HealthKit, so a phone and a watch measuring the same walk are not counted twice.',
  },
  {
    title: 'Your baselines build from your own record',
    text: 'Rolling means, medians and distributions are computed over the days that carry samples. Missing days are never zero-filled or interpolated.',
  },
  {
    title: 'Explore the change, at the scale it happens on',
    text: 'Move between weeks, months and years, and see how far the usual range has shifted since you started.',
  },
];
