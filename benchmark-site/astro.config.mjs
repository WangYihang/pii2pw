import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://pii2pw.overflow.host',
  vite: {
    server: { fs: { allow: ['..'] } },
  },
});
