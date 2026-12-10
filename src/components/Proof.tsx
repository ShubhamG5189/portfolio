import { motion, useReducedMotion } from 'framer-motion';
import { brands, testimonials } from '../data/content';

const EASE = [0.16, 1, 0.3, 1] as const;

// Brands I've worked with (a slow scrolling strip), then real client quotes when there are any.
export default function Proof() {
  const reduce = !!useReducedMotion();
  if (!brands.length && !testimonials.length) return null;
  // the strip repeats so the scroll loops without a gap
  const loop = [...brands, ...brands, ...brands];

  return (
    <div className="mb-20 md:mb-28">
      {brands.length > 0 && (
        <div>
          <h2 className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-mist-dim">Brands I’ve worked with</h2>
          <div className="relative mt-6 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
            <motion.ul
              className="flex w-max gap-10 md:gap-16"
              animate={reduce ? undefined : { x: ['0%', `-${100 / 3}%`] }}
              transition={{ duration: brands.length * 6, ease: 'linear', repeat: Infinity }}
            >
              {loop.map((b, i) => (
                <li key={i} aria-hidden={i >= brands.length ? true : undefined} className="flex items-baseline gap-3 whitespace-nowrap">
                  <span className="font-display text-[clamp(2rem,4.5vw,3.75rem)] font-black uppercase leading-none text-mist">{b.name}</span>
                  <span className="font-body text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">{b.what}</span>
                </li>
              ))}
            </motion.ul>
          </div>
        </div>
      )}

      {testimonials.length > 0 && (
        <ul className={`grid gap-5 md:grid-cols-2 ${testimonials.length > 2 ? 'lg:grid-cols-3' : ''} ${brands.length ? 'mt-16 md:mt-20' : ''}`}>
          {testimonials.map((t, i) => (
            <motion.li
              key={t.name + t.company}
              className="flex flex-col justify-between rounded-2xl border border-mist/15 bg-mist/[0.03] p-7"
              initial={reduce ? false : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, ease: EASE, delay: i * 0.08 }}
            >
              <blockquote className="font-body text-lg leading-relaxed text-mist">
                <span aria-hidden="true" className="mb-3 block font-display text-5xl leading-none text-gold">“</span>
                {t.quote}
              </blockquote>
              <p className="mt-6 font-body text-sm">
                <span className="font-semibold text-mist">{t.name}</span>
                <span className="text-mist-dim"> · {t.role}, {t.company}</span>
              </p>
            </motion.li>
          ))}
        </ul>
      )}
    </div>
  );
}
