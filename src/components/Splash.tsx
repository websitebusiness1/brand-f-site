import { useEffect, useState } from 'react';

interface Props {
  logo: string | null;
  name: string;
  /** True once the store and products have arrived. */
  ready: boolean;
  onDone: () => void;
}

const MIN_VISIBLE_MS = 900; // long enough to see the logo, short enough not to annoy
const FADE_MS = 400;

/** Full-screen logo shown while the website opens. */
export default function Splash({ logo, name, ready, onDone }: Props) {
  const [shownAt, setShownAt] = useState<number | null>(null);
  const [leaving, setLeaving] = useState(false);

  // With no logo file, the store name counts as shown as soon as we know it.
  useEffect(() => {
    if (!logo && name) setShownAt((t) => t ?? Date.now());
  }, [logo, name]);

  useEffect(() => {
    if (!ready) return;
    // If the logo is very slow, don't hold the shop back for more than 3 seconds.
    const wait = shownAt === null ? 3000 : Math.max(0, MIN_VISIBLE_MS - (Date.now() - shownAt));
    const t = setTimeout(() => setLeaving(true), wait);
    return () => clearTimeout(t);
  }, [ready, shownAt]);

  useEffect(() => {
    if (!leaving) return;
    const t = setTimeout(onDone, FADE_MS);
    return () => clearTimeout(t);
  }, [leaving, onDone]);

  return (
    <div role="status" aria-label="Loading"
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-ink px-8 transition-opacity duration-[400ms] ${leaving ? 'pointer-events-none opacity-0' : 'opacity-100'}`}>
      {logo ? (
        <img src={logo} alt="" className="splash-logo mix-blend-screen max-h-40 w-auto max-w-[70vw] object-contain sm:max-w-sm"
          onLoad={() => setShownAt((t) => t ?? Date.now())} onError={() => setShownAt((t) => t ?? Date.now())} />
      ) : (
        <span className="splash-logo text-center text-3xl uppercase tracking-[0.28em]">{name}</span>
      )}
    </div>
  );
}
