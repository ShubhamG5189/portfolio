import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { site, services, projects, editedReels, carousels, serviceLinks } from './src/data/content';
import { servicePages, renderServicePage, renderSitemap } from './seo/pages';

const URL = 'https://shubhamportfolio.in/';
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Search engines read the page before the app starts. This fills index.html, at build time, with
// who you are (schema.org data for Google) and a plain-text summary of your work, both taken from
// src/data/content.ts, so they stay in step with the site. The app replaces the text when it starts.
function seo(): Plugin {
  const [city, region] = [site.location.split(',')[0].trim(), 'Maharashtra'];
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${URL}#person`,
        name: site.fullName,
        alternateName: 'Shubham',
        url: URL,
        image: `${URL}og-image.png`,
        email: `mailto:${site.email}`,
        telephone: site.phoneLink,
        jobTitle: 'Graphic Designer, Video Editor, Motion Graphics and 3D Artist',
        description: site.about,
        address: { '@type': 'PostalAddress', addressLocality: city, addressRegion: region, addressCountry: 'IN' },
        knowsAbout: ['Graphic design', 'Social media design', 'Video editing', 'Motion graphics', '3D modeling', '3D rendering', 'AI art', 'Branding', 'Web design'],
        sameAs: site.socials.map((s) => s.href),
      },
      {
        '@type': 'ProfessionalService',
        '@id': `${URL}#service`,
        name: `${site.fullName} — Design, Motion & 3D`,
        url: URL,
        image: `${URL}og-image.png`,
        telephone: site.phoneLink,
        email: site.email,
        founder: { '@id': `${URL}#person` },
        address: { '@type': 'PostalAddress', addressLocality: city, addressRegion: region, addressCountry: 'IN' },
        areaServed: ['Virar', 'Vasai', 'Mumbai', 'India'],
        serviceType: services.map((s) => s.name),
      },
      { '@type': 'WebSite', '@id': `${URL}#website`, url: URL, name: site.fullName, publisher: { '@id': `${URL}#person` }, inLanguage: 'en-IN' },
    ],
  };

  const byCategory = new Map<string, typeof projects>();
  projects.forEach((p) => byCategory.set(p.category, [...(byCategory.get(p.category) ?? []), p]));
  const brands = [...new Set(editedReels.map((r) => r.caption).filter((c): c is string => !!c && !/^(Salon|Food reel|Model shoot)$/.test(c)))];

  const text = `
    <div style="min-height:100vh;background:#0f0b18;color:#a99fc2;font:15px/1.6 system-ui,sans-serif;padding:8vh 6vw">
      <header>
        <h1 style="color:#e4def0;font-size:28px;margin:0">${esc(site.fullName)}: graphic designer, video editor, motion graphics and 3D artist in ${esc(site.location)}</h1>
        <p>${esc(site.about)}</p>
        <nav><a href="#work">Work</a> · <a href="#ai-work">AI work</a> · <a href="#social">Social media</a> · <a href="#services">Services</a> · <a href="/contact">Contact</a></nav>
      </header>
      <main>
        <section><h2>Services</h2><ul>${services.map((s) => `<li><strong>${esc(s.name)}</strong>: ${esc(s.description)}</li>`).join('')}</ul></section>
        <section><h2>Selected work</h2>${[...byCategory]
          .map(([cat, list]) => `<h3>${esc(cat)}</h3><ul>${list.map((p) => `<li><strong>${esc(p.name)}</strong> (${esc(p.stats)}): ${esc(p.description)}</li>`).join('')}</ul>`)
          .join('')}</section>
        <section><h2>Social media work</h2><p>Instagram carousels (${carousels.map((c) => esc(c.name)).join(', ')}) and ${editedReels.length} edited reels for brands including ${brands.map(esc).join(', ')}.</p></section>
        <section><h2>Services and industries</h2><ul>${servicePages.map((p) => `<li><a href="/${p.slug}">${esc(p.h1)}</a></li>`).join('')}</ul></section>
        <section><h2>Contact</h2><p>Email <a href="mailto:${esc(site.email)}">${esc(site.email)}</a> · Phone ${esc(site.phone)} · ${site.socials.map((s) => `<a href="${esc(s.href)}">${esc(s.label)}</a>`).join(' · ')}</p></section>
      </main>
    </div>`;

  return {
    name: 'seo-text',
    // the service pages and sitemap: written into the build, and served while developing
    buildStart() {
      const a = servicePages.map((p) => p.slug).sort().join();
      const b = serviceLinks.map((l) => l.slug).sort().join();
      if (a !== b) throw new Error('serviceLinks in src/data/content.ts must list the same slugs as servicePages in seo/pages.ts');
    },
    generateBundle() {
      for (const p of servicePages) this.emitFile({ type: 'asset', fileName: `${p.slug}/index.html`, source: renderServicePage(p) });
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: renderSitemap() });
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const path = ((req as { url?: string }).url ?? '').split('?')[0].replace(/\/$/, '');
        const page = servicePages.find((p) => `/${p.slug}` === path);
        if (page) { res.setHeader('Content-Type', 'text/html; charset=utf-8'); res.end(renderServicePage(page)); return; }
        if (path === '/sitemap.xml') { res.setHeader('Content-Type', 'application/xml'); res.end(renderSitemap()); return; }
        next();
      });
    },
    transformIndexHtml(html) {
      return html
        .replace('<!--SEO_SCHEMA-->', `<script type="application/ld+json">${JSON.stringify(schema)}</script>`)
        .replace('<!--SEO_TEXT-->', text);
    },
  };
}

export default defineConfig({
  plugins: [react(), seo()],
});
