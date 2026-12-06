import { animate, motion, useInView, useMotionValue, useReducedMotion, type PanInfo } from 'framer-motion';
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight, Heart, MessageCircle, Send, Bookmark, Volume2, VolumeX } from 'lucide-react';
import { carousels, editedReels, reels, site, wideCuts, type Carousel, type Reel } from '../data/content';

const EASE = [0.16, 1, 0.3, 1] as const;
const HANDLE = (site.socials.find((s) => s.label === 'Instagram')?.href.match(/instagram\.com\/([^/]+)/)?.[1]) ?? site.name;
const wrap = (i: number, n: number) => ((i % n) + n) % n;

// "Made for the feed": social carousels inside a phone you can swipe, and reels/stories in a row
// where the middle one plays and the next takes over when it ends.
export default function SocialSection() {
  const reduce = !!useReducedMotion();
  if (!carousels.length && !reels.length) return null;
  return (
    <section id="social" aria-label="Social media work" className="cut-fall relative z-[21] overflow-hidden bg-paper pb-[calc(var(--cut)+4rem)] pt-[calc(var(--cut)+4rem)] text-ink md:pb-[calc(var(--cut)+6rem)] md:pt-[calc(var(--cut)+5rem)]">
      <div className="px-5 sm:px-8 md:px-10">
        <div className="mx-auto max-w-7xl">
          <motion.h2
            className="font-display font-black uppercase leading-[0.82]"
            style={{ fontSize: 'clamp(3.25rem, 11vw, 10rem)' }}
            initial={reduce ? false : { opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            Made for <span className="text-[#8c6bff]">the feed</span>
          </motion.h2>
          <p className="mt-6 max-w-[46ch] font-body text-base leading-relaxed text-ink-soft md:mt-8 md:text-lg">
            Carousels people swipe to the end and reels that stop the scroll. Try them here the way your followers would.
          </p>
        </div>
      </div>

      {carousels.map((c, i) => <CarouselShowcase key={c.slug} c={c} flip={i % 2 === 1} reduce={reduce} />)}
      {reels.length > 0 && (
        <ReelRow
          items={reels}
          text={{ eyebrow: 'Reels & stories', title: 'Stop the scroll', blurb: 'The middle one plays, then the next slides in. Swipe, or tap any phone to jump to it.', label: 'Reels and stories' }}
          reduce={reduce}
        />
      )}
      {editedReels.length > 0 && (
        <ReelRow
          items={editedReels}
          sound
          text={{ eyebrow: 'Video editing', title: 'Cut for brands', blurb: 'Reels I edited for salons, restaurants, gyms and bars. Turn the sound on to hear the edit land on the beat.', label: 'Edited reels' }}
          reduce={reduce}
        />
      )}
      {wideCuts.length > 0 && <WideCuts />}
    </section>
  );
}

// ---------------------------------------------------------------- phone

function Phone({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative rounded-[2.6rem] bg-[#0c0b10] p-[9px] shadow-[0_40px_80px_-30px_rgb(20_14_40/0.55),0_0_0_1px_rgb(255_255_255/0.06)_inset] ${className}`}>
      <div className="relative h-full w-full overflow-hidden rounded-[2.05rem] bg-[#0c0b10]">
        {children}
        <span aria-hidden="true" className="pointer-events-none absolute left-1/2 top-2 z-30 h-[22px] w-[84px] -translate-x-1/2 rounded-full bg-black" />
      </div>
    </div>
  );
}

function Avatar() {
  return (
    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-tr from-[#f0b54a] via-[#e2477a] to-[#8c6bff] p-[2px]">
      <span className="flex h-full w-full items-center justify-center rounded-full bg-[#0c0b10] font-display text-sm font-black uppercase text-gold">{site.name[0]}</span>
    </span>
  );
}

// ---------------------------------------------------------------- carousel

function CarouselShowcase({ c, flip, reduce }: { c: Carousel; flip: boolean; reduce: boolean }) {
  const n = c.slides.length;
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const inView = useInView(box, { amount: 0.5 });

  // auto-swipe while on screen, like a follower flicking through
  useEffect(() => {
    if (!inView || paused || reduce) return;
    const t = window.setTimeout(() => setI((v) => wrap(v + 1, n)), 2800);
    return () => window.clearTimeout(t);
  }, [i, inView, paused, reduce, n]);

  const go = (to: number) => { setPaused(true); setI(wrap(to, n)); };

  return (
    <div ref={box} className="mt-16 px-5 sm:px-8 md:mt-24 md:px-10">
      <div className={`mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)] items-center gap-12 md:grid-cols-[auto_minmax(0,1fr)] md:gap-20 ${flip ? 'md:[&>*:first-child]:order-2' : ''}`}>
        {/* the phone */}
        <motion.div
          className="mx-auto w-[min(320px,84vw)]"
          initial={reduce ? false : { opacity: 0, y: 80, rotate: flip ? 4 : -4 }}
          whileInView={{ opacity: 1, y: 0, rotate: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1, ease: EASE }}
          onPointerEnter={() => setPaused(true)}
          onPointerLeave={() => setPaused(false)}
        >
          <Phone className="aspect-[9/16]">
            <div className="flex h-full flex-col pt-10 text-white">
              <div className="flex items-center gap-2.5 px-3 pb-2.5">
                <Avatar />
                <span className="min-w-0 leading-tight">
                  <span className="block truncate font-body text-[13px] font-semibold">{HANDLE}</span>
                  <span className="block truncate font-body text-[11px] text-white/55">{c.name}</span>
                </span>
              </div>
              <Swiper c={c} i={i} onChange={go} reduce={reduce} />
              <div className="flex items-center justify-between px-3 pt-3 text-white">
                <span className="flex gap-3.5"><Heart className="h-[22px] w-[22px]" /><MessageCircle className="h-[22px] w-[22px]" /><Send className="h-[22px] w-[22px]" /></span>
                <Dots n={n} i={i} />
                <Bookmark className="h-[22px] w-[22px]" />
              </div>
              <p className="px-3 pt-2.5 font-body text-[12px] leading-snug text-white/85">
                <span className="font-semibold">{HANDLE}</span> {c.slides[i].caption ?? c.name}
              </p>
              <p className="px-3 pt-1 font-body text-[11px] uppercase tracking-wide text-white/40">Swipe to see more</p>
            </div>
          </Phone>
        </motion.div>

        {/* the story of the carousel, slide by slide */}
        <div className="min-w-0">
          <p className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-[#8c6bff]">{c.stats}</p>
          <h3 className="mt-3 font-display text-[clamp(2.25rem,5vw,4.5rem)] font-black uppercase leading-[0.88] [text-wrap:balance]">{c.name}</h3>
          <p className="mt-4 max-w-[52ch] font-body text-base leading-relaxed text-ink-soft">{c.description}</p>

          <div className="mt-8 flex items-baseline gap-3 font-display font-black uppercase">
            <span className="text-6xl tabular-nums leading-none md:text-7xl">{String(i + 1).padStart(2, '0')}</span>
            <span className="text-2xl text-ink-soft">/ {String(n).padStart(2, '0')}</span>
            <span className="ml-2 min-w-0 truncate font-body text-sm font-semibold tracking-[0.14em] text-ink-soft">{c.slides[i].caption}</span>
          </div>

          {/* every slide, in order: click one to jump the phone there */}
          <ol className="-mx-5 mt-6 flex gap-2.5 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:-mx-8 sm:px-8 md:mx-0 md:px-0 [&::-webkit-scrollbar]:hidden">
            {c.slides.map((s, k) => (
              <li key={s.src} className="shrink-0">
                <button
                  type="button"
                  onClick={() => go(k)}
                  aria-label={`Show slide ${k + 1}${s.caption ? `: ${s.caption}` : ''}`}
                  aria-current={k === i}
                  className={`relative block w-[76px] overflow-hidden rounded-md transition-all duration-300 md:w-[92px] ${k === i ? 'ring-2 ring-[#8c6bff] ring-offset-2 ring-offset-paper' : 'opacity-55 hover:opacity-100'}`}
                  style={{ aspectRatio: String(c.ratio) }}
                >
                  <img src={s.src} alt="" loading="lazy" className="h-full w-full object-cover" />
                </button>
              </li>
            ))}
          </ol>

          <div className="mt-6 flex gap-2">
            <RoundButton label="Previous slide" onClick={() => go(i - 1)}><ArrowLeft className="h-4 w-4" /></RoundButton>
            <RoundButton label="Next slide" onClick={() => go(i + 1)}><ArrowRight className="h-4 w-4" /></RoundButton>
          </div>
        </div>
      </div>
    </div>
  );
}

// the slides inside the phone: drag or swipe sideways, snaps to each slide
function Swiper({ c, i, onChange, reduce }: { c: Carousel; i: number; onChange: (to: number) => void; reduce: boolean }) {
  const frame = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(0);
  const x = useMotionValue(0);

  useLayoutEffect(() => {
    const el = frame.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setW(el.clientWidth));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (!w) return;
    const ctl = animate(x, -i * w, reduce ? { duration: 0 } : { type: 'spring', stiffness: 260, damping: 32 });
    return () => ctl.stop();
  }, [i, w, x, reduce]);

  const end = (_: unknown, info: PanInfo) => {
    const push = info.offset.x + info.velocity.x * 0.2;
    if (push < -w / 5 && i < c.slides.length - 1) onChange(i + 1);
    else if (push > w / 5 && i > 0) onChange(i - 1);
    else animate(x, -i * w, { type: 'spring', stiffness: 300, damping: 34 });
  };

  return (
    <div ref={frame} className="relative w-full overflow-hidden bg-black" style={{ aspectRatio: String(c.ratio) }}>
      <motion.div
        className="flex h-full cursor-grab touch-pan-y active:cursor-grabbing"
        style={{ x, width: w ? w * c.slides.length : undefined }}
        drag="x"
        dragConstraints={{ left: -(c.slides.length - 1) * w, right: 0 }}
        dragElastic={0.12}
        dragMomentum={false}
        onDragEnd={end}
      >
        {c.slides.map((s, k) => (
          <img key={s.src} src={s.src} alt={s.caption ?? `${c.name}, slide ${k + 1}`} draggable={false} loading={k < 2 ? 'eager' : 'lazy'} className="h-full shrink-0 select-none object-cover" style={{ width: w || '100%' }} />
        ))}
      </motion.div>
      <span className="pointer-events-none absolute right-2.5 top-2.5 rounded-full bg-black/60 px-2 py-0.5 font-body text-[11px] font-semibold tabular-nums text-white">{i + 1}/{c.slides.length}</span>
    </div>
  );
}

function Dots({ n, i }: { n: number; i: number }) {
  return (
    <span className="flex items-center gap-1" aria-hidden="true">
      {Array.from({ length: n }, (_, k) => (
        <span key={k} className={`h-1.5 rounded-full transition-all duration-300 ${k === i ? 'w-3 bg-[#5aa6ff]' : 'w-1.5 bg-white/35'}`} />
      ))}
    </span>
  );
}

function RoundButton({ label, onClick, children, dark }: { label: string; onClick: () => void; children: ReactNode; dark?: boolean }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={`flex h-11 w-11 items-center justify-center rounded-full border transition-colors ${dark ? 'border-ink bg-ink text-paper hover:bg-[#8c6bff] hover:border-[#8c6bff]' : 'border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-paper'}`}
    >
      {children}
    </button>
  );
}

// ---------------------------------------------------------------- widescreen cuts

// one big player with sound and controls, and a strip of the other cuts to switch to
function WideCuts() {
  const [i, setI] = useState(0);
  const cut = wideCuts[i];
  return (
    <div className="mt-24 px-5 sm:px-8 md:mt-32 md:px-10">
      <div className="mx-auto max-w-7xl">
        <p className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-[#8c6bff]">Widescreen · {wideCuts.length} pieces</p>
        <h3 className="mt-3 font-display text-[clamp(2.25rem,5vw,4.5rem)] font-black uppercase leading-[0.88]">Longer cuts</h3>
        <p className="mt-4 max-w-[46ch] font-body text-base leading-relaxed text-ink-soft">Trailers, teasers, intros and effects edits. Press play, sound on.</p>

        <div className="mt-10 grid gap-5 md:mt-14 lg:grid-cols-[minmax(0,1fr)_17rem]">
          <figure>
            <div className="overflow-hidden rounded-2xl bg-black shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)]">
              <video key={cut.src} src={cut.src} poster={cut.poster} controls playsInline preload="metadata" className="aspect-video w-full bg-black" />
            </div>
            <figcaption className="mt-3 flex items-baseline justify-between gap-4 font-body">
              <span className="text-lg font-semibold">{cut.name}</span>
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-soft">{cut.caption}</span>
            </figcaption>
          </figure>
          <ol className="-mx-5 flex gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:-mx-8 sm:px-8 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 [&::-webkit-scrollbar]:hidden">
            {wideCuts.map((c, k) => (
              <li key={c.src} className="shrink-0">
                <button
                  type="button"
                  onClick={() => setI(k)}
                  aria-label={`Show ${c.name}`}
                  aria-current={k === i ? 'true' : undefined}
                  className={`flex w-44 items-center gap-3 rounded-xl p-1.5 text-left transition-all lg:w-full ${k === i ? 'bg-ink text-paper' : 'hover:bg-ink/5'}`}
                >
                  <img src={c.poster} alt="" loading="lazy" className="aspect-video w-20 shrink-0 rounded-lg object-cover lg:w-24" />
                  <span className="font-body text-[13px] font-semibold leading-snug">{c.name}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------- reels

const STORY_MS = 5000;

type RowText = { eyebrow: string; title: string; blurb: string; label: string };

function ReelRow({ items, text, sound = false, reduce }: { items: Reel[]; text: RowText; sound?: boolean; reduce: boolean }) {
  const n = items.length;
  const [i, setI] = useState(0);
  // browsers only allow sound after a tap, so reels start muted and the visitor turns it on
  const [muted, setMuted] = useState(true);
  const row = useRef<HTMLDivElement>(null);
  const inView = useInView(row, { amount: 0.45 });
  const [cw, setCw] = useState(0);

  useLayoutEffect(() => {
    const el = row.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setCw(el.clientWidth));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const W = Math.min(290, Math.max(200, cw * 0.62));
  const GAP = cw < 640 ? 14 : 28;
  const next = useCallback(() => setI((v) => wrap(v + 1, n)), [n]);
  const prev = useCallback(() => setI((v) => wrap(v - 1, n)), [n]);

  const pan = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -40) next();
    else if (info.offset.x > 40) prev();
  };

  return (
    <div className="mt-24 md:mt-36">
      <div className="px-5 sm:px-8 md:px-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-[#8c6bff]">{text.eyebrow} · {n} pieces</p>
            <h3 className="mt-3 font-display text-[clamp(2.25rem,5vw,4.5rem)] font-black uppercase leading-[0.88]">{text.title}</h3>
            <p className="mt-4 max-w-[46ch] font-body text-base leading-relaxed text-ink-soft">{text.blurb}</p>
          </div>
          <div className="flex gap-2">
            {sound && (
              <RoundButton label={muted ? 'Turn sound on' : 'Turn sound off'} onClick={() => setMuted((m) => !m)} dark>
                {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              </RoundButton>
            )}
            <RoundButton label="Previous reel" onClick={prev} dark><ArrowLeft className="h-4 w-4" /></RoundButton>
            <RoundButton label="Next reel" onClick={next} dark><ArrowRight className="h-4 w-4" /></RoundButton>
          </div>
        </div>
      </div>

      <motion.div ref={row} className="relative mt-10 h-[calc(min(290px,62vw)*16/9+3.5rem)] touch-pan-y select-none md:mt-14" onPanEnd={pan} aria-roledescription="carousel" aria-label={text.label}>
        {cw > 0 && items.map((r, k) => {
          // the shortest way round, so the row loops
          let d = k - i;
          if (d > n / 2) d -= n;
          if (d < -n / 2) d += n;
          const far = Math.abs(d);
          return (
            <motion.div
              key={r.src}
              className="absolute left-0 top-0"
              style={{ width: W, zIndex: 10 - far }}
              initial={false}
              animate={{ x: cw / 2 - W / 2 + d * (W + GAP), scale: far === 0 ? 1 : 0.86, opacity: far > 2 ? 0 : far === 0 ? 1 : 0.55 }}
              transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 220, damping: 30 }}
              aria-hidden={far > 2 ? true : undefined}
            >
              {/* only the nearby phones are mounted, so a long row doesn't load every video */}
              {far <= 3 && <ReelCard r={r} active={far === 0} playing={far === 0 && inView} muted={muted || far !== 0} onEnd={next} onPick={() => setI(k)} reduce={reduce} />}
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}

function ReelCard({ r, active, playing, muted, onEnd, onPick, reduce }: { r: Reel; active: boolean; playing: boolean; muted: boolean; onEnd: () => void; onPick: () => void; reduce: boolean }) {
  const video = useRef<HTMLVideoElement>(null);
  const [progress, setProgress] = useState(0);
  const filled = !r.ratio || Math.abs(r.ratio - 9 / 16) < 0.02;

  // play the middle reel from the start; pause the rest
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (playing) { v.currentTime = 0; v.play().catch(() => {}); }
    else v.pause();
    if (!active) setProgress(0);
  }, [playing, active]);

  useEffect(() => {
    if (video.current) video.current.muted = muted;
  }, [muted]);

  // a story picture stays up for a few seconds
  useEffect(() => {
    if (r.type !== 'image' || !playing) return;
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / STORY_MS);
      setProgress(p);
      if (p < 1) raf = requestAnimationFrame(tick);
      else if (!reduce) onEnd();
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [r.type, playing, onEnd, reduce]);

  const media = r.type === 'video' ? (
    <video
      ref={video}
      src={r.src}
      poster={r.poster}
      muted={muted}
      playsInline
      preload={active ? 'auto' : 'metadata'}
      loop={reduce}
      onTimeUpdate={(e) => active && setProgress(e.currentTarget.currentTime / (e.currentTarget.duration || 1))}
      onEnded={onEnd}
      className={`relative w-full ${filled ? 'h-full object-cover' : ''}`}
    />
  ) : (
    <img src={r.src} alt={r.name} loading="lazy" draggable={false} className={`relative w-full ${filled ? 'h-full object-cover' : ''}`} />
  );

  return (
    <figure>
      <button type="button" onClick={onPick} aria-label={active ? r.name : `Play ${r.name}`} className="block w-full text-left" tabIndex={active ? -1 : 0}>
        <Phone className="aspect-[9/16]">
          {/* wider pieces sit on a blurred copy of themselves, the way the apps show them */}
          {!filled && <img src={r.poster ?? r.src} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full scale-125 object-cover opacity-70 blur-2xl" />}
          <div className={`absolute inset-0 flex ${filled ? '' : 'items-center'}`}>{media}</div>
          {/* story-style progress bar */}
          <span aria-hidden="true" className="absolute inset-x-3 top-9 z-20 h-[3px] overflow-hidden rounded-full bg-white/30">
            <span className="block h-full rounded-full bg-white" style={{ width: `${(active ? progress : 0) * 100}%` }} />
          </span>
          <span className="absolute left-3 top-[3.1rem] z-20 flex items-center gap-2 font-body text-[12px] font-semibold text-white drop-shadow">
            <Avatar /> {HANDLE}
          </span>
          <span className="pointer-events-none absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-black/80 to-transparent px-3 pb-4 pt-12 font-body text-[13px] font-semibold leading-snug text-white">
            {r.name}
          </span>
        </Phone>
      </button>
      <figcaption className={`mt-3 text-center font-body text-[11px] font-semibold uppercase tracking-[0.18em] transition-opacity ${active ? 'text-ink' : 'text-ink-soft opacity-0'}`}>
        {r.caption ?? (r.type === 'video' ? 'Reel' : 'Story')}
      </figcaption>
    </figure>
  );
}
