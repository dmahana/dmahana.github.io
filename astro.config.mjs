import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://dmahana.github.io',
  // Shiki styles code with inline style attributes, which the content security policy blocks.
  markdown: { syntaxHighlight: false },
  security: {
    // Astro adds script-src and style-src ('self' and hashes) to the policy meta tag.
    csp: {
      directives: ["default-src 'none'", "img-src 'self'", "base-uri 'none'", "form-action 'none'"],
    },
  },
});
