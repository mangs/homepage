import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';

// https://astro.build/config
export default defineConfig({
  // No sessions or image transforms yet, so skip the KV and Images bindings they would create.
  adapter: cloudflare({ imageService: 'passthrough' }),
  output: 'server',
  session: false,
});
