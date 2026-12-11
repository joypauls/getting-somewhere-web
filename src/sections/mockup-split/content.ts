/**
 * Types and sample defaults of the mockup split. The defaults are the copy of
 * its first usage (the account row on the home page); pages pass their own.
 */

/** Which product mockup the section draws (each lives in ./mockups/). */
export type MockupKind = 'summary';

/** A check-marked item: a short title and one sentence. */
export interface CheckItem {
  title: string;
  text: string;
}

export interface Link {
  label: string;
  href: string;
}

export const defaultTitle = ['One metric,', 'read properly'];

export const defaultItems: CheckItem[] = [
  {
    title: 'Figures carry their coverage',
    text: 'Every statistic says how many days of the period were actually recorded.',
  },
  {
    title: 'Compared against your own record',
    text: 'The reference is your rolling baseline, not a round number picked for everyone.',
  },
];
