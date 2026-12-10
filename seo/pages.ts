// Service pages for Google: one plain, fast page per thing a client searches for
// ("graphic designer in Mumbai", "reel editor Mumbai"...). They are written as static HTML when the
// site is built (see vite.config.ts), filled with your real work from src/data/content.ts.
// To add a page: copy one entry in `servicePages`, give it a new slug, and rebuild.
import { site, projects, carousels, editedReels, wideCuts, contactForm, whatsappLink } from '../src/data/content';

export const ORIGIN = 'https://shubhamportfolio.in';

type Card = { title: string; meta: string; img: string; href: string };
type Faq = { q: string; a: string };
export type ServicePage = {
  slug: string;
  nav: string;          // short label used in links between pages
  title: string;        // the blue line in Google (keep under ~60 characters)
  description: string;  // the grey text under it in Google (~150 characters)
  h1: string;
  intro: string[];
  offer: string[];      // what you can hire me for
  work: () => Card[];
  faqs: Faq[];
};

const project = (category: string): Card[] =>
  projects.filter((p) => p.category === category).map((p) => ({ title: p.name, meta: p.stats, img: p.cover, href: `/#work/${p.slug}` }));

const CITY = site.location; // "Virar, Mumbai"
const AREAS = 'Virar, Vasai, Nalasopara, Mira-Bhayandar, Thane and the rest of Mumbai';
const budgets = `${contactForm.budgets[0].toLowerCase()} for a few pieces, up to ${contactForm.budgets[3]} for a full campaign`;

const commonFaqs: Faq[] = [
  { q: 'Do you work with clients outside Mumbai?', a: `Yes. I am based in ${CITY} and meet local clients in person, and I work with brands across India over WhatsApp, email and video calls.` },
  { q: 'How much does it cost?', a: `It depends on the scope. Budgets usually run from ${budgets}. Send your brief on WhatsApp or through the contact page and I will reply with a quote.` },
];

