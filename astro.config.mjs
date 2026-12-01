// @ts-check
import { defineConfig } from 'astro/config';

// GitHub Pages adresi: https://cronbi-com.github.io/ik/
const SITE = process.env.SITE_URL ?? 'https://cronbi-com.github.io';
const BASE = process.env.SITE_BASE ?? '/ik';

export default defineConfig({
  site: SITE,
  base: BASE,
  trailingSlash: 'always',
  build: { format: 'directory' },
});
