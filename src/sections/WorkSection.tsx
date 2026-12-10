import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowUpRight } from 'lucide-react';
import { projects, site, type Project } from '../data/content';
import ProjectViewer from '../components/ProjectViewer';

// a project opens at #work/<slug>, so the link can be shared and the phone's Back button closes it
const slugFromHash = () => {
  const m = window.location.hash.match(/^#work\/(.+)$/);
  return m && projects.some((p) => p.slug === m[1]) ? m[1] : null;
};

const EASE = [0.16, 1, 0.3, 1] as const;
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

// the filter chips, in the order the disciplines appear in the folders
const ORDER = ['Graphic Design', 'Motion Graphics', 'AI Video & Image', '3D & Renders'];
const CATEGORIES = ['All', ...ORDER.filter((c) => projects.some((p) => p.category === c)),
  ...[...new Set(projects.map((p) => p.category))].filter((c) => !ORDER.includes(c))];

// Signature work: every project fills the screen. As you scroll, the next one slides up over it
// while the one underneath sinks back and darkens, like cards being dealt onto a stack.
export default function WorkSection() {
  const stack = useRef<HTMLOListElement>(null);
  const chips = useRef<HTMLDivElement>(null);
  const [cat, setCat] = useState('All');
  const reduce = !!useReducedMotion();
  const list = useMemo(() => (cat === 'All' ? projects : projects.filter((p) => p.category === cat)), [cat]);

  // ---- viewer + #work/<slug> links ----
  const [openSlug, setOpenSlug] = useState<string | null>(slugFromHash);
  const pushed = useRef(false);
  useEffect(() => {
    const sync = () => { setOpenSlug(slugFromHash()); pushed.current = false; };
    window.addEventListener('popstate', sync);
    return () => window.removeEventListener('popstate', sync);
  }, []);
  const open = useCallback((slug: string) => {
    window.history.pushState(null, '', `#work/${slug}`);
    pushed.current = true;
    setOpenSlug(slug);
  }, []);
  const go = useCallback((slug: string) => {
    window.history.replaceState(null, '', `#work/${slug}`);
    setOpenSlug(slug);
  }, []);
  const close = useCallback(() => {
    if (pushed.current) { pushed.current = false; window.history.back(); setOpenSlug(null); return; }
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
    setOpenSlug(null);
  }, []);

  // picking a discipline brings you back to the top of the stack
  const pick = (c: string) => {
    if (c === cat) return;
    setCat(c);
    const el = chips.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 24;
    if (window.scrollY > top) window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' });
  };

  // 0 when the first panel reaches the top of the screen, 1 when the last one does
  const { scrollYProgress } = useScroll({ target: stack, offset: ['start start', 'end end'] });
  const n = list.length + 1; // + the closing panel

  return (
    <section id="work" aria-label="Signature work" className="cut-rise relative z-20 bg-night">
      {/* intro */}
      <header className="relative overflow-hidden px-5 pb-14 pt-[calc(var(--cut)+3.5rem)] md:px-10 md:pb-20 md:pt-[calc(var(--cut)+5rem)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ background: 'radial-gradient(60% 70% at 20% 60%, rgb(140 107 255 / 0.18), transparent 70%)' }}
        />
        <motion.h2
          className="relative font-display text-[clamp(3.5rem,13vw,13rem)] font-black uppercase leading-[0.82] text-mist [text-wrap:balance]"
          initial={reduce ? false : { opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          Signature <span className="text-gold">work</span>
        </motion.h2>
        <div className="relative mt-8 flex flex-col gap-6 md:mt-10 md:flex-row md:items-end md:justify-between">
          <p className="max-w-[40ch] font-body text-base leading-relaxed text-mist/80 md:text-lg">
            Selected projects in 3D, motion, AI and design. Keep scrolling to deal through them, or open any one to see the full piece.
          </p>
          <div ref={chips} role="group" aria-label="Filter work by discipline" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] md:mx-0 md:flex-wrap md:justify-end md:px-0 [&::-webkit-scrollbar]:hidden">
            {CATEGORIES.map((c) => {
              const count = c === 'All' ? projects.length : projects.filter((p) => p.category === c).length;
              const on = c === cat;
              return (
                <button
                  key={c}
                  type="button"
                  aria-pressed={on}
                  onClick={() => pick(c)}
                  className={`relative shrink-0 rounded-full border px-4 py-2 font-body text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors duration-200 ${on ? 'border-gold text-ink' : 'border-mist/20 text-mist/80 hover:border-mist/50 hover:text-mist'}`}
                >
                  {on && <motion.span layoutId="work-chip" transition={{ duration: 0.45, ease: EASE }} className="absolute inset-0 rounded-full bg-gold" />}
                  <span className="relative">
                    {c} <span className={`tabular-nums ${on ? 'text-ink/60' : 'text-mist-dim'}`}>{count}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* the stack */}
      <motion.ol
        key={cat}
        ref={stack}
        className="relative"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        {list.map((p, i) => (
          <Panel
            key={p.slug}
            project={p}
            i={i}
            n={n}
            number={projects.indexOf(p) + 1}
            progress={scrollYProgress}
            reduce={reduce}
            onOpen={open}
          />
        ))}
        <Closing i={list.length} n={n} progress={scrollYProgress} reduce={reduce} />
      </motion.ol>

      {/* rendered on <body> so the section's diagonal clip can't cut it */}
      {createPortal(<AnimatePresence>{openSlug && <ProjectViewer key="viewer" slug={openSlug} onClose={close} onGo={go} />}</AnimatePresence>, document.body)}
    </section>
  );
}

// How far panel i has been covered by the next one (0 … 1), and how far it has slid in (0 … 1).
function useStackMotion(progress: MotionValue<number>, i: number, n: number) {
  const covered = useTransform(progress, (v) => clamp01(v * (n - 1) - i));
  const entered = useTransform(progress, (v) => (i === 0 ? 1 : clamp01(v * (n - 1) - (i - 1))));
  return { covered, entered };
}

function Panel({
  project: p,
  i,
  n,
  number,
  progress,
  reduce,
  onOpen,
}: {
  project: Project;
  i: number;
  n: number;
  number: number;
  progress: MotionValue<number>;
  reduce: boolean;
  onOpen: (slug: string) => void;
}) {
  const { covered, entered } = useStackMotion(progress, i, n);
  // underneath: sink back, round off, darken
  const scale = useTransform(covered, [0, 1], [1, 0.9]);
  const radius = useTransform(covered, [0, 0.25], [0, 28]);
  const shade = useTransform(covered, [0, 1], [0, 0.8]);
  // arriving: the picture settles from a slight zoom, the words rise in
  const imgScale = useTransform(entered, [0, 1], [1.2, 1]);
  const textY = useTransform(entered, [0.55, 1], [70, 0]);
  const textOpacity = useTransform(entered, [0.55, 0.95], [0, 1]);

  const video = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = video.current;
    if (!v || reduce) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }, { threshold: 0.4 });
    io.observe(v);
    return () => io.disconnect();
  }, [reduce]);

  return (
    <li className="sticky top-0 h-[100svh]">
      <motion.div
        className="relative h-full w-full origin-top overflow-hidden bg-night-2"
        style={reduce ? undefined : { scale, borderRadius: radius }}
      >
        <a
          href={`#work/${p.slug}`}
          onClick={(e) => { e.preventDefault(); onOpen(p.slug); }}
          aria-label={`Open ${p.name}, ${p.category}`}
          className="group absolute inset-0 block focus-visible:outline-none"
        >
          {/* picture (shares its layoutId with the viewer, so it flies into place when opened) */}
          <motion.div layoutId={`cover-${p.slug}`} className="absolute inset-0 overflow-hidden">
            <motion.div className="h-full w-full" style={reduce ? undefined : { scale: imgScale }}>
              <img
                src={p.cover}
                alt={`${p.name}, ${p.category.toLowerCase()} by ${site.fullName}`}
                loading={i < 2 ? 'eager' : 'lazy'}
                className="h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
              />
              {p.hoverVideo && (
                <video ref={video} src={p.hoverVideo} muted loop playsInline preload="metadata" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover" />
              )}
            </motion.div>
          </motion.div>
          {/* shade so the words read on any picture */}
          <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-night via-night/30 to-night/50" />
          <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-r from-night/70 via-transparent to-transparent" />

          {/* top line */}
          <span className="absolute inset-x-5 top-6 flex items-center justify-between gap-4 font-body text-[11px] font-semibold uppercase tracking-[0.18em] md:inset-x-10 md:top-8">
            <span className="tabular-nums text-mist">
              <span className="text-gold">{String(number).padStart(2, '0')}</span>
              <span className="text-mist/50"> / {String(projects.length).padStart(2, '0')}</span>
            </span>
            <span className="rounded-full border border-mist/25 bg-night/40 px-3 py-1.5 text-mist backdrop-blur">
              {p.category}{p.year ? ` · ${p.year}` : ''}
            </span>
          </span>

          {/* title + action */}
          <motion.span
            className="absolute inset-x-5 bottom-8 flex flex-col gap-6 md:inset-x-10 md:bottom-12 md:flex-row md:items-end md:justify-between md:gap-10"
            style={reduce ? undefined : { y: textY, opacity: textOpacity }}
          >
            <span className="min-w-0">
              <span className="block max-w-[14ch] font-display text-[clamp(2.75rem,8.5vw,8.5rem)] font-black uppercase leading-[0.84] text-mist [text-wrap:balance]">
                {p.name}
              </span>
              <span className="mt-4 block font-body text-xs font-medium uppercase tracking-[0.16em] text-mist/75 md:text-sm">{p.stats}</span>
            </span>
            <span className="inline-flex shrink-0 items-center gap-3 self-start rounded-full bg-gold py-2 pl-5 pr-2 font-body text-xs font-bold uppercase tracking-[0.16em] text-ink transition-transform duration-300 group-hover:-translate-y-1 md:self-auto">
              View project
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-gold transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight className="h-4 w-4" strokeWidth={2.4} />
              </span>
            </span>
          </motion.span>

          {/* keyboard focus ring drawn inside the panel */}
          <span aria-hidden="true" className="pointer-events-none absolute inset-3 rounded-[18px] ring-2 ring-[#8c6bff] opacity-0 group-focus-visible:opacity-100" />
        </a>
        {/* darkens as the next panel covers it */}
        {!reduce && <motion.span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-night" style={{ opacity: shade }} />}
      </motion.div>
    </li>
  );
}

// the last card on the stack: an open invitation
function Closing({ i, n, progress, reduce }: { i: number; n: number; progress: MotionValue<number>; reduce: boolean }) {
  const { entered } = useStackMotion(progress, i, n);
  const y = useTransform(entered, [0.5, 1], [60, 0]);
  const opacity = useTransform(entered, [0.5, 0.95], [0, 1]);
  return (
    <li className="sticky top-0 h-[100svh]">
      <div className="relative flex h-full w-full items-center overflow-hidden bg-night px-5 md:px-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ background: 'radial-gradient(55% 60% at 70% 50%, rgb(240 181 74 / 0.16), transparent 70%), radial-gradient(50% 60% at 20% 30%, rgb(140 107 255 / 0.18), transparent 70%)' }}
        />
        <motion.div className="relative" style={reduce ? undefined : { y, opacity }}>
          <p className="font-display text-[clamp(3.25rem,11vw,11rem)] font-black uppercase leading-[0.82] text-mist [text-wrap:balance]">
            Your project, <span className="text-gold">next</span>
          </p>
          <a
            href="/contact"
            className="group mt-10 inline-flex items-center gap-3 rounded-full bg-gold py-2 pl-6 pr-2 font-body text-sm font-bold uppercase tracking-[0.16em] text-ink transition-transform duration-300 hover:-translate-y-1"
          >
            Start a project
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ink text-gold transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight className="h-4 w-4" strokeWidth={2.4} />
            </span>
          </a>
        </motion.div>
      </div>
    </li>
  );
}
