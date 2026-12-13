import { defineConfig } from 'astro/config';

const confirmedSiteUrl = process.env.PUBLIC_SITE_URL?.trim();

export default defineConfig({
  ...(confirmedSiteUrl ? { site: confirmedSiteUrl } : {}),
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
  image: {
    service: {
      entrypoint: 'astro/assets/services/sharp',
    },
  },
});