export const servicePages: ServicePage[] = [
  {
    slug: 'graphic-designer-mumbai',
    nav: 'Graphic design',
    title: `Graphic Designer in Mumbai & Virar | ${site.fullName}`,
    description: `Freelance graphic designer in ${CITY}: posters, flyers, event invites, brochures, social media creatives and brand visuals. See work and get a quote.`,
    h1: 'Graphic designer in Mumbai and Virar',
    intro: [
      `I am ${site.fullName}, a freelance graphic designer in ${CITY} with more than five years of experience. I design the visuals brands put in front of people: posters, flyers, invites, packaging mockups and social media creatives.`,
      `Every design starts from what it needs to do, whether that is filling an event, launching a product or making a feed look like one brand, and ends with files ready for print and for every platform.`,
    ],
    offer: ['Posters, flyers and brochures', 'Event invites and save-the-dates', 'Social media posts and Instagram carousels', 'Brand visuals and campaign creatives', 'Print and packaging mockups', 'Digital illustration'],
    work: () => [...project('Graphic Design'), ...carousels.map((c) => ({ title: c.name, meta: c.stats, img: c.slides[0].src, href: '/#social' }))],
    faqs: [
      { q: 'What do I get at the end?', a: 'Print-ready PDFs and web-ready images in every size you need, plus the source files on request.' },
      { q: 'How fast can you deliver?', a: 'A single post or flyer usually takes 1 to 3 days. Larger campaigns are planned with you, typically 2 to 4 weeks.' },
      ...commonFaqs,
    ],
  },
  {
    slug: 'social-media-designer-mumbai',
    nav: 'Social media design',
    title: `Social Media Designer in Mumbai | Posts, Carousels & Reels`,
    description: `Instagram posts, carousels and reels for brands, designed and edited by ${site.fullName} in ${CITY}. Salons, restaurants, gyms, bars and launches.`,
    h1: 'Social media designer in Mumbai',
    intro: [
      `I design and edit social media content that people stop for: Instagram posts, swipe-through carousels, stories and reels. I have made content for salons, restaurants, gyms, bars and product launches around Mumbai.`,
      `I can plan a month of posts with you, design launch series that build up to a reveal, and cut reels from your footage so they land on the beat.`,
    ],
    offer: ['Instagram posts and carousels', 'Launch and festival campaigns', 'Reels and story editing', 'Animated posts and motion graphics', 'Monthly content for brands', 'AI visuals for trending posts'],
    work: () => [
      ...carousels.map((c) => ({ title: c.name, meta: c.stats, img: c.slides[0].src, href: '/#social' })),
      ...editedReels.slice(0, 6).map((r) => ({ title: r.name, meta: `Reel · ${r.caption ?? 'Brand'}`, img: r.poster ?? '', href: '/#social' })),
      ...projects.filter((p) => p.slug === 'social-media-animation').map((p) => ({ title: p.name, meta: p.stats, img: p.cover, href: `/#work/${p.slug}` })),
    ],
    faqs: [
      { q: 'Can you handle our page every month?', a: 'Yes. We agree how many posts, carousels and reels you need each month, and I deliver them on a schedule.' },
      { q: 'Do you shoot the videos too?', a: 'I edit reels from footage you or your team shoot. Tell me what you have and I will suggest what to film.' },
      ...commonFaqs,
    ],
  },
  {
    slug: 'video-editor-mumbai',
    nav: 'Video & reel editing',
    title: `Video Editor & Reel Editor in Mumbai | ${site.fullName}`,
    description: `Reel and video editing in ${CITY}: Instagram reels, brand videos, trailers, teasers and intros, cut to the beat with colour and effects.`,
    h1: 'Video and reel editor in Mumbai',
    intro: [
      `I edit reels and videos for brands in ${CITY}: salons, restaurants, gyms, bars and creators. I cut to the music, add colour, titles and effects, and deliver in every format you need.`,
      `I have edited ${editedReels.length}+ brand reels as well as trailers, teasers and intros. You can watch them on the portfolio.`,
    ],
    offer: ['Instagram reels and shorts', 'Brand and product videos', 'Trailers, teasers and intros', 'Colour grading and sound sync', 'Effects-heavy edits and transitions', 'Subtitles and text animation'],
    work: () => [
      ...editedReels.slice(0, 9).map((r) => ({ title: r.name, meta: `Reel · ${r.caption ?? 'Brand'}`, img: r.poster ?? '', href: '/#social' })),
      ...wideCuts.map((c) => ({ title: c.name, meta: c.caption, img: c.poster, href: '/#social' })),
    ],
    faqs: [
      { q: 'How long does a reel take?', a: 'Most reels are ready in 1 to 2 days once I have the footage. Longer videos depend on length and effects.' },
      { q: 'How do I send footage?', a: 'Share a Google Drive or WeTransfer link with the raw clips and any music or references.' },
      ...commonFaqs,
    ],
  },
  {
    slug: 'motion-graphics-designer-mumbai',
    nav: 'Motion graphics',
    title: `Motion Graphics Designer in Mumbai | ${site.fullName}`,
    description: `Motion graphics and 2D animation in ${CITY}: launch films, animated posts, logo animations and explainers made in After Effects.`,
    h1: 'Motion graphics designer in Mumbai',
    intro: [
      `I make motion graphics that explain and sell: product launch films, animated social posts, logo animations and title sequences, built in After Effects and Illustrator.`,
      `I have animated launches for Mahindra tractors and engines, and social content for brands across Mumbai.`,
    ],
    offer: ['Product launch animations', 'Animated social media posts', 'Logo animation and intros', 'Explainer videos', 'Stop motion', 'Titles and lower thirds'],
    work: () => project('Motion Graphics'),
    faqs: [
      { q: 'Which software do you use?', a: 'After Effects, Illustrator, Photoshop and Premiere Pro, and Blender when the animation needs 3D.' },
      { q: 'Can you animate our existing designs?', a: 'Yes. Send your logo or artwork files and I will animate them in your brand style.' },
      ...commonFaqs,
    ],
  },
  {
    slug: '3d-artist-mumbai',
    nav: '3D modeling & rendering',
    title: `3D Artist in Mumbai | 3D Modeling & Product Rendering`,
    description: `3D modeling, product renders and 3D animation by ${site.fullName} in ${CITY}, made in Blender: cars, products, environments and showreels.`,
    h1: '3D artist in Mumbai: modeling and rendering',
    intro: [
      `I model, light and render in Blender: products, cars, environments and characters, from still renders for ads and e-commerce to full 3D animation.`,
      `Renders are photorealistic or stylised, with custom materials and lighting, and can be combined with motion graphics in After Effects.`,
    ],
    offer: ['3D product renders', '3D modeling', 'Car and vehicle renders', 'Environments and architecture', '3D animation', 'Renders for ads and e-commerce'],
    work: () => project('3D & Renders'),
    faqs: [
      { q: 'What do you need to model my product?', a: 'Photos from every side and rough measurements are enough. CAD files help if you have them.' },
      { q: 'Can I get both stills and an animation?', a: 'Yes. Once the model is built, extra angles and a turntable or animation cost much less.' },
      ...commonFaqs,
    ],
  },
  {
    slug: 'ai-artist-mumbai',
    nav: 'AI images & video',
    title: `AI Artist in Mumbai | AI Images & AI Video for Brands`,
    description: `AI-generated images and video for brands and social media by ${site.fullName}, finished by hand in Photoshop and After Effects. Based in ${CITY}.`,
    h1: 'AI images and AI video for brands',
    intro: [
      `I create AI images and AI video for campaigns and trending social posts, then finish them by hand in Photoshop and After Effects so they look designed, not generated.`,
      `Recent work includes a Marvel Diwali series and Stranger Things: Virar Edition, which pulled local landmarks into the Upside Down.`,
    ],
    offer: ['AI campaign visuals', 'AI video and animated scenes', 'Festival and trending posts', 'AI-assisted product shots', 'Concept art and mood boards', 'AI workflows for teams'],
    work: () => project('AI Video & Image'),
    faqs: [
      { q: 'Can AI images match our brand?', a: 'Yes. I guide the generation with your colours, products and references, then fix details and add your branding by hand.' },
      { q: 'Who owns the final images?', a: 'You get the final files to use in your marketing.' },
      ...commonFaqs,
    ],
  },

  // ---- pages for the kinds of business that hire you (who, not what) ----
  {
    slug: 'social-media-for-salons-mumbai',
    nav: 'For salons & beauty',
    title: `Salon Social Media & Reels in Mumbai | ${site.fullName}`,
    description: `Instagram reels, posts and promos for hair salons, nail studios and beauty brands in ${CITY}. Transformations, offers and launches that fill chairs.`,
    h1: 'Social media and reels for salons in Mumbai',
    intro: [
      `Salons sell transformations, and transformations are made for reels. I edit before-and-after reels, stylist spotlights, product rituals and offer posts for salons and beauty studios around ${CITY}.`,
      `I have made reels for Envi Salon and Exquise Salon covering colour, blowouts, nail extensions, hair spas and treatments.`,
    ],
    offer: ['Before-and-after transformation reels', 'Stylist and service spotlights', 'Offer and festive posts', 'Product and treatment rituals', 'Salon launch and new-branch campaigns', 'Monthly Instagram content'],
    work: () => reelsFor(/Salon|Model shoot/),
    faqs: [
      { q: 'Can you plan content around our offers?', a: 'Yes. Share your services and monthly offers and I will plan reels and posts around them, including festival dates.' },
      { q: 'We already shoot on phone. Is that enough?', a: 'Yes. Most of these reels were cut from phone footage. I will tell you which shots to take during appointments.' },
      ...commonFaqs,
    ],
  },
  {
    slug: 'social-media-for-restaurants-mumbai',
    nav: 'For restaurants, cafés & bars',
    title: `Restaurant & Café Social Media and Reels in Mumbai`,
    description: `Food reels, menu posts and nightlife promos for restaurants, cafés and bars in ${CITY}, made by ${site.fullName}. Make people hungry and book a table.`,
    h1: 'Reels and posts for restaurants, cafés and bars',
    intro: [
      `People choose where to eat on Instagram. I edit food reels, plating shots, ambience videos and event promos for restaurants, cafés and bars around ${CITY}.`,
      `Recent work includes reels for Indiana Waters and Brewers Bay: dishes, desserts, table service and the room after dark.`,
    ],
    offer: ['Food and drink reels', 'Menu and new-dish posts', 'Ambience and nightlife videos', 'Event, DJ night and offer promos', 'Festival campaigns', 'Opening and launch content'],
    work: () => [...reelsFor(/Indiana Waters|Brewers Bay|Food reel/), ...carousels.filter((c) => /Bacardi/.test(c.name)).map((c) => ({ title: c.name, meta: c.stats, img: c.slides[0].src, href: '/#social' }))],
    faqs: [
      { q: 'Can you promote events and nights?', a: 'Yes. I design event posts and short promo reels for DJ nights, launches and offers, sized for posts and stories.' },
      ...commonFaqs,
    ],
  },
  {
    slug: 'social-media-for-gyms-mumbai',
    nav: 'For gyms & fitness',
    title: `Gym & Fitness Reels and Social Media in Mumbai`,
    description: `Reels and posts for gyms, fitness studios, coaches and sports academies in ${CITY}. Training clips, trainer intros and membership offers.`,
    h1: 'Reels and social media for gyms in Mumbai',
    intro: [
      `Gyms grow on energy and trust. I edit training reels, trainer introductions, POV and trend-style videos and membership offers for gyms, coaches and sports academies around ${CITY}.`,
      `Recent work includes reels for Evolve: gym-floor training, trainer POVs and cricket nets sessions.`,
    ],
    offer: ['Training and workout reels', 'Trainer introductions', 'Trend and POV reels', 'Membership and offer posts', 'Transformation stories', 'Sports academy content'],
    work: () => reelsFor(/Evolve/),
    faqs: [
      { q: 'Can you make trend-style reels?', a: 'Yes. I follow what is working on Instagram and adapt trends to your gym, so they feel current but still yours.' },
      ...commonFaqs,
    ],
  },
  {
    slug: 'brand-launch-and-event-design-mumbai',
    nav: 'For brand launches & events',
    title: `Brand Launch & Corporate Event Design in Mumbai`,
    description: `Launch campaigns, launch films, event invites and flyers for brands and companies in ${CITY}: teasers, reveals, save-the-dates and print.`,
    h1: 'Brand launches and corporate events',
    intro: [
      `A launch needs a build-up: a teaser, a reveal and a reason to show up. I design launch series, animate launch films and make invites and flyers for product launches and company events.`,
      `Work includes a Bacardi Breezer Mumbai launch series, Mahindra tractor and engine launch films, a Purple electric-bus flyer and Synchrony's family-day invite.`,
    ],
    offer: ['Teaser-to-reveal launch series', 'Launch films and animations', 'Event invites and save-the-dates', 'Flyers, brochures and standees', 'Event screens and AV content', '3D product renders for launches'],
    work: () => [
      ...carousels.filter((c) => /Bacardi/.test(c.name)).map((c) => ({ title: c.name, meta: c.stats, img: c.slides[0].src, href: '/#social' })),
      ...projects.filter((p) => /mahindra|mbull|fams|purple|projects-av/.test(p.slug)).map((p) => ({ title: p.name, meta: p.stats, img: p.cover, href: `/#work/${p.slug}` })),
    ],
    faqs: [
      { q: 'Can you handle everything for one launch?', a: 'Yes. Social posts, a launch film, print and event screens can all come from one design system, so the launch looks the same everywhere.' },
      ...commonFaqs,
    ],
  },
];

