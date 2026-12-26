import { existsSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { pageMeta } from './src/data/meta.js';

const resumeFile = 'public/resume/sekhar-resume.pdf';

// On Vercel the production domain is supplied automatically. Set SITE_URL only
// if you host elsewhere or want to force a custom domain.
const siteUrl = (
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : '')
).replace(/\/$/, '');

const escapeAttr = (value) => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// Fills the placeholders in index.html for one page.
function fillTemplate(html, path) {
  const { title, description } = pageMeta[path];
  return html.replaceAll('%TITLE%', escapeAttr(title)).replaceAll('%DESCRIPTION%', escapeAttr(description));
}

// Absolute URLs need a domain, so they are added only when it is known.
function addSiteUrl(html, path) {
  if (pageMeta[path].unlisted) html = html.replace('</head>', '  <meta name="robots" content="noindex" />\n  </head>');
  if (!siteUrl) return html;
  return html
    .replaceAll('content="/images/og-image.png"', `content="${siteUrl}/images/og-image.png"`)
    .replace(
      '</head>',
      `  <meta property="og:url" content="${siteUrl}${path}" />\n    <link rel="canonical" href="${siteUrl}${path}" />\n  </head>`,
    );
}

// Writes one HTML file per page so link previews get the right title, then
// robots.txt and (when the domain is known) sitemap.xml.
function staticSeo() {
  return {
    name: 'static-seo',
    // The dev server and the embedded preview have one HTML file: use home.
    transformIndexHtml: {
      order: 'pre',
      handler: (html, { server }) => (server || embedded ? fillTemplate(html, '/') : html),
    },
    writeBundle({ dir }) {
      if (embedded) return;
      const template = readFileSync(resolve(dir, 'index.html'), 'utf8');
      const paths = Object.keys(pageMeta);
      for (const path of paths) {
        const folder = resolve(dir, `.${path}`);
        mkdirSync(folder, { recursive: true });
        writeFileSync(resolve(folder, 'index.html'), addSiteUrl(fillTemplate(template, path), path));
      }
      const robots = ['User-agent: *', 'Allow: /'];
      if (siteUrl) {
        const urls = paths.filter((path) => !pageMeta[path].unlisted).map((path) => `  <url><loc>${siteUrl}${path}</loc></url>`).join('\n');
        writeFileSync(
          resolve(dir, 'sitemap.xml'),
          `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
        );
        robots.push(`Sitemap: ${siteUrl}/sitemap.xml`);
      } else {
        this.warn('SITE_URL is not set, so sitemap.xml was skipped. Vercel sets this for you.');
      }
      writeFileSync(resolve(dir, 'robots.txt'), `${robots.join('\n')}\n`);
    },
  };
}

let embedded = false;

export default defineConfig(({ mode }) => {
  embedded = mode === 'embedded';
  return {
    // "embedded" is a preview build that works from any folder.
    base: embedded ? './' : '/',
    define: { __HAS_RESUME__: JSON.stringify(existsSync(resumeFile)) },
    plugins: [react(), tailwindcss(), staticSeo()],
  };
});
