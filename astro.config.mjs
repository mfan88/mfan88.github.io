import { defineConfig } from 'astro/config';

// Served from the root of the custom domain (mfan88.github.io redirects to it), so no `base` needed.
export default defineConfig({
  site: 'https://marcusfan.dev',
});