function reelsFor(brand: RegExp): Card[] {
  return editedReels.filter((r) => brand.test(r.caption ?? '')).map((r) => ({ title: r.name, meta: `Reel · ${r.caption}`, img: r.poster ?? '', href: '/#social' }));
}

// ------------------------------------------------------------------------------------------- html

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function renderServicePage(p: ServicePage): string {
  const url = `${ORIGIN}/${p.slug}`;
  const work = p.work().filter((c) => c.img);
  const wa = whatsappLink(`Hi ${site.fullName.split(' ')[0]}, I found you on your website and need help with ${p.nav.toLowerCase()}.`);
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: p.h1,
        serviceType: p.nav,
        description: p.description,
        url,
        provider: { '@id': `${ORIGIN}/#person` },
        areaServed: ['Virar', 'Vasai', 'Mumbai', 'India'],
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: site.fullName, item: `${ORIGIN}/` },
          { '@type': 'ListItem', position: 2, name: p.nav, item: url },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: p.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
    ],
  };

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.description)}" />
<meta name="robots" content="index, follow, max-image-preview:large" />
<link rel="canonical" href="${url}" />
<meta property="og:type" content="website" />
<meta property="og:locale" content="en_IN" />
<meta property="og:site_name" content="${esc(site.fullName)}" />
<meta property="og:title" content="${esc(p.title)}" />
<meta property="og:description" content="${esc(p.description)}" />
<meta property="og:url" content="${url}" />
<meta property="og:image" content="${ORIGIN}/og-image.png" />
<meta name="twitter:card" content="summary_large_image" />
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png" />
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
<meta name="theme-color" content="#0F0B18" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Big+Shoulders:wght@800;900&family=Barlow:wght@400;500;600&display=swap" rel="stylesheet" />
<script type="application/ld+json">${JSON.stringify(schema)}</script>
<style>
:root{--night:#0f0b18;--paper:#efe9df;--ink:#17121f;--mist:#e4def0;--dim:#a99fc2;--gold:#f0b54a;--violet:#8c6bff}
*{box-sizing:border-box;margin:0;padding:0}
body{background:var(--night);color:var(--mist);font:16px/1.65 Barlow,system-ui,sans-serif}
a{color:inherit}
.wrap{max-width:72rem;margin:0 auto;padding:0 clamp(1.25rem,4vw,2.5rem)}
header.top{display:flex;justify-content:space-between;align-items:center;gap:1rem;padding:1.25rem 0}
.brand{font:900 1.35rem/1 'Big Shoulders',sans-serif;text-transform:uppercase;text-decoration:none;letter-spacing:.02em}
.top nav a{font-size:.8rem;font-weight:600;text-transform:uppercase;letter-spacing:.16em;text-decoration:none;margin-left:1.25rem;color:var(--dim)}
.top nav a:hover{color:var(--gold)}
.crumbs{font-size:.8rem;color:var(--dim);padding-top:3rem}
.crumbs a{text-decoration:none}
h1{font:900 clamp(2.75rem,8vw,6.5rem)/.88 'Big Shoulders',sans-serif;text-transform:uppercase;margin:.75rem 0 1.75rem;max-width:14ch}
h1 span{color:var(--gold)}
h2{font:900 clamp(2rem,4.5vw,3.5rem)/.9 'Big Shoulders',sans-serif;text-transform:uppercase;margin-bottom:1.5rem}
.intro p{max-width:46rem;color:var(--dim);font-size:1.1rem;margin-bottom:1rem}
.cta{display:flex;flex-wrap:wrap;gap:.75rem;margin:2rem 0 0}
.btn{display:inline-flex;align-items:center;gap:.5rem;padding:.95rem 1.5rem;border-radius:999px;font-weight:600;font-size:.85rem;text-transform:uppercase;letter-spacing:.14em;text-decoration:none}
.btn.gold{background:var(--gold);color:var(--ink)}
.btn.line{border:1px solid rgb(228 222 240/.4)}
.btn:hover{transform:translateY(-1px)}
section{padding:5rem 0}
.offer{display:grid;grid-template-columns:repeat(auto-fill,minmax(15rem,1fr));gap:.75rem;list-style:none}
.offer li{border:1px solid rgb(228 222 240/.15);border-radius:14px;padding:1rem 1.15rem;font-weight:600}
.offer li::before{content:'';display:inline-block;width:.5rem;height:.5rem;border-radius:50%;background:var(--violet);margin-right:.7rem;vertical-align:middle}
.light{background:var(--paper);color:var(--ink)}
.light .meta{color:#5b5366}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(16rem,1fr));gap:1.25rem;list-style:none}
.grid a{display:block;text-decoration:none}
.grid img{width:100%;aspect-ratio:4/5;object-fit:cover;border-radius:14px;background:#d8d0c4;display:block}
.grid strong{display:block;margin-top:.7rem;font-size:1.05rem}
.meta{font-size:.8rem;text-transform:uppercase;letter-spacing:.12em;color:var(--dim)}
.more{margin-top:2rem}
details{border-top:1px solid rgb(228 222 240/.15);padding:1.15rem 0}
details:last-child{border-bottom:1px solid rgb(228 222 240/.15)}
summary{cursor:pointer;font-weight:600;font-size:1.1rem;list-style:none}
summary::after{content:'+';float:right;color:var(--gold)}
details[open] summary::after{content:'–'}
details p{color:var(--dim);margin-top:.6rem;max-width:48rem}
.links{display:flex;flex-wrap:wrap;gap:.6rem;list-style:none}
.links a{display:block;padding:.6rem 1rem;border:1px solid rgb(228 222 240/.25);border-radius:999px;text-decoration:none;font-size:.9rem}
.links a:hover{border-color:var(--gold);color:var(--gold)}
footer{border-top:1px solid rgb(228 222 240/.15);padding:2rem 0 3rem;color:var(--dim);font-size:.9rem;display:flex;flex-wrap:wrap;gap:1rem 2rem;justify-content:space-between}
footer a{text-decoration:none}
@media (max-width:640px){.top nav a:not(:last-child){display:none}}
</style>
</head>
<body>
<div class="wrap">
  <header class="top">
    <a class="brand" href="/">${esc(site.fullName)}</a>
    <nav><a href="/#work">Work</a><a href="/#social">Social</a><a href="/contact">Contact</a></nav>
  </header>
  <p class="crumbs"><a href="/">Home</a> / ${esc(p.nav)}</p>
  <div class="intro">
    <h1>${esc(p.h1).replace(/(Mumbai(?: and Virar)?|for brands)$/, '<span>$1</span>')}</h1>
    ${p.intro.map((t) => `<p>${esc(t)}</p>`).join('\n    ')}
    <div class="cta">
      <a class="btn gold" href="${esc(wa)}">Message on WhatsApp</a>
      <a class="btn line" href="/contact">Send your brief</a>
      <a class="btn line" href="tel:${esc(site.phoneLink)}">Call ${esc(site.phone)}</a>
    </div>
  </div>
  <section>
    <h2>What you can hire me for</h2>
    <ul class="offer">${p.offer.map((o) => `<li>${esc(o)}</li>`).join('')}</ul>
  </section>
</div>
<section class="light">
  <div class="wrap">
    <h2>Recent work</h2>
    <ul class="grid">
      ${work
        .map((c) => `<li><a href="${esc(c.href)}"><img src="${esc(c.img)}" alt="${esc(`${c.title}: ${p.nav.toLowerCase()} by ${site.fullName}`)}" loading="lazy" /><strong>${esc(c.title)}</strong><span class="meta">${esc(c.meta)}</span></a></li>`)
        .join('\n      ')}
    </ul>
    <p class="more"><a class="btn gold" href="/#work">See the full portfolio</a></p>
  </div>
</section>
<div class="wrap">
  <section>
    <h2>Questions clients ask</h2>
    ${p.faqs.map((f) => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('\n    ')}
  </section>
  <section>
    <h2>More services and industries</h2>
    <ul class="links">${servicePages.filter((o) => o.slug !== p.slug).map((o) => `<li><a href="/${o.slug}">${esc(o.nav)}</a></li>`).join('')}</ul>
    <p class="meta" style="margin-top:1.5rem">Serving ${esc(AREAS)}, and clients across India online.</p>
  </section>
  <footer>
    <span>© ${new Date().getFullYear()} ${esc(site.fullName)} · ${esc(CITY)}</span>
    <span><a href="mailto:${esc(site.email)}">${esc(site.email)}</a> · ${site.socials.map((s) => `<a href="${esc(s.href)}" rel="me">${esc(s.label)}</a>`).join(' · ')}</span>
  </footer>
</div>
</body>
</html>`;
}

export function renderSitemap(): string {
  const day = new Date().toISOString().slice(0, 10);
  const urls = [
    { loc: `${ORIGIN}/`, priority: '1.0', freq: 'weekly' },
    ...servicePages.map((p) => ({ loc: `${ORIGIN}/${p.slug}`, priority: '0.9', freq: 'monthly' })),
    { loc: `${ORIGIN}/contact`, priority: '0.7', freq: 'monthly' },
  ];
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u.loc}</loc><lastmod>${day}</lastmod><changefreq>${u.freq}</changefreq><priority>${u.priority}</priority></url>`).join('\n')}
</urlset>
`;
}
