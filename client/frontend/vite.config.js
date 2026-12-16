import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { buildJsonLd } from './scripts/generate-discoverability.js';
import { PROFILE, SITE_URL } from './src/portfolio-content.js';

function discoverabilityMetadata() {
  const jsonLd = JSON.stringify(buildJsonLd()).replaceAll('<', '\\u003c');
  return {
    name: 'discoverability-metadata',
    transformIndexHtml(html) {
      const metadata = [
        `<link rel="canonical" href="${SITE_URL}/" />`,
        `<script type="application/ld+json">${jsonLd}</script>`,
      ].join('\n    ');
      return html
        .replaceAll('%PROFILE_NAME%', PROFILE.name)
        .replaceAll('%PROFILE_DESCRIPTION%', PROFILE.summary)
        .replaceAll('%SITE_URL%', SITE_URL)
        .replace('</head>', `    ${metadata}\n  </head>`);
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), discoverabilityMetadata()],
  base: '/',
});
