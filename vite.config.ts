import adapter from '@sveltejs/adapter-vercel';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig, loadEnv, type Plugin } from 'vite';

function warnInvalidWhatsApp(mode: string): Plugin {
  let warned = false;
  return {
    name: 'warn-invalid-whatsapp',
    apply: 'build',
    buildStart() {
      if (warned) return;
      warned = true;
      const env = loadEnv(mode, process.cwd(), 'PUBLIC_');
      const number = (env.PUBLIC_WHATSAPP_NUMBER ?? process.env.PUBLIC_WHATSAPP_NUMBER ?? '').trim();
      if (number && !/^[1-9]\d{7,14}$/.test(number)) {
        this.warn(
          'PUBLIC_WHATSAPP_NUMBER is not a valid international number (e.g. 6281234567890). WhatsApp links will open without a recipient.'
        );
      }
    }
  };
}

export default defineConfig(({ mode }) => ({
  plugins: [warnInvalidWhatsApp(mode), sveltekit({ adapter: adapter() })]
}));
