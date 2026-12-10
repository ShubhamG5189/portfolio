import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { projects, type Media, type Project } from '../data/content';

const EASE = [0.16, 1, 0.3, 1] as const;

// Every project in this category gets its own tab here, in the order of content.ts, with the
// series that have their own pictures/videos (a wall to show) ahead of player-only ones.
// To add a series: add a project with this category in src/data/content.ts.
export const AI_CATEGORY = 'AI Video & Image';
const hasWall = (p: Project) => p.media.some((m) => m.type !== 'embed');
const ai = projects.filter((p) => p.category === AI_CATEGORY);
const series = [...ai.filter(hasWall), ...ai.filter((p) => !hasWall(p))];

// AI work: one tab per series, each laid out as a wall of its pictures and videos.
export default function AIWorkSection() {
  const [slug, setSlug] = useState(series[0]?.slug);
  const reduce = !!useReducedMotion();
  const tabs = useRef<HTMLDivElement>(null);
  const p = series.find((s) => s.slug === slug) ?? series[0];
  if (!p) return null;

  const pick = (s: string) => {
    if (s === slug) return;
    setSlug(s);
    const el = tabs.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 24;
    if (window.scrollY > top) window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' });
  };

  return (
    <section id="ai-work" aria-label="AI work" className="relative z-20 overflow-hidden bg-night px-5 pb-[calc(var(--cut)+4rem)] pt-24 sm:px-8 md:px-10 md:pb-[calc(var(--cut)+6rem)] md:pt-36">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(50% 40% at 80% 10%, rgb(140 107 255 / 0.16), transparent 70%)' }} />
      <div className="relative mx-auto max-w-7xl">
        <motion.h2
          className="font-display font-black uppercase leading-[0.82] text-mist"
          style={{ fontSize: 'clamp(3.5rem, 12vw, 11rem)' }}
          initial={reduce ? false : { opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          AI <span className="text-gold">work</span>
        </motion.h2>
        <p className="mt-6 max-w-[44ch] font-body text-base leading-relaxed text-mist/80 md:mt-8 md:text-lg">
          Series made with AI image and video tools, then finished by hand. Pick a series to see every piece.
        </p>

        {/* one tab per series */}
        <div ref={tabs} role="tablist" aria-label="AI series" className="-mx-5 mt-10 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:-mx-8 sm:px-8 md:mx-0 md:mt-14 md:flex-wrap md:px-0 [&::-webkit-scrollbar]:hidden">
          {series.map((s) => {
            const on = s.slug === p.slug;
            return (
              <button
                key={s.slug}
                type="button"
                role="tab"
                aria-selected={on}
                aria-controls="ai-work-panel"
                onClick={() => pick(s.slug)}
                className={`relative shrink-0 rounded-full border px-4 py-2 font-body text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors duration-200 ${on ? 'border-gold text-ink' : 'border-mist/20 text-mist/80 hover:border-mist/50 hover:text-mist'}`}
              >
                {on && <motion.span layoutId="ai-tab" transition={{ duration: 0.45, ease: EASE }} className="absolute inset-0 rounded-full bg-gold" />}
                <span className="relative">{s.name}</span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={p.slug}
            id="ai-work-panel"
            role="tabpanel"
            aria-label={p.name}
            initial={reduce ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -20 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="mt-10 md:mt-14"
          >
            <SeriesHeader p={p} />
            <Wall p={p} />
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

function SeriesHeader({ p }: { p: Project }) {
  return (
    <div className="mb-8 flex flex-col gap-5 border-t border-mist/15 pt-8 md:mb-12 md:flex-row md:items-end md:justify-between md:gap-12">
      <div className="min-w-0">
        <p className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-gold">{p.stats}{p.year ? ` · ${p.year}` : ''}</p>
        <h3 className="mt-3 font-display text-[clamp(2.25rem,5vw,4.5rem)] font-black uppercase leading-[0.88] text-mist [text-wrap:balance]">{p.name}</h3>
        <p className="mt-4 max-w-[60ch] font-body text-base leading-relaxed text-mist/75">{p.description}</p>
      </div>
      <a
        href={`#work/${p.slug}`}
        className="group inline-flex shrink-0 items-center gap-3 self-start rounded-full border border-mist/25 py-2 pl-5 pr-2 font-body text-xs font-bold uppercase tracking-[0.16em] text-mist transition-colors hover:border-gold hover:text-gold md:self-auto"
      >
        Full screen
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-mist/10 transition-transform duration-300 group-hover:rotate-45">
          <ArrowUpRight className="h-4 w-4" strokeWidth={2.4} />
        </span>
      </a>
    </div>
  );
}

// pictures and videos in a grid, in order; a player (Behance/YouTube) is shown full width
function Wall({ p }: { p: Project }) {
  const embeds = p.media.filter((m) => m.type === 'embed');
  const tiles = p.media.filter((m) => m.type !== 'embed');
  return (
    <>
      {tiles.length > 0 && (
        <ul className="grid grid-cols-2 items-start gap-3 md:grid-cols-3 md:gap-5">
          {tiles.map((m, n) => (
            <li key={`${p.slug}-${n}`} className="min-w-0">
              <Tile m={m} alt={m.caption ?? `${p.name}, piece ${n + 1}`} />
            </li>
          ))}
        </ul>
      )}
      {embeds.length > 0 && (
        <div className={`grid gap-5 ${embeds.length > 1 ? 'md:grid-cols-2' : ''} ${tiles.length ? 'mt-5' : ''}`}>
          {embeds.map((m, n) => (
            <figure key={n} className="overflow-hidden rounded-[10px] bg-black">
              <div className="relative w-full" style={{ aspectRatio: String((m.type === 'embed' && m.ratio) || 16 / 9) }}>
                <iframe src={m.src} title={`${p.name}: video ${n + 1}`} loading="lazy" allow="autoplay; fullscreen; picture-in-picture" allowFullScreen className="absolute inset-0 h-full w-full border-0" />
              </div>
            </figure>
          ))}
        </div>
      )}
    </>
  );
}

function Tile({ m, alt }: { m: Media; alt: string }) {
  const video = useRef<HTMLVideoElement>(null);
  // videos play only while on screen
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }, { threshold: 0.35 });
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <motion.figure
      className="group relative overflow-hidden rounded-[10px] bg-night-2"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: EASE }}
    >
      {m.type === 'video' ? (
        <video ref={video} src={m.src} muted loop playsInline preload="metadata" aria-label={alt} className="block w-full" />
      ) : (
        <img src={m.src} alt={alt} loading="lazy" className="block w-full transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]" />
      )}
      {m.caption && (
        <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-night/90 to-transparent px-3 pb-3 pt-10 font-body text-[11px] font-semibold uppercase tracking-[0.16em] text-mist md:px-4 md:pb-4">
          {m.caption}
        </figcaption>
      )}
      {m.type === 'video' && (
        <span className="pointer-events-none absolute right-2.5 top-2.5 rounded-full bg-night/60 px-2.5 py-1 font-body text-[10px] font-semibold uppercase tracking-[0.16em] text-mist backdrop-blur">Video</span>
      )}
    </motion.figure>
  );
}
