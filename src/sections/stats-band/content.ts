/**
 * Sample content for the stats band. Pages pass their own props; these
 * defaults only make <StatsBand /> render a complete section on its own.
 */
import type { Stat } from './StatsBand.astro';

export const defaultStats: Stat[] = [
  { value: '0', label: 'Accounts, servers and trackers' },
  { value: '100%', label: 'Of your data stays on the device' },
  { value: '2 yrs', label: 'Of history read in one view' },
];
