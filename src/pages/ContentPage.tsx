import { publicMediaUrl } from '@/lib/media';
import type { HomepageSection } from '@/lib/types';
import { useSite } from '@/site/SiteProvider';

export default function ContentPage({ title, match }: { title: string; match: (s: HomepageSection) => boolean }) {
  const list = useSite().sections.filter(match);
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-8">
      <h1 className="h-display text-4xl sm:text-6xl">{list[0]?.title || title}</h1>
      {list.length === 0 && <p className="mt-6 text-white/60">Coming soon.</p>}
      {list.map((s) => {
        const many = Array.isArray(s.config.images) ? s.config.images.filter((x): x is string => typeof x === 'string') : [];
        const paths = many.length ? many : s.image_path ? [s.image_path] : [];
        return (
          <div key={s.id} className="mt-8">
            {s.body && <p className="whitespace-pre-line leading-8 text-white/80">{s.body}</p>}
            {paths.map((path) => <img key={path} src={publicMediaUrl(path) ?? ''} alt={s.image_alt || title} className="mt-6 h-auto w-full" />)}
          </div>
        );
      })}
    </div>
  );
}
