import type { HomepageSection } from '@/lib/types';

// A "Brand intro" section titled "About..." or "Size chart" gets its own page. Size charts stay off the homepage.
const titled = (re: RegExp) => (s: HomepageSection) => s.type === 'text' && re.test((s.title ?? '').trim());
export const isAbout = titled(/^about/i);
export const isSizeChart = titled(/size\s*(chart|guide)/i);
// Size charts never sit on the homepage; About does only when the admin chose that.
export const isOwnPage = (s: HomepageSection) => isSizeChart(s) || (isAbout(s) && s.config.show_on_home !== true);
