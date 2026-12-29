import type { HomepageSection } from '@/lib/types';

// A "Brand intro" section titled "About..." or "Size chart" gets its own page. Size charts stay off the homepage.
const titled = (re: RegExp) => (s: HomepageSection) => s.type === 'text' && re.test((s.title ?? '').trim());
export const isAbout = titled(/^about/i);
export const isSizeChart = titled(/size\s*(chart|guide)/i);
// An About section alone must not replace the default homepage.
export const isOwnPage = (s: HomepageSection) => isSizeChart(s);
