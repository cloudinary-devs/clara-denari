import { defineConfig } from 'astro/config';
import vue from '@astrojs/vue';

export default defineConfig({
  integrations: [
    vue({
      compilerOptions: {
        isCustomElement: (tag) => tag.startsWith('cai-')
      }
    })
  ],
  vite: {
    // web-llm is only imported when the Agent wakes up. Pre-bundle it at startup so
    // Vite doesn't re-optimize mid-session and invalidate the URL the open page uses.
    optimizeDeps: { include: ['@mlc-ai/web-llm'] }
  },
  site: 'https://github.com/cloudinary-devs/clara-denari',
  title: 'Clara Denari Adventures',
  description: 'Clara Denari Adventures by Cloudinary'
}); 